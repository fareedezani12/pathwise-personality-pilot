import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, ChevronDown, GitCompareArrows, GraduationCap, Info, ListChecks } from "lucide-react";
import { useEffect, useState } from "react";

import { Character } from "@/components/Character";
import { KindBadge } from "@/components/ResultParts";
import { CORE_SUBJECTS, PATHWAYS, pathwayById, type Pathway, type PathwayId } from "@/data/pathways";
import { useLang } from "@/lib/i18n";
import { useProfileContext } from "@/lib/useAnalysis";
import type { B } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/aliran")({
  head: () => ({
    meta: [
      { title: "Terokai Aliran Tingkatan 4 – PathIQ" },
      { name: "description", content: "Pustaka laluan pendidikan menengah atas: STEM A, B, C, Sastera dan Kemanusiaan, Perakaunan, TVET dan Pengajian Islam, dengan perbandingan sebelah-menyebelah." },
      { property: "og:title", content: "Terokai Aliran Tingkatan 4 – PathIQ" },
      { property: "og:description", content: "Pustaka laluan pendidikan menengah atas: STEM A, B, C, Sastera dan Kemanusiaan, Perakaunan, TVET dan Pengajian Islam, dengan perbandingan sebelah-menyebelah." },
    ],
  }),
  component: Pathways,
});

function List({ icon, title, items }: { icon: React.ReactNode; title: string; items: B[] }) {
  const { tb } = useLang();
  return (
    <div>
      <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-muted-foreground">{icon}{title}</h3>
      <ul className="mt-2 space-y-1 text-sm text-foreground">{items.map((x) => <li key={x[0]}>• {tb(x)}</li>)}</ul>
    </div>
  );
}

function PathwayCard({ p, score }: { p: Pathway; score: number | undefined }) {
  const { tr, tb } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <article className="card-soft overflow-hidden transition-shadow hover:shadow-pop">
      <button type="button" className="flex w-full items-center gap-4 p-5 text-left" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="flex size-20 shrink-0 items-end justify-center overflow-hidden rounded-3xl bg-accent"><Character code={p.character} className="h-[4.6rem]" /></span>
        <span className="min-w-0 flex-1">
          <KindBadge rec={p} />
          <span className="mt-1 block text-xl font-extrabold text-foreground">{tb(p.name)}</span>
          <span className="block text-sm text-muted-foreground">{tb(p.tagline)}</span>
        </span>
        {score !== undefined && <span className="hidden rounded-2xl bg-accent px-3 py-1.5 text-center sm:block"><span className="block text-lg font-extrabold text-primary">{score}%</span><span className="block text-[10px] font-bold text-muted-foreground">{tr("profil kamu", "your profile")}</span></span>}
        <ChevronDown className={cn("size-5 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="animate-rise space-y-4 border-t border-border px-5 pb-6 pt-4">
          <p className="text-xs font-bold text-muted-foreground">{tb(p.group)}</p>
          <p className="text-sm leading-relaxed text-foreground">{tb(p.desc)}</p>
          <div className="grid gap-5 sm:grid-cols-3">
            <List icon={<ListChecks className="size-4 text-primary" />} title={tr("Contoh subjek elektif", "Example elective subjects")} items={p.subjects} />
            <List icon={<GraduationCap className="size-4 text-primary" />} title={tr("Pengajian lanjutan", "Further education")} items={p.further} />
            <List icon={<Briefcase className="size-4 text-primary" />} title={tr("Kerjaya berkaitan", "Related careers")} items={p.careers} />
          </div>
        </div>
      )}
    </article>
  );
}

function Pathways() {
  const { tr, tb } = useLang();
  const { ctx, complete } = useProfileContext();
  const [a, setA] = useState<PathwayId>("stemA");
  const [b, setB] = useState<PathwayId>("stemB");
  const [seeded, setSeeded] = useState(false);

  // Default the comparison to the student's top two recommendations once results exist.
  useEffect(() => {
    if (seeded || !complete) return;
    setSeeded(true);
    if (ctx.recs[0]) setA(ctx.recs[0].pathway.id);
    if (ctx.recs[1]) setB(ctx.recs[1].pathway.id);
  }, [seeded, complete, ctx.recs]);

  const scoreOf = (id: string) => (complete ? ctx.recs.find((r) => r.pathway.id === id)?.score : undefined);
  const pa = pathwayById(a) as Pathway;
  const pb = pathwayById(b) as Pathway;
  const rows: { label: string; get: (p: Pathway) => string[] }[] = [
    { label: tr("Jenis", "Type"), get: (p) => [p.kind === "official" ? tr("Kategori pakej rasmi", "Official package category") : tr("Contoh kombinasi / laluan", "Example combination / route"), tb(p.group)] },
    { label: tr("Sesuai untuk", "Suits"), get: (p) => [tb(p.desc)] },
    { label: tr("Contoh subjek elektif", "Example elective subjects"), get: (p) => p.subjects.map((x) => tb(x)) },
    { label: tr("Pengajian lanjutan", "Further education"), get: (p) => p.further.map((x) => tb(x)) },
    { label: tr("Kerjaya berkaitan", "Related careers"), get: (p) => p.careers.map((x) => tb(x)) },
    ...(complete ? [{ label: tr("Petunjuk kesesuaian kamu", "Your suitability indicator"), get: (p: Pathway) => [`${scoreOf(p.id) ?? "–"}%`] }] : []),
  ];
  const select = (value: PathwayId, onChange: (v: PathwayId) => void, label: string) => (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value as PathwayId)} className="h-11 w-full rounded-2xl border border-input bg-card px-3 text-sm font-bold text-foreground">
      {PATHWAYS.map((p) => <option key={p.id} value={p.id}>{tb(p.name)}</option>)}
    </select>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-extrabold uppercase tracking-widest text-primary">{tr("Pustaka laluan", "Pathway library")}</span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">{tr("Terokai Aliran Tingkatan 4", "Explore Form 4 Pathways")}</h1>
        <p className="mt-3 text-muted-foreground">{tr("Klik mana-mana laluan untuk melihat subjek, pengajian lanjutan dan kerjaya berkaitan.", "Click any pathway to see its subjects, further education and related careers.")}</p>
      </div>
      <div className="mt-8 grid gap-3 rounded-3xl bg-card p-5 shadow-soft md:grid-cols-2">
        <p className="flex gap-2 text-sm leading-relaxed text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0 text-primary" />{tr("Di bawah KSSM Menengah Atas, sekolah menawarkan pakej mata pelajaran dalam dua kategori rasmi: STEM serta Kemanusiaan dan Sastera. Kombinasi lain di sini ialah contoh yang biasa ditawarkan. Pakej sebenar dan syarat kemasukan bergantung pada sekolah.", "Under the upper-secondary KSSM, schools offer subject packages in two official categories: STEM, and Humanities and Arts. Other combinations here are commonly offered examples. Actual packages and entry criteria depend on the school.")}</p>
        <p className="text-sm leading-relaxed text-muted-foreground"><span className="font-extrabold text-foreground">{tr("Subjek teras semua laluan:", "Core subjects in every pathway:")}</span> {CORE_SUBJECTS.map((c) => tb(c)).join(", ")}.</p>
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {PATHWAYS.map((p) => <PathwayCard key={p.id} p={p} score={scoreOf(p.id)} />)}
      </div>

      <section className="mt-16" aria-labelledby="banding">
        <h2 id="banding" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"><GitCompareArrows className="size-7 text-primary" />{tr("Banding dua laluan", "Compare two pathways")}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{complete ? tr("Dipratetap kepada dua cadangan teratas kamu.", "Preset to your top two recommendations.") : tr("Pilih mana-mana dua laluan untuk dibandingkan.", "Pick any two pathways to compare.")}</p>
        <div className="card-soft mt-5 overflow-x-auto p-5">
          <table className="w-full min-w-[36rem] border-separate border-spacing-0 text-sm">
            <thead>
              <tr>
                <th className="w-40 pb-4 text-left align-bottom text-xs font-extrabold uppercase tracking-wider text-muted-foreground">{tr("Perkara", "Aspect")}</th>
                {[{ p: pa, v: a, set: setA, l: tr("Laluan pertama", "First pathway") }, { p: pb, v: b, set: setB, l: tr("Laluan kedua", "Second pathway") }].map((c) => (
                  <th key={c.l} className="pb-4 pl-4 text-left font-normal">
                    <Character code={c.p.character} className="mb-2 h-24" />
                    {select(c.v, c.set, c.l)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="border-t border-border py-3 pr-2 text-left align-top text-xs font-extrabold text-foreground">{r.label}</th>
                  {[pa, pb].map((p, i) => (
                    <td key={i} className="border-t border-border py-3 pl-4 align-top text-foreground">
                      <ul className="space-y-1">{r.get(p).map((x) => <li key={x}>{x}</li>)}</ul>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
