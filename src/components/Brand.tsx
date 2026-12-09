import { cn } from "@/lib/utils";

/** PathIQ mark: a compass whose needle grows into a branching pathway with AI nodes. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-10", className)} role="img" aria-label="PathIQ">
      <defs>
        <linearGradient id="pq-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--secondary)" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#pq-g)" />
      <circle cx="24" cy="24" r="15" fill="none" stroke="var(--primary-foreground)" strokeOpacity=".35" strokeWidth="2" />
      <path d="M24 39V27M24 27L15 17M24 27L33 17M24 27V12" fill="none" stroke="var(--primary-foreground)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="24,6 27.5,13 24,11.5 20.5,13" fill="var(--explorer-bright)" />
      <circle cx="15" cy="17" r="3" fill="var(--primary-foreground)" />
      <circle cx="33" cy="17" r="3" fill="var(--primary-foreground)" />
      <circle cx="24" cy="39" r="2.4" fill="var(--explorer-bright)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-xl font-extrabold tracking-tight text-foreground">
        Path<span className="text-gradient">IQ</span>
      </span>
    </span>
  );
}

/** Pathy — the original low-poly compass mascot of the PathIQ guidance assistant. */
export function PathyMascot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 130" className={className} role="img" aria-label="Pathy">
      <polygon points="60,124 96,119 100,123 60,128 20,123 24,119" fill="var(--ink)" opacity=".12" />
      <polygon points="38,104 50,104 48,120 34,120" fill="var(--primary)" />
      <polygon points="70,104 82,104 86,120 72,120" fill="var(--ink)" opacity=".75" />
      <polygon points="60,4 66,18 60,15 54,18" fill="var(--explorer-bright)" />
      <polygon points="60,14 92,24 108,54 98,88 60,106 22,88 12,54 28,24" fill="var(--secondary)" />
      <polygon points="60,14 92,24 108,54 98,88 60,106" fill="var(--primary)" />
      <polygon points="60,14 28,24 12,54 40,34" fill="var(--primary-foreground)" opacity=".35" />
      <polygon points="60,26 84,34 96,56 88,82 60,94 32,82 24,56 36,34" fill="var(--primary-foreground)" />
      <polygon points="60,26 84,34 96,56 88,82 60,94" fill="var(--analyst-soft)" />
      <polygon points="60,34 66,58 60,54 54,58" fill="var(--rose)" />
      <polygon points="60,86 66,58 60,62 54,58" fill="var(--primary)" opacity=".55" />
      <circle cx="46" cy="56" r="4.5" fill="var(--ink)" />
      <circle cx="74" cy="56" r="4.5" fill="var(--ink)" />
      <circle cx="44.6" cy="54.6" r="1.4" fill="var(--primary-foreground)" />
      <circle cx="72.6" cy="54.6" r="1.4" fill="var(--primary-foreground)" />
      <polyline points="50,70 56,75 64,75 70,70" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="38,66 42,70 38,74 34,70" fill="var(--rose)" opacity=".6" />
      <polygon points="82,66 86,70 82,74 78,70" fill="var(--rose)" opacity=".6" />
      <polygon points="12,60 2,72 8,78 18,70" fill="var(--secondary)" />
      <polygon points="108,60 118,48 112,42 102,52" fill="var(--primary)" />
      <polygon points="110,18 112.5,24 119,26 112.5,28 110,34 107.5,28 101,26 107.5,24" fill="var(--explorer-bright)" />
    </svg>
  );
}
