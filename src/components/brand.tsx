import { Link } from "@tanstack/react-router";
import { Scale } from "lucide-react";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Voqo home">
      <span className={`grid size-10 place-items-center rounded-md ${inverse ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"}`}>
        <Scale className="size-5" aria-hidden="true" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-xl font-bold tracking-normal">VOQO</span>
        <span className={`mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] ${inverse ? "text-hero-muted" : "text-muted-foreground"}`}>
          Nyaya, within reach
        </span>
      </span>
    </Link>
  );
}