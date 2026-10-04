import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, CheckCircle2, Clock3, Gavel, Handshake, MapPinned, Scale, Users } from "lucide-react";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/voqo-kiosk-hero.jpg";

export const Route = createFileRoute("/impact")({
  head: () => ({ meta: [
    { title: "Our Impact & Legal Network — Voqo" },
    { name: "description", content: "See Voqo's last-mile legal impact and join the network of pro-bono lawyers and institutional partners." },
    { property: "og:title", content: "Our Impact & Legal Network — Voqo" },
    { property: "og:description", content: "Help bring assisted legal access to India's unconnected communities." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}), component: ImpactPage,
});

const stats = [["1,280", "Villages reached", MapPinned], ["8,642", "Cases resolved", CheckCircle2], ["31,400", "Pro-bono hours", Clock3], ["46 days", "Avg. resolution", Gavel]] as const;
const cases = [
  { type: "Land & property", place: "Gaya, Bihar", detail: "Boundary dispute · mediation ready", urgency: "7 days left" },
  { type: "Labour rights", place: "Nagpur, Maharashtra", detail: "Unpaid wages · 12 workers", urgency: "Brief complete" },
  { type: "Civil rights", place: "Dausa, Rajasthan", detail: "Benefits denial · document review", urgency: "New" },
];

function ImpactPage() {
  return <main className="bg-background">
    <header className="border-b border-border bg-background"><div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8"><Brand /><nav className="hidden items-center gap-7 text-sm font-semibold md:flex"><a href="#model">How it works</a><a href="#cases">Cases</a><a href="#partners">Partners</a></nav><Button asChild variant="outline"><Link to="/field">Agent portal</Link></Button></div></header>
    <section className="relative min-h-[650px] overflow-hidden bg-hero text-hero-foreground">
      <img src={heroImage} alt="Assisted legal help at a village service centre" width={1920} height={1080} className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-hero via-hero/80 to-hero/20" />
      <div className="relative mx-auto flex min-h-[650px] max-w-7xl flex-col justify-center px-5 py-24 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">India's assisted legal access network</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.06] tracking-normal sm:text-6xl lg:text-7xl">Zero-phone legal access for India's unconnected.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-hero-muted">Field agents turn a village visit into a verified legal case. Lawyers and partners help carry it to resolution.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button variant="saffron" size="lg">Join as a lawyer <ArrowRight className="size-4" /></Button><Button size="lg" className="border border-hero-foreground/30 bg-hero-foreground/10 hover:bg-hero-foreground/20">Partner as an agent</Button></div>
      </div>
    </section>
    <section className="border-b border-border bg-card"><div className="mx-auto grid max-w-7xl grid-cols-2 px-5 lg:grid-cols-4 lg:px-8">{stats.map(([value,label,Icon]) => <div key={label} className="border-b border-border p-6 even:border-l lg:border-b-0 lg:border-l first:lg:border-l-0 sm:p-8"><Icon className="mb-5 size-5 text-accent"/><strong className="block text-3xl font-extrabold sm:text-4xl">{value}</strong><span className="mt-2 block text-sm text-muted-foreground">{label}</span></div>)}</div></section>
    <section id="model" className="mx-auto max-w-7xl px-5 py-24 lg:px-8"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">One connected path</p><h2 className="mt-3 text-4xl font-extrabold tracking-normal">From spoken grievance to legal resolution.</h2></div><div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-3">{[["01","Citizen visits a kiosk","A trusted local operator verifies essential details."],["02","Agent records the grievance","Voice and documents create a structured case brief."],["03","A lawyer takes the case","The right advocate guides mediation or court action."]].map(([n,t,d]) => <article key={n} className="bg-card p-8"><span className="text-sm font-extrabold text-accent">{n}</span><h3 className="mt-14 text-xl font-bold">{t}</h3><p className="mt-3 leading-7 text-muted-foreground">{d}</p></article>)}</div></section>
    <section id="cases" className="bg-primary py-24 text-primary-foreground"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">Lawyer network</p><h2 className="mt-3 text-4xl font-extrabold tracking-normal">Cases ready for counsel.</h2></div><Button variant="saffron">View all cases <ArrowRight className="size-4" /></Button></div><div className="mt-12 grid gap-4 lg:grid-cols-3">{cases.map(c => <article key={c.type} className="rounded-lg border border-primary-foreground/15 bg-primary-foreground/5 p-6"><div className="flex justify-between gap-3"><span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-accent">{c.type}</span><span className="text-xs text-hero-muted">{c.urgency}</span></div><h3 className="mt-8 text-xl font-bold">{c.place}</h3><p className="mt-2 text-sm text-hero-muted">{c.detail}</p><Button variant="ghost" className="mt-6 px-0 text-accent hover:bg-transparent">Review brief <ArrowRight className="size-4" /></Button></article>)}</div></div></section>
    <section id="partners" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.2fr] lg:px-8"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">Institutional partnerships</p><h2 className="mt-3 text-4xl font-extrabold tracking-normal">Build access where it is needed most.</h2><p className="mt-5 max-w-lg leading-7 text-muted-foreground">We work with legal services authorities, CSC networks, civil society organizations, and funders.</p><div className="mt-8 flex gap-5 text-muted-foreground"><Building2/><Handshake/><Users/><Scale/></div></div><form className="grid gap-4 rounded-lg border border-border bg-card p-6 sm:grid-cols-2"><label><span className="field-label">Name</span><input className="mt-2 h-12 w-full rounded-md border border-input bg-background px-4" /></label><label><span className="field-label">Work email</span><input type="email" className="mt-2 h-12 w-full rounded-md border border-input bg-background px-4" /></label><label className="sm:col-span-2"><span className="field-label">Organization</span><input className="mt-2 h-12 w-full rounded-md border border-input bg-background px-4" /></label><Button type="submit" variant="saffron" className="sm:col-span-2">Start a partnership conversation</Button></form></section>
  </main>;
}