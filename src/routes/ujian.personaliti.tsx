import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Info } from "lucide-react";

import { AssessmentSteps, QuestionFlow, type FlowQuestion } from "@/components/QuestionFlow";
import { PERSONALITIES } from "@/data/personalities";
import { AGREE_LABELS, DIM_INFO, MBTI_QUESTIONS } from "@/data/questions";
import { useLang } from "@/lib/i18n";
import { setState, useStore } from "@/lib/store";

export const Route = createFileRoute("/ujian/personaliti")({
  head: () => ({
    meta: [
      { title: "Penilaian Personaliti – PathIQ" },
      { name: "description", content: "24 soalan penerokaan personaliti merentas empat dimensi untuk pelajar Tingkatan 3." },
      { property: "og:title", content: "Penilaian Personaliti – PathIQ" },
      { property: "og:description", content: "24 soalan penerokaan personaliti merentas empat dimensi untuk pelajar Tingkatan 3." },
    ],
  }),
  component: PersonalityTest,
});

const QUESTIONS: FlowQuestion[] = MBTI_QUESTIONS.map((q, i) => {
  const info = DIM_INFO[q.dim];
  return {
    id: q.id,
    text: q.text,
    character: (PERSONALITIES[(i * 5) % 16] as (typeof PERSONALITIES)[number]).code,
    tag: [`${info.firstName[0]} / ${info.secondName[0]}`, `${info.firstName[1]} / ${info.secondName[1]}`],
  };
});

function PersonalityTest() {
  const { tr } = useLang();
  const s = useStore();
  const navigate = useNavigate();
  return (
    <div className="px-4 py-10">
      <AssessmentSteps current={2} />
      <div className="mx-auto mb-6 max-w-3xl text-center">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">{tr("Penerokaan Personaliti", "Personality Exploration")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{tr("Sejauh mana kamu bersetuju dengan pernyataan ini? Tiada jawapan betul atau salah.", "How much do you agree with each statement? There are no right or wrong answers.")}</p>
      </div>
      <QuestionFlow
        questions={QUESTIONS}
        answers={s.mbti}
        labels={AGREE_LABELS}
        onAnswer={(id, v) => setState((st) => ({ mbti: { ...st.mbti, [String(id)]: v }, demoId: null }))}
        onFinish={() => void navigate({ to: "/ujian/minat" })}
        finishLabel={tr("Teruskan ke Minat Kerjaya", "Continue to Career Interests")}
      />
      <p className="mx-auto mt-8 flex max-w-3xl gap-2 rounded-2xl bg-muted px-4 py-3 text-xs leading-relaxed text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" />
        {tr(
          "Ini ialah penilaian penerokaan personaliti ciptaan PathIQ. Ia bukan ujian MBTI® atau 16Personalities yang rasmi dan tidak disahkan secara klinikal.",
          "This is an exploratory personality assessment created by PathIQ. It is not an official MBTI® or 16Personalities test and is not clinically validated.",
        )}
      </p>
    </div>
  );
}
