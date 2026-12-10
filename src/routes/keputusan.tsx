import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Bot, Cog, Compass, FileDown, Flag, GitCompareArrows, GraduationCap, Lightbulb, MessageCircle, RotateCcw, School, Sparkles, Sprout, Star, Target, Trophy } from "lucide-react";
import type { ReactNode } from "react";

import { Character } from "@/components/Character";
import { MarksChart, RiasecRadar } from "@/components/Charts";
import { FAMILY_STYLE } from "@/components/family";
import { DimensionBars, EmptyResults, RecommendationCard } from "@/components/ResultParts";
import { DisclaimerNote } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { familyById, personalityByCode } from "@/data/personalities";
import { RIASEC_INFO } from "@/data/questions";
import { useLang } from "@/lib/i18n";
import { averageMark } from "@/lib/scoring";
import { resetSession, useStore } from "@/lib/store";
import { useAnalysis, useProfileContext } from "@/lib/useAnalysis";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/keputusan")({
  head: () => ({
    meta: [
      { title: "Keputusan Saya – PathIQ" },
      { name: "description", content: "Papan pemuka peribadi: personaliti, minat RIASEC, prestasi akademik dan tiga cadangan laluan pendidikan." },
      { property: "og:title", content: "Keputusan Saya – PathIQ" },
      { property: "og:description", content: "Papan pemuka peribadi: personaliti, minat RIASEC, prestasi akademik dan tiga cadangan laluan pendidikan." },
    ],
  }),
  component: Results,
});

function Panel({ title, icon, children, className }: { title: string; icon: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("card-soft p-6", className)}>
      <h2 className="flex items-center gap-2 text-lg font-extrabold text-foreground">
        <span className="inline-flex size-9 items-center justify-center rounded-xl bg-accent text-primary">{icon}</span>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm leading-relaxed text-foreground">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-secondary" />{t}</li>
      ))}
    </ul>
  );
}

function AnalysingScreen() {
  const { tr } = useLang();
  return (
    <div className="flex flex-col items-center py-8 text-center" role="status">
      <div className="flex items-end">
        {["INTP", "ENFJ", "ISTJ", "ESFP"].map((c, i) => (
          <span key={c} className="-mx-2 animate-float" style={{ animationDelay: `${i * -1.4}s` }}>
            <Character code={c} className="h-28" />
          </span>
        ))}
      </div>
      <div className="mt-4 h-2 w-48 overflow-hidden rounded-full bg-muted"><div className="h-full w-1/2 animate-pulse rounded-full bg-hero" /></div>
      <p className="mt-3 text-sm font-bold text-foreground">{tr("Pasukan PathIQ sedang menulis penerangan kamu…", "The PathIQ crew is writing your explanation…")}</p>
      <p className="text-xs text-muted-foreground">{tr("Biasanya mengambil masa beberapa saat.", "This usually takes a few seconds.")}</p>
    </div>
  );
}

function Results() {
  const { tr, tb } = useLang();
  const s = useStore();
  const navigate = useNavigate();
  const { ctx, complete, ready } = useProfileContext();
  const { analysis, loading } = useAnalysis(ctx, complete);

  if (!ready) return <div className="mx-auto max-w-6xl px-4 py-20"><div className="h-96 animate-pulse rounded-[2rem] bg-muted" /></div>;
  if (!complete) return <EmptyResults />;

  const type = personalityByCode(ctx.personality.code);
  if (!type) return <EmptyResults />;
  const fam = familyById(type.family);
  const st = FAMILY_STYLE[type.family];
  const top = ctx.recs.slice(0, 3);
  const best = top[0];
  const avg = averageMark(ctx.marks);
  const a = analysis?.data;

  const timeline = [
    { icon: School, title: tr("Tingkatan 3", "Form 3"), text: a?.improvements[0] ?? tr("Kukuhkan subjek teras dan bincang pilihan dengan guru kaunseling.", "Strengthen core subjects and discuss options with your counsellor.") },
    { icon: BookOpen, title: tr("Tingkatan 4 & 5", "Form 4 & 5"), text: best ? `${tb(best.pathway.name)}: ${best.pathway.subjects.slice(0, 3).map((x) => tb(x)).join(", ")}` : "" },
    { icon: Trophy, title: "SPM", text: tr("Sasarkan kredit dalam subjek teras dan elektif utama laluan kamu.", "Aim for credits in the core subjects and your pathway's key electives.") },
    { icon: GraduationCap, title: tr("Pengajian Lanjutan", "Further Education"), text: best ? best.pathway.further.map((x) => tb(x)).join(" · ") : "" },
    { icon: Flag, title: tr("Kerjaya", "Career"), text: s.profile?.aspiration ? tr(`Cita-cita kamu: ${s.profile.aspiration}. Juga terokai: `, `Your aspiration: ${s.profile.aspiration}. Also explore: `) + (best?.pathway.careers.slice(0, 2).map((x) => tb(x)).join(", ") ?? "") : (best?.pathway.careers.slice(0, 3).map((x) => tb(x)).join(", ") ?? "") },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <section className="relative overflow-hidden rounded-[2.25rem] bg-night px-6 pb-0 pt-8 text-primary-foreground shadow-pop sm:px-10">
        <div className="dotted-bg pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
          <div className="pb-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="size-3.5" />{tb(fam.name)}
            </span>
            <p className="mt-4 text-sm font-semibold opacity-80">{tr(`Hai ${ctx.nickname || "kamu"}, profil penerokaan kamu ialah`, `Hi ${ctx.nickname || "there"}, your exploratory profile is`)}</p>
            <h1 className="mt-1 text-5xl font-extrabold tracking-tight sm:text-6xl">{type.code}</h1>
            <p className="mt-1 text-2xl font-extrabold text-explorer-bright">{tb(type.name)}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed opacity-90">{tb(type.desc)}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button asChild variant="glass" size="lg"><Link to="/laporan"><FileDown />{tr("Laporan PDF", "PDF Report")}</Link></Button>
              <Button asChild variant="glass" size="lg"><Link to="/pathy"><MessageCircle />{tr("Tanya Pathy", "Ask Pathy")}</Link></Button>
              <Button variant="glass" size="lg" onClick={() => { resetSession(); void navigate({ to: "/mula" }); }}><RotateCcw />{tr("Set semula & ulang", "Reset & retake")}</Button>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute bottom-0 size-64 rounded-full bg-primary-foreground/10" />
            <Character code={type.code} alt={`${type.code} – ${tb(type.name)}`} className="relative h-72 animate-pop drop-shadow-2xl sm:h-80" />
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title={tr("Dimensi personaliti", "Personality dimensions")} icon={<Compass className="size-5" />}>
          <DimensionBars personality={ctx.personality} />
          <p className="mt-4 text-xs text-muted-foreground">{tr("Penilaian penerokaan ciptaan PathIQ — bukan ujian MBTI® atau 16Personalities rasmi dan tidak disahkan secara klinikal.", "An exploratory assessment created by PathIQ — not an official MBTI® or 16Personalities test and not clinically validated.")}</p>
        </Panel>
        <Panel title={tr("Kekuatan & cara belajar", "Strengths & learning preferences")} icon={<Star className="size-5" />}>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className={cn("mb-2 text-xs font-extrabold uppercase tracking-wider", st.text)}>{tr("Kekuatan", "Strengths")}</h3>
              <Bullets items={a?.strengths ?? type.strengths.map((x) => tb(x))} />
            </div>
            <div>
              <h3 className={cn("mb-2 text-xs font-extrabold uppercase tracking-wider", st.text)}>{tr("Cara belajar", "Learning preferences")}</h3>
              <Bullets items={a?.learning ?? type.learning.map((x) => tb(x))} />
            </div>
          </div>
        </Panel>
        <Panel title={tr("Minat kerjaya (RIASEC)", "Career interests (RIASEC)")} icon={<Target className="size-5" />}>
          <RiasecRadar scores={ctx.riasec.scores} />
          <ol className="mt-2 grid gap-2 sm:grid-cols-3">
            {ctx.riasec.top3.map((k, i) => (
              <li key={k} className="rounded-2xl bg-accent/70 p-3">
                <span className="text-[11px] font-extrabold text-primary">#{i + 1} · {ctx.riasec.scores[k]}%</span>
                <span className="block text-sm font-extrabold text-foreground">{tb(RIASEC_INFO[k].name)}</span>
                <span className="block text-xs leading-snug text-muted-foreground">{tb(RIASEC_INFO[k].desc)}</span>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel title={tr("Prestasi akademik", "Academic performance")} icon={<GraduationCap className="size-5" />}>
          <MarksChart marks={ctx.marks} height={300} />
          <p className="mt-3 text-sm text-muted-foreground">
            {avg === null ? tr("Tiada markah dimasukkan — cadangan berdasarkan minat dan personaliti sahaja.", "No marks entered — suggestions are based on interests and personality only.") : tr(`Purata ${avg} daripada ${Object.keys(ctx.marks).length} subjek yang dimasukkan. Subjek yang dilangkau tidak dikira.`, `Average ${avg} across ${Object.keys(ctx.marks).length} entered subject(s). Skipped subjects are not counted.`)}
          </p>
        </Panel>
      </div>

      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">{tr("3 laluan teratas untuk diterokai", "Top 3 pathways to explore")}</h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{tr("Skor ialah petunjuk kesesuaian untuk penerokaan (personaliti 20%, minat 40%, akademik 40%) — bukan ramalan kejayaan akademik.", "Scores are exploratory suitability indicators (personality 20%, interests 40%, academics 40%) — not predictions of academic success.")}</p>
          </div>
          <Button asChild variant="soft"><Link to="/aliran"><GitCompareArrows />{tr("Banding laluan", "Compare pathways")}</Link></Button>
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {top.map((r, i) => <RecommendationCard key={r.pathway.id} rec={r} rank={i + 1} reason={a?.reasons[i]} />)}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{tr("Pakej mata pelajaran sebenar dan syarat kemasukan bergantung pada sekolah masing-masing.", "Actual subject packages and entry criteria depend on each school.")}</p>
      </section>

      <section className="card-soft overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-accent/50 px-6 py-4">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-foreground">
            {analysis?.source === "rule" ? <Cog className="size-5 text-primary" /> : <Bot className="size-5 text-primary" />}
            {tr("Penerangan peribadi", "Personalised explanation")}
          </h2>
          {analysis && (
            <span className={cn("rounded-full px-3 py-1 text-xs font-extrabold", analysis.source === "ai" ? "bg-hero text-primary-foreground" : "bg-explorer-soft text-explorer")}>
              {analysis.source === "ai" ? tr("Dijana oleh AI", "AI-generated") : tr("Analisis berasaskan peraturan (bukan AI)", "Rule-based analysis (not AI)")}
            </span>
          )}
        </div>
        <div className="p-6">
          {loading || !a ? <AnalysingScreen /> : (
            <div className="space-y-6">
              <p className="text-base font-semibold leading-relaxed text-foreground">{a.summary}</p>
              <div className="grid gap-6 md:grid-cols-3">
                <div><h3 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-foreground"><Sprout className="size-4 text-primary" />{tr("Perkara untuk diperbaiki", "Areas to improve")}</h3><Bullets items={a.improvements} /></div>
                <div><h3 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-foreground"><GitCompareArrows className="size-4 text-primary" />{tr("Laluan alternatif", "Alternative pathways")}</h3><Bullets items={a.alternatives} /></div>
                <div><h3 className="mb-2 flex items-center gap-2 text-sm font-extrabold text-foreground"><Lightbulb className="size-4 text-primary" />{tr("Langkah seterusnya", "Suggested next steps")}</h3><Bullets items={a.nextSteps} /></div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Panel title={tr("Pelan laluan pendidikan kamu", "Your education roadmap")} icon={<Flag className="size-5" />}>
        <ol className="relative grid gap-4 md:grid-cols-5">
          <span className="absolute left-6 top-6 hidden h-1 w-[calc(100%-3rem)] rounded bg-accent md:block"><span className="bar-grow block h-full rounded bg-hero" /></span>
          {timeline.map((t, i) => (
            <li key={t.title} className="relative flex gap-3 md:block">
              <span className={cn("relative flex size-12 shrink-0 items-center justify-center rounded-2xl shadow-soft", i === 0 ? "bg-hero text-primary-foreground" : "bg-card text-primary ring-2 ring-accent")}><t.icon className="size-5" /></span>
              <div className="md:mt-3">
                <h3 className="text-sm font-extrabold text-foreground">{t.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Panel>

      <DisclaimerNote />
    </div>
  );
}
