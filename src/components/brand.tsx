import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/aaass-logo.png.asset.json";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link to="/" className="flex items-center" aria-label="AAASS home">
      <span className={`flex h-16 w-24 items-center justify-center rounded-md px-2 py-1 ${inverse ? "bg-hero-foreground" : "bg-card"}`}>
        <img src={logoAsset.url} alt="AAASS — Since 2026" width={551} height={574} className="h-full w-full object-contain" />
      </span>
    </Link>
  );
}