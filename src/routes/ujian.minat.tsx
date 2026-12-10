import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { Character } from "@/components/Character";
import { AssessmentSteps, QuestionFlow, type FlowQuestion } from "@/components/QuestionFlow";
import { INTEREST_LABELS, RIASEC_INFO, RIASEC_ORDER, RIASEC_QUESTIONS } from "@/data/questions";
import { useLang } from "@/lib/i18n";
import { setState, useStore } from "@/lib/store";

export const Route = createFileRoute("/ujian/minat")({
  head: () => ({
    meta: [
      { title: "Penilaian Minat Kerjaya – PathIQ" },
      { name: "description", content: "18 aktiviti berasaskan kerangka Holland RIASEC untuk mengenal pasti minat kerjaya pelajar." },
      { property: "og:title", content: "Penilaian Minat Kerjaya – PathIQ" },
      { property: "og:description", content: "18 aktiviti berasaskan kerangka Holland RIASEC untuk mengenal pasti minat kerjaya pelajar." },
    ],
  }),
  component: InterestTest,
});

const QUESTIONS: FlowQuestion[] = RIASEC_QUESTIONS.map((q) => ({
  id: q.id,
  text: q.text,
  character: RIASEC_INFO[q.type].character,
  tag: RIASEC_INFO[q.type].name,
}));

function InterestTest() {
  const { tr, tb } = useLang();
  const s = useStore();
  const navigate = useNavigate();
  return (
    <div className="px-4 py-10">
      <AssessmentSteps current={3} />
      <div className="mx-auto mb-6 max-w-3xl text-center">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">{tr("Minat Kerjaya", "Career Interests")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{tr("Bayangkan kamu melakukan aktiviti ini. Sejauh mana kamu berminat? Jangan fikir sama ada kamu pandai atau tidak.", "Imagine doing each activity. How interested are you? Don't worry about whether you are good at it.")}</p>
      </div>
      <QuestionFlow
        questions={QUESTIONS}
        answers={s.riasec}
        labels={INTEREST_LABELS}
        prompt={tr("Sejauh mana kamu berminat untuk…", "How interested are you in…")}
        onAnswer={(id, v) => setState((st) => ({ riasec: { ...st.riasec, [String(id)]: v }, demoId: null }))}
        onFinish={() => void navigate({ to: "/ujian/akademik" })}
        finishLabel={tr("Teruskan ke Akademik", "Continue to Academics")}
      />
      <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">
        {RIASEC_ORDER.map((k) => (
          <li key={k} className="flex items-center gap-2 rounded-2xl bg-card p-2 pr-3 shadow-soft">
            <Character code={RIASEC_INFO[k].character} className="h-12 w-9 shrink-0" />
            <span>
              <span className="block text-xs font-extrabold text-foreground">{tb(RIASEC_INFO[k].name)}</span>
              <span className="block text-[11px] text-muted-foreground">{tb(RIASEC_INFO[k].short)}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
