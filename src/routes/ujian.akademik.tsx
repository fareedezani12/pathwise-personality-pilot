import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { useEffect, useState } from "react";

import { Character } from "@/components/Character";
import { MarksChart } from "@/components/Charts";
import { AssessmentSteps } from "@/components/QuestionFlow";
import { Button } from "@/components/ui/button";
import { SUBJECTS } from "@/data/subjects";
import { useLang } from "@/lib/i18n";
import { averageMark, parseMark } from "@/lib/scoring";
import { setState, useStore } from "@/lib/store";
import type { Marks, SubjectId } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/ujian/akademik")({
  head: () => ({
    meta: [
      { title: "Prestasi Akademik – PathIQ" },
      { name: "description", content: "Masukkan markah terkini bagi subjek Tingkatan 3. Subjek tanpa markah boleh dilangkau." },
      { property: "og:title", content: "Prestasi Akademik – PathIQ" },
      { property: "og:description", content: "Masukkan markah terkini bagi subjek Tingkatan 3. Subjek tanpa markah boleh dilangkau." },
    ],
  }),
  component: Academic,
});

function Academic() {
  const { tr, tb } = useLang();
  const s = useStore();
  const navigate = useNavigate();
  const [raw, setRaw] = useState<Partial<Record<SubjectId, string>>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!s.ready || loaded) return;
    setLoaded(true);
    setRaw(Object.fromEntries(Object.entries(s.marks).map(([k, v]) => [k, String(v)])));
  }, [s.ready, s.marks, loaded]);

  const update = (id: SubjectId, value: string) => {
    const next = { ...raw, [id]: value };
    setRaw(next);
    const marks: Marks = {};
    for (const sub of SUBJECTS) {
      const m = parseMark(next[sub.id] ?? "");
      if (typeof m === "number") marks[sub.id] = m;
    }
    setState({ marks, demoId: null });
  };

  const invalid = SUBJECTS.filter((sub) => parseMark(raw[sub.id] ?? "") === "invalid");
  const entered = Object.keys(s.marks).length;
  const avg = averageMark(s.marks);

  const finish = () => {
    if (invalid.length) return;
    setState({ academicDone: true });
    void navigate({ to: "/keputusan" });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <AssessmentSteps current={4} />
      <div className="mx-auto mb-8 max-w-3xl text-center">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">{tr("Prestasi Akademik", "Academic Performance")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{tr("Masukkan markah terkini (0–100). Biarkan kosong jika tiada markah — subjek itu tidak akan dikira.", "Enter your latest marks (0–100). Leave a subject blank if you have no mark — it will not be counted.")}</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <form className="card-soft p-5 sm:p-7" onSubmit={(e) => { e.preventDefault(); finish(); }} noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            {SUBJECTS.map((sub) => {
              const bad = parseMark(raw[sub.id] ?? "") === "invalid";
              return (
                <div key={sub.id} className={sub.id === "pim" ? "sm:col-span-2" : ""}>
                  <label htmlFor={`m-${sub.id}`} className="flex items-center justify-between text-sm font-bold text-foreground">
                    <span>{tb(sub.name)}</span>
                    {sub.optional && <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">{tr("jika diambil", "if taken")}</span>}
                  </label>
                  <div className="mt-1.5 flex items-center gap-2">
                    <input
                      id={`m-${sub.id}`}
                      inputMode="numeric"
                      value={raw[sub.id] ?? ""}
                      onChange={(e) => update(sub.id, e.target.value)}
                      placeholder={tr("Langkau", "Skip")}
                      aria-invalid={bad || undefined}
                      aria-describedby={bad ? `e-${sub.id}` : undefined}
                      className={cn("h-12 w-full rounded-2xl border bg-card px-4 text-base font-bold text-foreground placeholder:font-medium placeholder:text-muted-foreground/60", bad ? "border-destructive" : "border-input")}
                    />
                    <span className="text-sm font-bold text-muted-foreground">/100</span>
                  </div>
                  {bad && <p id={`e-${sub.id}`} role="alert" className="mt-1 text-xs font-semibold text-destructive">{tr("Masukkan nombor bulat antara 0 dan 100.", "Enter a whole number between 0 and 100.")}</p>}
                  {sub.id === "pim" && (
                    <div className="mt-3 flex flex-wrap items-center gap-2" role="radiogroup" aria-label={tr("Subjek yang diambil", "Subject taken")}>
                      <span className="text-xs font-semibold text-muted-foreground">{tr("Saya mengambil:", "I take:")}</span>
                      {(["islam", "moral"] as const).map((v) => (
                        <button key={v} type="button" role="radio" aria-checked={s.pimType === v} onClick={() => setState({ pimType: v })} className={cn("rounded-full px-3 py-1.5 text-xs font-bold transition-colors", s.pimType === v ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent")}>
                          {v === "islam" ? tr("Pendidikan Islam", "Islamic Education") : tr("Pendidikan Moral", "Moral Education")}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <p className="mt-5 flex gap-2 rounded-2xl bg-muted px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0 text-primary" />
            {entered === 0
              ? tr("Tiada markah dimasukkan. Kamu masih boleh teruskan — cadangan akan berdasarkan minat dan personaliti sahaja.", "No marks entered. You can still continue — suggestions will be based on interests and personality only.")
              : tr(`${entered} subjek dimasukkan. Subjek yang dikosongkan tidak dikira sebagai sifar.`, `${entered} subject(s) entered. Blank subjects are not counted as zero.`)}
          </p>
          <div className="mt-6 flex items-center justify-between gap-3">
            <Button asChild variant="outline" size="lg">
              <Link to="/ujian/minat"><ArrowLeft />{tr("Sebelumnya", "Previous")}</Link>
            </Button>
            <Button type="submit" variant="hero" size="lg" disabled={invalid.length > 0}>
              {tr("Lihat Keputusan Saya", "See My Results")}
              <ArrowRight />
            </Button>
          </div>
        </form>
        <div className="card-soft relative overflow-hidden p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-extrabold text-foreground">{tr("Carta prestasi", "Performance chart")}</h2>
              <p className="text-sm text-muted-foreground">{tr("Dikemas kini semasa kamu menaip.", "Updates as you type.")}</p>
            </div>
            <div className="rounded-2xl bg-accent px-4 py-2 text-center">
              <span className="block text-2xl font-extrabold text-primary">{avg ?? "–"}</span>
              <span className="block text-[11px] font-bold text-muted-foreground">{tr("Purata", "Average")}</span>
            </div>
          </div>
          <div className="mt-4"><MarksChart marks={s.marks} /></div>
          <Character code="ISTJ" className="mx-auto mt-2 h-32" float />
        </div>
      </div>
    </div>
  );
}
