import { DIM_INFO, MBTI_QUESTIONS, RIASEC_ORDER, RIASEC_QUESTIONS } from "@/data/questions";
import { MODEL_WEIGHTS, PATHWAYS, type Pathway } from "@/data/pathways";
import type { Dim, Marks, RiasecKey, SubjectId } from "@/lib/types";

export type Answers = Record<string, number>;
const DIMS: Dim[] = ["EI", "SN", "TF", "JP"];
/** Used only when every answer in a dimension cancels out and the anchor question is neutral too. */
const TIE_FALLBACK: Record<Dim, string> = { EI: "I", SN: "N", TF: "F", JP: "P" };

export interface DimResult {
  letter: string;
  /** 0–100 share leaning to the first letter of the dimension (50 = balanced). */
  firstPct: number;
  tied: boolean;
}
export interface PersonalityResult {
  code: string;
  dims: Record<Dim, DimResult>;
  answered: number;
  complete: boolean;
}

export function scorePersonality(answers: Answers): PersonalityResult {
  const dims = {} as Record<Dim, DimResult>;
  let answered = 0;
  for (const dim of DIMS) {
    const info = DIM_INFO[dim];
    const items = MBTI_QUESTIONS.filter((q) => q.dim === dim);
    let raw = 0;
    let max = 0;
    let anchor: string | null = null;
    for (const q of items) {
      const v = answers[String(q.id)];
      if (v === undefined) continue;
      answered++;
      // Items keyed to the second letter are reverse-scored.
      const signed = (v - 3) * (q.key === info.first ? 1 : -1);
      raw += signed;
      max += 2;
      if (anchor === null && signed !== 0) anchor = signed > 0 ? info.first : info.second;
    }
    const tied = raw === 0;
    const letter = raw > 0 ? info.first : raw < 0 ? info.second : (anchor ?? TIE_FALLBACK[dim]);
    dims[dim] = { letter, firstPct: max === 0 ? 50 : Math.round(50 + (raw / max) * 50), tied };
  }
  return {
    code: DIMS.map((d) => dims[d].letter).join(""),
    dims,
    answered,
    complete: answered === MBTI_QUESTIONS.length,
  };
}

export interface RiasecResult {
  scores: Record<RiasecKey, number>;
  top3: RiasecKey[];
  answered: number;
  complete: boolean;
}

export function scoreRiasec(answers: Answers): RiasecResult {
  const scores = {} as Record<RiasecKey, number>;
  let answered = 0;
  for (const key of RIASEC_ORDER) {
    const vals = RIASEC_QUESTIONS.filter((q) => q.type === key)
      .map((q) => answers[String(q.id)])
      .filter((v): v is number => v !== undefined);
    answered += vals.length;
    scores[key] = vals.length
      ? Math.round((vals.reduce((a, v) => a + (v - 1) / 4, 0) / vals.length) * 100)
      : 0;
  }
  const top3 = [...RIASEC_ORDER].sort((a, b) => scores[b] - scores[a]).slice(0, 3);
  return { scores, top3, answered, complete: answered === RIASEC_QUESTIONS.length };
}

export function isValidMark(v: unknown): v is number {
  return typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= 100;
}

/** Average of the marks that were actually entered. Missing subjects are ignored, never counted as 0. */
export function averageMark(marks: Marks): number | null {
  const vals = Object.values(marks).filter(isValidMark);
  return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
}

export interface Recommendation {
  pathway: Pathway;
  score: number;
  parts: { personality: number; interest: number; academic: number | null };
  /** Weights actually applied (renormalised when no relevant marks were entered). */
  weights: { personality: number; interest: number; academic: number };
  topInterests: RiasecKey[];
  strongSubjects: SubjectId[];
  weakSubjects: SubjectId[];
  missingSubjects: SubjectId[];
}

function personalityFit(p: Pathway, dims: Record<Dim, DimResult>): number {
  const leans = Object.entries(p.lean) as [Dim, number][];
  if (!leans.length) return 70;
  const mean =
    leans.reduce((a, [dim, lean]) => a + lean * ((dims[dim].firstPct - 50) / 50), 0) / leans.length;
  // Centred on 70 and bounded to 40–100: personality nudges the score, it never rules a pathway out.
  return Math.round(Math.max(40, Math.min(100, 70 + 30 * mean * 2)));
}

function interestFit(p: Pathway, scores: Record<RiasecKey, number>): number {
  return Math.round(
    (Object.entries(p.riasec) as [RiasecKey, number][]).reduce((a, [k, w]) => a + w * scores[k], 0),
  );
}

function academicFit(p: Pathway, marks: Marks): number | null {
  let sum = 0;
  let wsum = 0;
  for (const [id, w] of Object.entries(p.marks) as [SubjectId, number][]) {
    const m = marks[id];
    if (!isValidMark(m)) continue;
    sum += m * w;
    wsum += w;
  }
  return wsum === 0 ? null : Math.round(sum / wsum);
}

export function recommend(
  personality: PersonalityResult,
  riasec: RiasecResult,
  marks: Marks,
  pimType: "islam" | "moral" = "islam",
): Recommendation[] {
  return PATHWAYS.filter((p) => !(p.islamOnly && pimType === "moral"))
    .map((pathway): Recommendation => {
      const parts = {
        personality: personalityFit(pathway, personality.dims),
        interest: interestFit(pathway, riasec.scores),
        academic: academicFit(pathway, marks),
      };
      const w = { ...MODEL_WEIGHTS } as { personality: number; interest: number; academic: number };
      if (parts.academic === null) {
        const rest = w.personality + w.interest;
        w.personality /= rest;
        w.interest /= rest;
        w.academic = 0;
      }
      const score = Math.round(
        parts.personality * w.personality + parts.interest * w.interest + (parts.academic ?? 0) * w.academic,
      );
      const subjectIds = Object.keys(pathway.marks) as SubjectId[];
      return {
        pathway,
        score,
        parts,
        weights: w,
        topInterests: (Object.entries(pathway.riasec) as [RiasecKey, number][])
          .sort((a, b) => b[1] * riasec.scores[b[0]] - a[1] * riasec.scores[a[0]])
          .slice(0, 2)
          .map(([k]) => k),
        strongSubjects: subjectIds.filter((id) => isValidMark(marks[id]) && (marks[id] as number) >= 70),
        weakSubjects: subjectIds.filter((id) => isValidMark(marks[id]) && (marks[id] as number) < 55),
        missingSubjects: subjectIds.filter((id) => !isValidMark(marks[id])),
      };
    })
    .sort((a, b) => b.score - a.score);
}

/** Returns the mark, null when left blank (skipped), or "invalid". */
export function parseMark(raw: string): number | null | "invalid" {
  const t = raw.trim();
  if (t === "") return null;
  if (!/^\d{1,3}$/.test(t)) return "invalid";
  const n = Number(t);
  return n >= 0 && n <= 100 ? n : "invalid";
}

