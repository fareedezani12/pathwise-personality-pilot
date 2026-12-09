import { ArrowLeft, ArrowRight, Check, Save } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Character } from "@/components/Character";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import type { B } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface FlowQuestion {
  id: number;
  text: B;
  character: string;
  tag: B;
}

const SIZES = ["size-14 sm:size-16", "size-11 sm:size-13", "size-9 sm:size-11", "size-11 sm:size-13", "size-14 sm:size-16"];
const TONES = [
  "border-rose text-rose data-[on=true]:bg-rose hover:bg-rose-soft",
  "border-rose/70 text-rose data-[on=true]:bg-rose hover:bg-rose-soft",
  "border-muted-foreground/50 text-muted-foreground data-[on=true]:bg-muted-foreground hover:bg-muted",
  "border-diplomat/70 text-diplomat data-[on=true]:bg-diplomat hover:bg-diplomat-soft",
  "border-diplomat text-diplomat data-[on=true]:bg-diplomat hover:bg-diplomat-soft",
];

export function LikertScale({
  value,
  onChange,
  labels,
}: {
  value: number | undefined;
  onChange: (v: number) => void;
  labels: B[];
}) {
  const { tb } = useLang();
  return (
    <div>
      <div role="radiogroup" className="flex items-center justify-center gap-3 sm:gap-5">
        {labels.map((label, i) => {
          const v = i + 1;
          const on = value === v;
          return (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={`${v} – ${tb(label)}`}
              title={tb(label)}
              data-on={on}
              onClick={() => onChange(v)}
              className={cn(
                "inline-flex shrink-0 items-center justify-center rounded-full border-[3px] bg-card transition-all duration-200 hover:scale-110 data-[on=true]:scale-110 data-[on=true]:text-primary-foreground data-[on=true]:shadow-pop",
                SIZES[i],
                TONES[i],
              )}
            >
              {on && <Check className="size-5" strokeWidth={3} />}
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex justify-between text-xs font-bold sm:text-sm">
        <span className="text-rose">{tb(labels[0] as B)}</span>
        <span className="text-diplomat">{tb(labels[4] as B)}</span>
      </div>
      <p className="mt-2 min-h-5 text-center text-sm font-semibold text-foreground" aria-live="polite">
        {value ? tb(labels[value - 1] as B) : ""}
      </p>
    </div>
  );
}

export function QuestionFlow({
  questions,
  answers,
  onAnswer,
  labels,
  onFinish,
  finishLabel,
  prompt,
}: {
  questions: FlowQuestion[];
  answers: Record<string, number>;
  onAnswer: (id: number, v: number) => void;
  labels: B[];
  onFinish: () => void;
  finishLabel: string;
  prompt?: string;
}) {
  const { tr, tb } = useLang();
  const [index, setIndex] = useState(0);
  const started = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Resume at the first unanswered question once the saved session has loaded.
  useEffect(() => {
    if (started.current || Object.keys(answers).length === 0) return;
    started.current = true;
    const first = questions.findIndex((q) => answers[String(q.id)] === undefined);
    setIndex(first === -1 ? questions.length - 1 : first);
  }, [answers, questions]);

  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  const q = questions[index] as FlowQuestion;
  const value = answers[String(q.id)];
  const answered = questions.filter((x) => answers[String(x.id)] !== undefined).length;
  const last = index === questions.length - 1;
  const allDone = answered === questions.length;

  const choose = (v: number) => {
    started.current = true;
    onAnswer(q.id, v);
    if (timer.current) clearTimeout(timer.current);
    if (!last) timer.current = setTimeout(() => setIndex((i) => Math.min(i + 1, questions.length - 1)), 380);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key >= "1" && e.key <= "5") choose(Number(e.key));
      else if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
      else if (e.key === "ArrowRight" && value !== undefined) setIndex((i) => Math.min(questions.length - 1, i + 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between text-sm font-bold">
        <span className="text-primary">
          {tr("Soalan", "Question")} {index + 1} / {questions.length}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
          <Save className="size-3.5" />
          {tr("Jawapan disimpan automatik", "Answers saved automatically")}
        </span>
      </div>
      <div
        className="mt-2 h-3 overflow-hidden rounded-full bg-accent"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-valuenow={answered}
        aria-label={tr("Kemajuan penilaian", "Assessment progress")}
      >
        <div className="h-full rounded-full bg-hero transition-all duration-500" style={{ width: `${(answered / questions.length) * 100}%` }} />
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-1.5" aria-hidden>
        {questions.map((x, i) => (
          <button
            key={x.id}
            type="button"
            tabIndex={-1}
            onClick={() => setIndex(i)}
            className={cn(
              "h-1.5 w-4 rounded-full transition-colors",
              i === index ? "bg-primary" : answers[String(x.id)] !== undefined ? "bg-secondary/70" : "bg-border",
            )}
          />
        ))}
      </div>

      <div key={q.id} className="card-soft relative mt-8 animate-rise overflow-hidden px-5 pb-8 pt-6 sm:px-10">
        <div className="pointer-events-none absolute -right-10 -top-10 size-44 rounded-full bg-dawn opacity-80" />
        <div className="relative flex flex-col items-center gap-2 sm:flex-row sm:items-end sm:gap-6">
          <Character code={q.character} className="h-36 w-28 shrink-0 sm:h-44 sm:w-32" float />
          <div className="text-center sm:pb-4 sm:text-left">
            <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">{tb(q.tag)}</span>
            {prompt && <p className="mt-3 text-sm font-semibold text-muted-foreground">{prompt}</p>}
            <h2 className="mt-2 text-balance text-xl font-extrabold leading-snug text-foreground sm:text-2xl">{tb(q.text)}</h2>
          </div>
        </div>
        <div className="relative mt-8">
          <LikertScale value={value} onChange={choose} labels={labels} />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <Button variant="outline" size="lg" disabled={index === 0} onClick={() => setIndex((i) => Math.max(0, i - 1))}>
          <ArrowLeft />
          {tr("Sebelumnya", "Previous")}
        </Button>
        {last ? (
          <Button variant="hero" size="lg" disabled={!allDone} onClick={onFinish}>
            {finishLabel}
            <ArrowRight />
          </Button>
        ) : (
          <Button variant="hero" size="lg" disabled={value === undefined} onClick={() => setIndex((i) => i + 1)}>
            {tr("Seterusnya", "Next")}
            <ArrowRight />
          </Button>
        )}
      </div>
      {last && !allDone && (
        <p className="mt-3 text-center text-sm font-semibold text-rose">
          {tr(`Masih ada ${questions.length - answered} soalan belum dijawab — klik petak di atas untuk kembali.`, `${questions.length - answered} question(s) still unanswered — use the markers above to go back.`)}
        </p>
      )}
      <p className="mt-4 hidden text-center text-xs text-muted-foreground sm:block">
        {tr("Petua: tekan kekunci 1–5 untuk menjawab, ← → untuk bertukar soalan.", "Tip: press keys 1–5 to answer, ← → to move between questions.")}
      </p>
    </div>
  );
}

export function AssessmentSteps({ current }: { current: 1 | 2 | 3 | 4 }) {
  const { tr } = useLang();
  const steps = [tr("Profil", "Profile"), tr("Personaliti", "Personality"), tr("Minat", "Interests"), tr("Akademik", "Academics")];
  return (
    <ol className="mx-auto mb-8 flex max-w-3xl items-center justify-center gap-2 text-xs font-bold sm:gap-3 sm:text-sm">
      {steps.map((label, i) => {
        const n = i + 1;
        return (
          <li key={label} className="flex items-center gap-2 sm:gap-3">
            <span
              aria-current={n === current ? "step" : undefined}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3 py-1.5",
                n === current ? "bg-hero text-primary-foreground shadow-soft" : n < current ? "bg-accent text-primary" : "bg-muted text-muted-foreground",
              )}
            >
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-background/25">{n < current ? <Check className="size-3.5" /> : n}</span>
              <span className={n === current ? "" : "hidden sm:inline"}>{label}</span>
            </span>
            {n < 4 && <span className="h-0.5 w-3 rounded bg-border sm:w-6" />}
          </li>
        );
      })}
    </ol>
  );
}
