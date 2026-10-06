import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BriefcaseBusiness, MapPin, Radio, Scale, ShieldCheck } from "lucide-react";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/voqo-kiosk-hero.jpg";

// No head() here: the home route inherits title/description/og/twitter from
// __root.tsx, and ships no og:image so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "AAASS — Assisted Legal Access for India" },
    { name: "description", content: "Choose AAASS's field portal for assisted case intake or explore measurable legal impact and pro-bono opportunities." },
    { property: "og:title", content: "AAASS — Assisted Legal Access for India" },
    { property: "og:description", content: "Last-mile legal access for India's underserved communities." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return (
    <main className="min-h-screen bg-background">
      <header className="absolute inset-x-0 top-0 z-20 border-b border-hero-foreground/15 text-hero-foreground">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Brand inverse />
          <span className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-hero-muted sm:flex"><Radio className="size-4 text-success" /> Assisted access network</span>
        </div>
      </header>

      <section className="relative flex min-h-[72vh] items-end overflow-hidden bg-hero text-hero-foreground">
        <img src={heroImage} alt="A community operator helps a citizen review legal documents at a rural kiosk" width={1920} height={1080} className="absolute inset-0 size-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-hero via-hero/75 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-28 pt-40 lg:px-8">
          <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-hero-muted"><MapPin className="size-4 text-accent" /> Justice at the last mile</p>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-normal sm:text-6xl lg:text-7xl">Legal help, within reach.</h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-hero-muted sm:text-lg">AAASS connects citizens without smartphones to trained field agents, legal aid, and a clear path to resolution.</p>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-16 max-w-7xl px-5 pb-20 lg:px-8">
        <div className="grid overflow-hidden rounded-lg border border-border bg-card shadow-2xl shadow-primary/10 lg:grid-cols-2">
          <article className="border-b border-border p-7 sm:p-10 lg:border-b-0 lg:border-r">
            <div className="mb-8 flex items-start justify-between gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground"><BriefcaseBusiness className="size-6" /></span>
              <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-bold text-success">Works offline</span>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">For CSCs & field agents</p>
            <h2 className="mt-2 text-3xl font-bold tracking-normal">Field / Kiosk Portal</h2>
            <p className="mt-4 max-w-lg leading-7 text-muted-foreground">Register a citizen, record their statement, scan documents, and track the case from one fast workspace.</p>
            <ul className="mt-7 grid gap-3 text-sm font-medium sm:grid-cols-2">
              <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-success" /> Voice-first intake</li>
              <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-success" /> Local draft saving</li>
            </ul>
            <Button asChild size="lg" className="mt-8 w-full sm:w-auto"><Link to="/field">Open field portal <ArrowRight className="size-4" /></Link></Button>
          </article>

          <article className="p-7 sm:p-10">
            <div className="mb-8 flex items-start justify-between gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground"><Scale className="size-6" /></span>
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">Open network</span>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">For lawyers & partners</p>
            <h2 className="mt-2 text-3xl font-bold tracking-normal">Public / Impact Site</h2>
            <p className="mt-4 max-w-lg leading-7 text-muted-foreground">See real impact, understand the delivery model, and contribute legal expertise or institutional support.</p>
            <ul className="mt-7 grid gap-3 text-sm font-medium sm:grid-cols-2">
              <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-success" /> Verified impact</li>
              <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-success" /> Pro-bono cases</li>
            </ul>
            <Button asChild variant="saffron" size="lg" className="mt-8 w-full sm:w-auto"><Link to="/impact">Explore our impact <ArrowRight className="size-4" /></Link></Button>
          </article>
        </div>
      </section>
    </main>
  );
}
