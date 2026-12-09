import { BookOpen, Briefcase, Sparkles, Sprout, Star } from "lucide-react";
import type { ReactNode } from "react";

import { Character } from "@/components/Character";
import { FAMILY_STYLE } from "@/components/family";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { familyById, type Personality } from "@/data/personalities";
import { useLang } from "@/lib/i18n";
import type { B } from "@/lib/types";
import { cn } from "@/lib/utils";

export function PersonalityCard({ p, onClick, compact }: { p: Personality; onClick: () => void; compact?: boolean }) {
  const { tb } = useLang();
  const st = FAMILY_STYLE[p.family];
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group relative flex flex-col items-center overflow-hidden rounded-3xl border border-border/60 bg-card text-center shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-pop",
        compact ? "p-3 pt-4" : "p-5 pt-6",
      )}
    >
      <span className={cn("absolute inset-x-0 top-0 h-2/3 rounded-b-[45%] transition-all duration-300 group-hover:h-3/4", st.soft)} />
      <Character code={p.code} className={cn("relative transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-2", compact ? "h-28" : "h-40")} />
      <span className={cn("relative mt-3 rounded-full px-2.5 py-0.5 text-xs font-extrabold tracking-wider", st.chip)}>{p.code}</span>
      <span className="relative mt-1.5 text-sm font-extrabold text-foreground sm:text-base">{tb(p.name)}</span>
      {!compact && <span className="relative mt-1 text-xs leading-snug text-muted-foreground">{tb(p.tagline)}</span>}
    </button>
  );
}

function Block({ icon, title, items, chips }: { icon: ReactNode; title: string; items: B[]; chips?: boolean }) {
  const { tb } = useLang();
  return (
    <section>
      <h3 className="flex items-center gap-2 text-sm font-extrabold text-foreground">
        {icon}
        {title}
      </h3>
      {chips ? (
        <ul className="mt-2 flex flex-wrap gap-2">
          {items.map((i) => (
            <li key={i[0]} className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-foreground">{tb(i)}</li>
          ))}
        </ul>
      ) : (
        <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
          {items.map((i) => (
            <li key={i[0]} className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-secondary" />
              {tb(i)}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function PersonalityBlocks({ p }: { p: Personality }) {
  const { tr } = useLang();
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Block icon={<Sparkles className="size-4 text-primary" />} title={tr("Ciri-ciri", "Traits")} items={p.traits} chips />
      <Block icon={<Briefcase className="size-4 text-primary" />} title={tr("Contoh kerjaya untuk diterokai", "Example careers to explore")} items={p.careers} chips />
      <Block icon={<Star className="size-4 text-primary" />} title={tr("Kekuatan yang mungkin ada", "Possible strengths")} items={p.strengths} />
      <Block icon={<BookOpen className="size-4 text-primary" />} title={tr("Cara belajar yang digemari", "Learning preferences")} items={p.learning} />
      <Block icon={<Sprout className="size-4 text-primary" />} title={tr("Ruang untuk berkembang", "Areas to develop")} items={p.growth} />
    </div>
  );
}

export function PersonalityDialog({ p, onClose }: { p: Personality | null; onClose: () => void }) {
  const { tr, tb } = useLang();
  return (
    <Dialog open={p !== null} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto rounded-3xl p-0">
        {p && (
          <>
            <div className={cn("flex items-end gap-4 rounded-t-3xl px-6 pt-6", FAMILY_STYLE[p.family].soft)}>
              <Character code={p.code} className="h-44 w-32 shrink-0 animate-pop" />
              <div className="pb-5">
                <span className={cn("text-xs font-extrabold uppercase tracking-widest", FAMILY_STYLE[p.family].text)}>
                  {tb(familyById(p.family).name)}
                </span>
                <DialogTitle className="mt-1 text-2xl font-extrabold text-foreground">
                  {tb(p.name)} <span className={FAMILY_STYLE[p.family].text}>· {p.code}</span>
                </DialogTitle>
                <DialogDescription className="mt-1 text-sm font-semibold text-muted-foreground">{tb(p.tagline)}</DialogDescription>
              </div>
            </div>
            <div className="space-y-5 px-6 pb-6">
              <p className="text-sm leading-relaxed text-foreground">{tb(p.desc)}</p>
              <PersonalityBlocks p={p} />
              <p className="rounded-2xl bg-muted px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                {tr(
                  "Setiap personaliti mempunyai kekuatan tersendiri. Tiada personaliti yang lebih baik, dan semua kerjaya terbuka kepada sesiapa sahaja yang berminat dan berusaha.",
                  "Every personality has its own strengths. No personality is better than another, and every career is open to anyone with the interest and effort.",
                )}
              </p>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
