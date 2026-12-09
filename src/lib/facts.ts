import { personalityByCode } from "@/data/personalities";
import { PATHWAYS } from "@/data/pathways";
import { DIM_INFO, RIASEC_INFO, RIASEC_ORDER } from "@/data/questions";
import { SUBJECTS } from "@/data/subjects";
import type { AiFacts } from "@/lib/ai.functions";
import type { AnalysisContext } from "@/lib/analysis";
import { isValidMark } from "@/lib/scoring";
import type { Dim, Lang } from "@/lib/types";

/** Compact, non-identifying summary of the student's results that is sent to the AI service. */
export function buildFacts(ctx: AnalysisContext, lang: Lang): AiFacts {
  const type = personalityByCode(ctx.personality.code);
  return {
    lang,
    nickname: ctx.nickname.slice(0, 40),
    aspiration: ctx.aspiration.slice(0, 80),
    type: `${ctx.personality.code}${type ? ` – ${type.name[0]}` : ""}`,
    dims: (Object.keys(ctx.personality.dims) as Dim[]).map((d) => {
      const r = ctx.personality.dims[d];
      const info = DIM_INFO[d];
      return `${info.firstName[0]} ${r.firstPct}% / ${info.secondName[0]} ${100 - r.firstPct}%${r.tied ? " (seimbang)" : ""}`;
    }),
    interests: RIASEC_ORDER.map((k) => `${RIASEC_INFO[k].name[0]} ${ctx.riasec.scores[k]}`),
    marks: SUBJECTS.filter((s) => isValidMark(ctx.marks[s.id])).map((s) => `${s.name[0]} ${ctx.marks[s.id]}`),
    recs: ctx.recs.slice(0, 5).map(
      (r) =>
        `${r.pathway.name[0]} — skor ${r.score}% (personaliti ${r.parts.personality}, minat ${r.parts.interest}, akademik ${r.parts.academic ?? "tiada markah"}); subjek: ${r.pathway.subjects.map((s) => s[0]).join(", ")}`.slice(0, 400),
    ),
  };
}

export function pathwayReference(): string {
  return PATHWAYS.map(
    (p) =>
      `- ${p.name[0]} [${p.kind === "official" ? "kategori pakej rasmi" : "contoh kombinasi/laluan"}; ${p.group[0]}]: ${p.desc[0]} Subjek contoh: ${p.subjects.map((s) => s[0]).join(", ")}. Kerjaya: ${p.careers.map((c) => c[0]).join(", ")}.`,
  )
    .join("\n")
    .slice(0, 3000);
}
