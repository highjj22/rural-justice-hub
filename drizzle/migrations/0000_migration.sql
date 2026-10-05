create type public.app_role as enum ('admin');
create type public.case_status as enum ('submitted','advocate_assigned','in_court','resolved');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  role app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;

create policy "Users see own roles, admins see all" on public.user_roles for select to authenticated
using (user_id = auth.uid() or public.has_role(auth.uid(),'admin'));
create policy "Admins grant roles" on public.user_roles for insert to authenticated
with check (public.has_role(auth.uid(),'admin'));
create policy "Admins revoke roles" on public.user_roles for delete to authenticated
using (public.has_role(auth.uid(),'admin'));

create table public.admin_requests (
  user_id uuid primary key,
  email text not null,
  created_at timestamptz not null default now()
);
grant select, delete on public.admin_requests to authenticated;
grant all on public.admin_requests to service_role;
alter table public.admin_requests enable row level security;
create policy "Requester or admin reads" on public.admin_requests for select to authenticated
using (user_id = auth.uid() or public.has_role(auth.uid(),'admin'));
create policy "Admins clear requests" on public.admin_requests for delete to authenticated
using (public.has_role(auth.uid(),'admin'));

create or replace function public.handle_new_email_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if new.email is null then return new; end if;
  if not exists (select 1 from public.user_roles where role = 'admin') then
    insert into public.user_roles(user_id, role) values (new.id, 'admin') on conflict do nothing;
  else
    insert into public.admin_requests(user_id, email) values (new.id, new.email) on conflict do nothing;
  end if;
  return new;
end; $$;
create trigger on_auth_user_created_admin after insert on auth.users
for each row execute function public.handle_new_email_user();

create table public.cases (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  client_id text unique,
  citizen_name text not null,
  phone text,
  identifier text not null,
  village text not null,
  income text not null,
  category text not null,
  statement text not null default '',
  status case_status not null default 'submitted',
  admin_note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, update on public.cases to authenticated;
grant all on public.cases to service_role;
alter table public.cases enable row level security;
create policy "Admins read cases" on public.cases for select to authenticated
using (public.has_role(auth.uid(),'admin'));
create policy "Citizens read own cases" on public.cases for select to authenticated
using (phone is not null and ('91' || phone) = (auth.jwt() ->> 'phone'));
create policy "Admins update cases" on public.cases for update to authenticated
using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create or replace function public.touch_updated_at() returns trigger language plpgsql set search_path = public
as $$ begin new.updated_at = now(); return new; end; $$;
create trigger cases_touch before update on public.cases for each row execute function public.touch_updated_at();