import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Briefcase, GraduationCap, Layers } from "lucide-react";

import { Button } from "@/components/ui/button";

import { Character } from "@/components/Character";
import { CORE_SUBJECTS } from "@/data/pathways";
import { DIM_INFO, RIASEC_INFO } from "@/data/questions";
import { subjectName } from "@/data/subjects";
import { useLang } from "@/lib/i18n";
import type { PersonalityResult, Recommendation } from "@/lib/scoring";
import type { Dim } from "@/lib/types";
import { cn } from "@/lib/utils";

const DIM_TONE: Record<Dim, string> = { EI: "bg-analyst", SN: "bg-diplomat", TF: "bg-sentinel", JP: "bg-explorer-bright" };

export function DimensionBars({ personality }: { personality: PersonalityResult }) {
  const { tr, tb } = useLang();
  return (
    <ul className="space-y-5">
      {(Object.keys(DIM_INFO) as Dim[]).map((d, i) => {
        const info = DIM_INFO[d];
        const r = personality.dims[d];
        const firstWins = r.letter === info.first;
        return (
          <li key={d}>
            <div className="flex items-baseline justify-between text-sm font-bold">
              <span className={firstWins ? "text-foreground" : "text-muted-foreground"}>{tb(info.firstName)} <span className="tabular-nums">{r.firstPct}%</span></span>
              <span className={firstWins ? "text-muted-foreground" : "text-foreground"}><span className="tabular-nums">{100 - r.firstPct}%</span> {tb(info.secondName)}</span>
            </div>
            <div className="relative mt-1.5 h-3.5 overflow-hidden rounded-full bg-muted">
              <div className={cn("bar-grow absolute inset-y-0 rounded-full", DIM_TONE[d], firstWins ? "left-0" : "right-0 origin-right")} style={{ width: `${firstWins ? r.firstPct : 100 - r.firstPct}%`, animationDelay: `${i * 120}ms` }} />
              <span className="absolute inset-y-0 left-1/2 w-0.5 bg-background" />
            </div>
            {r.tied && <p className="mt-1 text-xs font-semibold text-muted-foreground">{tr("Seimbang — kamu selesa dengan kedua-dua gaya.", "Balanced — you are comfortable with both styles.")}</p>}
          </li>
        );
      })}
    </ul>
  );
}

export function KindBadge({ rec }: { rec: Recommendation["pathway"] }) {
  const { tr } = useLang();
  return rec.kind === "official" ? (
    <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-diplomat-soft px-2.5 py-1 text-[11px] font-extrabold text-diplomat">
      <BadgeCheck className="size-3.5" />
      {tr("Kategori pakej rasmi", "Official package category")}
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-explorer-soft px-2.5 py-1 text-[11px] font-extrabold text-explorer">
      <Layers className="size-3.5" />
      {tr("Contoh kombinasi / laluan", "Example combination / route")}
    </span>
  );
}

function Part({ label, value, weight, tone }: { label: string; value: number | null; weight: number; tone: string }) {
  const { tr } = useLang();
  return (
    <div>
      <div className="flex justify-between text-xs font-bold text-muted-foreground">
        <span>{label} · {Math.round(weight * 100)}%</span>
        <span className="tabular-nums text-foreground">{value === null ? tr("tiada markah", "no marks") : value}</span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
        <div className={cn("bar-grow h-full rounded-full", tone)} style={{ width: `${value ?? 0}%` }} />
      </div>
    </div>
  );
}

export function RecommendationCard({ rec, rank, reason }: { rec: Recommendation; rank: number; reason?: string | undefined }) {
  const { tr, tb } = useLang();
  const p = rec.pathway;
  const factors = [
    ...rec.topInterests.map((k) => tr(`Minat ${RIASEC_INFO[k].name[0]}`, `${RIASEC_INFO[k].name[1]} interest`)),
    ...rec.strongSubjects.slice(0, 3).map((id) => tb(subjectName(id))),
  ];
  return (
    <article className={cn("card-soft relative overflow-hidden p-6", rank === 1 && "ring-2 ring-primary/40")}>
      <div className="flex items-start gap-4">
        <div className={cn("relative flex size-20 shrink-0 items-end justify-center overflow-hidden rounded-3xl", rank === 1 ? "bg-hero" : "bg-accent")}>
          <Character code={p.character} className="h-[4.6rem]" />
          <span className="absolute left-1.5 top-1.5 flex size-6 items-center justify-center rounded-full bg-card text-xs font-extrabold text-primary shadow-soft">{rank}</span>
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-extrabold leading-tight text-foreground">{tb(p.name)}</h3>
          <p className="mt-0.5 text-xs font-semibold text-muted-foreground">{tb(p.group)}</p>
        </div>
        <div className="text-right">
          <span className="block text-3xl font-extrabold tabular-nums text-primary">{rec.score}%</span>
          <span className="block text-[11px] font-bold text-muted-foreground">{tr("petunjuk kesesuaian", "suitability indicator")}</span>
        </div>
      </div>
      <div className="mt-3"><KindBadge rec={p} /></div>
      <div className="mt-3 h-4 overflow-hidden rounded-full bg-muted" role="img" aria-label={`${tb(p.name)}: ${rec.score}%`}>
        <div className="bar-grow h-full rounded-full bg-hero" style={{ width: `${rec.score}%`, animationDelay: `${rank * 150}ms` }} />
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Part label={tr("Minat", "Interests")} value={rec.parts.interest} weight={rec.weights.interest} tone="bg-diplomat" />
        <Part label={tr("Akademik", "Academics")} value={rec.parts.academic} weight={rec.weights.academic} tone="bg-sentinel" />
        <Part label={tr("Personaliti", "Personality")} value={rec.parts.personality} weight={rec.weights.personality} tone="bg-analyst" />
      </div>
      {factors.length > 0 && (
        <div className="mt-4">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">{tr("Faktor penyumbang", "Contributing factors")}</h4>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {factors.map((f) => <li key={f} className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">{f}</li>)}
          </ul>
        </div>
      )}
      {reason && <p className="mt-4 rounded-2xl bg-muted px-4 py-3 text-sm leading-relaxed text-foreground">{reason}</p>}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-muted-foreground"><GraduationCap className="size-4 text-primary" />{tr("Contoh subjek elektif", "Example elective subjects")}</h4>
          <ul className="mt-2 space-y-1 text-sm text-foreground">{p.subjects.map((x) => <li key={x[0]}>• {tb(x)}</li>)}</ul>
        </div>
        <div>
          <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-muted-foreground"><Briefcase className="size-4 text-primary" />{tr("Kerjaya untuk diterokai", "Careers to explore")}</h4>
          <ul className="mt-2 space-y-1 text-sm text-foreground">{p.careers.map((x) => <li key={x[0]}>• {tb(x)}</li>)}</ul>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">{tr("Subjek teras untuk semua laluan:", "Core subjects for every pathway:")} {CORE_SUBJECTS.map((c) => tb(c)).join(", ")}.</p>
    </article>
  );
}

export function EmptyResults() {
  const { tr } = useLang();
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <Character code="INFP" className="mx-auto h-56" float />
      <h1 className="mt-6 text-3xl font-extrabold text-foreground">{tr("Keputusan belum tersedia", "No results yet")}</h1>
      <p className="mt-2 text-muted-foreground">{tr("Lengkapkan ketiga-tiga bahagian penilaian untuk melihat papan pemuka kamu, atau cuba Mod Demo.", "Complete all three parts of the assessment to see your dashboard, or try Demo Mode.")}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button asChild variant="hero" size="lg"><Link to="/mula">{tr("Mulakan Penilaian", "Start the Assessment")}<ArrowRight /></Link></Button>
        <Button asChild variant="outline" size="lg"><Link to="/demo">{tr("Mod Demo", "Demo Mode")}</Link></Button>
      </div>
    </div>
  );
}

