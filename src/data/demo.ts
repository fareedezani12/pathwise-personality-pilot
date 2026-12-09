import { MBTI_QUESTIONS, RIASEC_QUESTIONS } from "@/data/questions";
import type { Profile, State } from "@/lib/store";
import type { B, Marks, RiasecKey } from "@/lib/types";

export interface DemoProfile {
  id: string;
  title: B;
  blurb: B;
  character: string;
  profile: Profile;
  type: string;
  interest: Record<RiasecKey, [number, number, number]>;
  marks: Marks;
  pimType: "islam" | "moral";
}

export const DEMO_PROFILES: DemoProfile[] = [
  {
    id: "sains",
    title: ["Minat sains dan teknologi", "Into science and technology"],
    blurb: ["Suka makmal, pengaturcaraan dan teka-teki logik.", "Loves the lab, coding and logic puzzles."],
    character: "INTP",
    profile: { nickname: "Aiman", school: "", level: "Tingkatan 3", aspiration: "Jurutera perisian" },
    type: "INTP",
    interest: { R: [4, 4, 3], I: [5, 5, 5], A: [2, 3, 2], S: [3, 3, 2], E: [2, 3, 2], C: [4, 3, 4] },
    marks: { bm: 74, bi: 81, math: 92, sci: 90, sej: 68, geo: 72, rbt: 85, ask: 88, pim: 80 },
    pimType: "islam",
  },
  {
    id: "niaga",
    title: ["Minat perniagaan dan kepimpinan", "Into business and leadership"],
    blurb: ["Mengetuai kelab, aktif di koperasi dan suka merancang.", "Leads a club, active in the co-op and loves planning."],
    character: "ENTJ",
    profile: { nickname: "Sofea", school: "", level: "Tingkatan 3", aspiration: "Usahawan" },
    type: "ENTJ",
    interest: { R: [2, 1, 2], I: [3, 3, 2], A: [2, 2, 3], S: [4, 3, 3], E: [5, 5, 5], C: [4, 5, 4] },
    marks: { bm: 82, bi: 86, math: 84, sci: 66, sej: 79, geo: 77, rbt: 70, pim: 83 },
    pimType: "islam",
  },
  {
    id: "kreatif",
    title: ["Minat kreativiti dan komunikasi", "Into creativity and communication"],
    blurb: ["Gemar menulis, menyunting video dan berpentas.", "Enjoys writing, video editing and performing."],
    character: "ENFP",
    profile: { nickname: "Mei Ling", school: "", level: "Tingkatan 3", aspiration: "Pencipta kandungan" },
    type: "ENFP",
    interest: { R: [2, 2, 3], I: [2, 3, 3], A: [5, 5, 5], S: [5, 4, 4], E: [4, 3, 4], C: [2, 2, 2] },
    marks: { bm: 85, bi: 91, math: 58, sci: 62, sej: 80, geo: 74, rbt: 76, pim: 84 },
    pimType: "moral",
  },
];

/** Builds a full, fictional answer sheet so demo results run through the real scoring. */
export function demoState(d: DemoProfile): Partial<State> {
  const mbti: Record<string, number> = {};
  for (const q of MBTI_QUESTIONS) {
    const agrees = d.type.includes(q.key);
    mbti[String(q.id)] = agrees ? (q.id % 3 === 0 ? 4 : 5) : q.id % 2 === 0 ? 2 : 1;
  }
  const riasec: Record<string, number> = {};
  const seen: Partial<Record<RiasecKey, number>> = {};
  for (const q of [...RIASEC_QUESTIONS].sort((a, b) => a.id - b.id)) {
    const i = seen[q.type] ?? 0;
    seen[q.type] = i + 1;
    riasec[String(q.id)] = d.interest[q.type][i] ?? 3;
  }
  return {
    profile: d.profile,
    mbti,
    riasec,
    marks: d.marks,
    pimType: d.pimType,
    academicDone: true,
    demoId: d.id,
    chat: [],
    analysis: null,
  };
}
