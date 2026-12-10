import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Printer } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "@/components/Brand";
import { Character } from "@/components/Character";
import { MarksChart, RiasecRadar } from "@/components/Charts";
import { DimensionBars, EmptyResults } from "@/components/ResultParts";
import { DisclaimerNote } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { personalityByCode } from "@/data/personalities";
import { RIASEC_INFO, RIASEC_ORDER } from "@/data/questions";
import { SUBJECTS } from "@/data/subjects";
import { useLang } from "@/lib/i18n";
import { averageMark, isValidMark } from "@/lib/scoring";
import { useStore } from "@/lib/store";
import { useAnalysis, useProfileContext } from "@/lib/useAnalysis";

export const Route = createFileRoute("/laporan")({
  head: () => ({
    meta: [
      { title: "Laporan Penilaian – PathIQ" },
      { name: "description", content: "Laporan penilaian PathIQ yang boleh dicetak atau disimpan sebagai PDF." },
      { property: "og:title", content: "Laporan Penilaian – PathIQ" },
      { property: "og:description", content: "Laporan penilaian PathIQ yang boleh dicetak atau disimpan sebagai PDF." },
    ],
  }),
  component: Report,
});

function Sec({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="mt-8 break-inside-avoid">
      <h2 className="flex items-center gap-2 border-b-2 border-primary/30 pb-2 text-lg font-extrabold text-foreground">
        <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-xs text-primary-foreground">{n}</span>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
const Items = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-foreground">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

function Report() {
  const { tr, tb, lang } = useLang();
  const s = useStore();
  const { ctx, complete, ready } = useProfileContext();
  const { analysis, loading } = useAnalysis(ctx, complete);
  if (!ready) return <div className="mx-auto max-w-4xl px-4 py-20"><div className="h-96 animate-pulse rounded-3xl bg-muted" /></div>;
  const type = personalityByCode(ctx.personality.code);
  if (!complete || !type) return <EmptyResults />;
  const a = analysis?.data;
  const avg = averageMark(ctx.marks);
  const date = new Date().toLocaleDateString(lang === "en" ? "en-MY" : "ms-MY", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 print:max-w-none print:p-0">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="outline"><Link to="/keputusan"><ArrowLeft />{tr("Kembali ke keputusan", "Back to results")}</Link></Button>
        <div className="text-right">
          <Button variant="hero" size="lg" disabled={loading} onClick={() => window.print()}><Printer />{loading ? tr("Menyediakan laporan…", "Preparing report…") : tr("Cetak / Simpan sebagai PDF", "Print / Save as PDF")}</Button>
          <p className="mt-1 text-xs text-muted-foreground">{tr("Dalam tetingkap cetak, pilih “Simpan sebagai PDF”.", "In the print window, choose “Save as PDF”.")}</p>
        </div>
      </div>

      <article className="card-soft p-6 sm:p-10 print:border-0 print:p-0">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <Logo />
          <div className="text-right text-xs text-muted-foreground">
            <p className="text-sm font-extrabold text-foreground">{tr("Laporan Penerokaan Laluan Pendidikan", "Education Pathway Exploration Report")}</p>
            <p>{date}{s.demoId ? ` · ${tr("PROFIL DEMO REKAAN", "FICTIONAL DEMO PROFILE")}` : ""}</p>
          </div>
        </header>
        <div className="mt-6 flex items-center gap-5 rounded-3xl bg-accent/60 p-5">
          <Character code={type.code} className="h-36 w-28 shrink-0" />
          <div>
            <p className="text-sm text-muted-foreground">{tr("Pelajar", "Student")}: <span className="font-extrabold text-foreground">{ctx.nickname || "–"}</span>{s.profile?.level ? ` · ${s.profile.level}` : ""}{s.profile?.school ? ` · ${s.profile.school}` : ""}</p>
            <p className="mt-1 text-3xl font-extrabold text-primary">{type.code} · {tb(type.name)}</p>
            <p className="mt-1 text-sm leading-relaxed text-foreground">{tb(type.desc)}</p>
            {s.profile?.aspiration && <p className="mt-1 text-sm text-muted-foreground">{tr("Cita-cita", "Aspiration")}: {s.profile.aspiration}</p>}
          </div>
        </div>

        <Sec n={1} title={tr("Keputusan personaliti", "Personality results")}>
          <div className="grid gap-6 sm:grid-cols-2">
            <DimensionBars personality={ctx.personality} />
            <div className="space-y-3">
              <div><h3 className="mb-1 text-sm font-extrabold text-foreground">{tr("Kekuatan", "Strengths")}</h3><Items items={a?.strengths ?? type.strengths.map((x) => tb(x))} /></div>
              <div><h3 className="mb-1 text-sm font-extrabold text-foreground">{tr("Cara belajar", "Learning preferences")}</h3><Items items={a?.learning ?? type.learning.map((x) => tb(x))} /></div>
            </div>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{tr("Penilaian penerokaan — bukan ujian MBTI® atau 16Personalities rasmi dan tidak disahkan secara klinikal.", "Exploratory assessment — not an official MBTI® or 16Personalities test and not clinically validated.")}</p>
        </Sec>

        <Sec n={2} title={tr("Profil minat (RIASEC)", "Interest profile (RIASEC)")}>
          <div className="grid items-center gap-6 sm:grid-cols-2">
            <RiasecRadar scores={ctx.riasec.scores} height={230} fixedWidth={290} />
            <table className="w-full text-sm">
              <tbody>
                {RIASEC_ORDER.map((k) => (
                  <tr key={k} className="border-b border-border">
                    <th scope="row" className="py-1.5 text-left font-bold text-foreground">{tb(RIASEC_INFO[k].name)}{ctx.riasec.top3.includes(k) ? " ★" : ""}</th>
                    <td className="py-1.5 text-right tabular-nums text-foreground">{ctx.riasec.scores[k]}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Sec>

        <Sec n={3} title={tr("Prestasi akademik", "Academic performance")}>
          <div className="grid items-center gap-6 sm:grid-cols-2">
            <MarksChart marks={ctx.marks} height={220} fixedWidth={290} />
            <table className="w-full text-sm">
              <tbody>
                {SUBJECTS.map((sub) => (
                  <tr key={sub.id} className="border-b border-border">
                    <th scope="row" className="py-1.5 text-left font-bold text-foreground">{tb(sub.name)}</th>
                    <td className="py-1.5 text-right tabular-nums text-foreground">{isValidMark(ctx.marks[sub.id]) ? ctx.marks[sub.id] : tr("tidak dimasukkan", "not entered")}</td>
                  </tr>
                ))}
                <tr><th scope="row" className="py-1.5 text-left font-extrabold text-primary">{tr("Purata subjek dimasukkan", "Average of entered subjects")}</th><td className="py-1.5 text-right font-extrabold tabular-nums text-primary">{avg ?? "–"}</td></tr>
              </tbody>
            </table>
          </div>
        </Sec>

        <div className="print-break" />
        <Sec n={4} title={tr("Laluan yang dicadangkan", "Recommended pathways")}>
          <p className="mb-3 text-xs text-muted-foreground">{tr("Petunjuk kesesuaian untuk penerokaan (personaliti 20%, minat 40%, akademik 40%) — bukan ramalan kejayaan akademik. Pakej sebenar bergantung pada sekolah.", "Exploratory suitability indicators (personality 20%, interests 40%, academics 40%) — not predictions of academic success. Actual packages depend on the school.")}</p>
          <ol className="space-y-4">
            {ctx.recs.slice(0, 3).map((r, i) => (
              <li key={r.pathway.id} className="break-inside-avoid rounded-2xl border border-border p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-extrabold text-foreground">{i + 1}. {tb(r.pathway.name)} <span className="text-xs font-semibold text-muted-foreground">({r.pathway.kind === "official" ? tr("kategori pakej rasmi", "official package category") : tr("contoh kombinasi / laluan", "example combination / route")})</span></h3>
                  <span className="text-xl font-extrabold tabular-nums text-primary">{r.score}%</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${r.score}%` }} /></div>
                <p className="mt-2 text-xs text-muted-foreground">{tr("Minat", "Interests")} {r.parts.interest} · {tr("Akademik", "Academics")} {r.parts.academic ?? tr("tiada markah", "no marks")} · {tr("Personaliti", "Personality")} {r.parts.personality}</p>
                {a?.reasons[i] && <p className="mt-2 text-sm leading-relaxed text-foreground">{a.reasons[i]}</p>}
                <p className="mt-2 text-sm text-foreground"><span className="font-bold">{tr("Contoh subjek elektif", "Example elective subjects")}:</span> {r.pathway.subjects.map((x) => tb(x)).join(", ")}</p>
                <p className="mt-1 text-sm text-foreground"><span className="font-bold">{tr("Kerjaya untuk diterokai", "Careers to explore")}:</span> {r.pathway.careers.map((x) => tb(x)).join(", ")}</p>
              </li>
            ))}
          </ol>
        </Sec>

        <Sec n={5} title={`${tr("Penerangan cadangan", "Recommendation explanation")} — ${analysis ? (analysis.source === "ai" ? tr("dijana oleh AI", "AI-generated") : tr("analisis berasaskan peraturan (bukan AI)", "rule-based analysis (not AI)")) : "…"}`}>
          {a ? (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-foreground">{a.summary}</p>
              <div className="grid gap-5 sm:grid-cols-2">
                <div><h3 className="mb-1 text-sm font-extrabold text-foreground">{tr("Perkara untuk diperbaiki", "Areas to improve")}</h3><Items items={a.improvements} /></div>
                <div><h3 className="mb-1 text-sm font-extrabold text-foreground">{tr("Laluan alternatif", "Alternative pathways")}</h3><Items items={a.alternatives} /></div>
              </div>
            </div>
          ) : <p className="text-sm text-muted-foreground" role="status">{tr("Sedang menyediakan penerangan…", "Preparing the explanation…")}</p>}
        </Sec>

        <Sec n={6} title={tr("Langkah seterusnya", "Suggested next steps")}>
          {a ? <Items items={a.nextSteps} /> : <p className="text-sm text-muted-foreground">…</p>}
          <p className="mt-4 text-sm font-bold text-foreground">{tr("Tingkatan 3 → Tingkatan 4 & 5 → SPM → Pengajian Lanjutan → Kerjaya", "Form 3 → Form 4 & 5 → SPM → Further Education → Career")}</p>
        </Sec>

        <DisclaimerNote className="mt-8" />
      </article>
    </div>
  );
}
