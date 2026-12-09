/** Bilingual text: [Bahasa Melayu, English]. */
export type B = readonly [string, string];
export type Lang = "ms" | "en";
export type Dim = "EI" | "SN" | "TF" | "JP";
export type RiasecKey = "R" | "I" | "A" | "S" | "E" | "C";
export type SubjectId = "bm" | "bi" | "math" | "sci" | "sej" | "geo" | "rbt" | "ask" | "pim";
export type FamilyId = "analyst" | "diplomat" | "sentinel" | "explorer";
export type Marks = Partial<Record<SubjectId, number>>;

export interface Analysis {
  summary: string;
  strengths: string[];
  learning: string[];
  reasons: string[];
  improvements: string[];
  alternatives: string[];
  nextSteps: string[];
}
