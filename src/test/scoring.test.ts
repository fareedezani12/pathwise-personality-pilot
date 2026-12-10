import { describe, expect, it } from "vitest";

import { DEMO_PROFILES, demoState } from "@/data/demo";
import { MODEL_WEIGHTS, PATHWAYS } from "@/data/pathways";
import { MBTI_QUESTIONS, RIASEC_QUESTIONS } from "@/data/questions";
import { averageMark, parseMark, recommend, scorePersonality, scoreRiasec } from "@/lib/scoring";

const answerAll = (pick: (q: (typeof MBTI_QUESTIONS)[number]) => number) =>
  Object.fromEntries(MBTI_QUESTIONS.map((q) => [String(q.id), pick(q)]));
const interests = (v: number) => Object.fromEntries(RIASEC_QUESTIONS.map((q) => [String(q.id), v]));

describe("questionnaires", () => {
  it("has 24 personality questions, 6 per dimension, 3 keyed to each pole", () => {
    expect(MBTI_QUESTIONS).toHaveLength(24);
    for (const [dim, a, b] of [["EI", "E", "I"], ["SN", "S", "N"], ["TF", "T", "F"], ["JP", "J", "P"]] as const) {
      const items = MBTI_QUESTIONS.filter((q) => q.dim === dim);
      expect(items.filter((q) => q.key === a)).toHaveLength(3);
      expect(items.filter((q) => q.key === b)).toHaveLength(3);
    }
  });
  it("has 18 interest questions, 3 per RIASEC area", () => {
    expect(RIASEC_QUESTIONS).toHaveLength(18);
    for (const k of ["R", "I", "A", "S", "E", "C"]) expect(RIASEC_QUESTIONS.filter((q) => q.type === k)).toHaveLength(3);
  });
});

describe("personality scoring", () => {
  it("reverse-scores items keyed to the second letter", () => {
    const r = scorePersonality(answerAll((q) => ("INTP".includes(q.key) ? 5 : 1)));
    expect(r.code).toBe("INTP");
    expect(r.dims.EI.firstPct).toBe(0);
    expect(r.complete).toBe(true);
  });
  it("agreeing with everything cancels out instead of favouring one pole", () => {
    const r = scorePersonality(answerAll(() => 5));
    expect(r.dims.EI.firstPct).toBe(50);
    expect(r.dims.EI.tied).toBe(true);
  });
  it("breaks a tie with the first non-neutral answer in that dimension", () => {
    // Q1 (E) agree 5, Q2 (I) agree 5, everything else neutral: raw 0, anchor is Q1 -> E.
    const r = scorePersonality({ ...answerAll(() => 3), "1": 5, "2": 5 });
    expect(r.dims.EI.tied).toBe(true);
    expect(r.code[0]).toBe("E");
  });
  it("still returns a four-letter profile when every answer is neutral", () => {
    expect(scorePersonality(answerAll(() => 3)).code).toBe("INFP");
  });
});

describe("interest scoring", () => {
  it("returns the three strongest areas", () => {
    const a = interests(1);
    for (const q of RIASEC_QUESTIONS) if (q.type === "A") a[String(q.id)] = 5;
    for (const q of RIASEC_QUESTIONS) if (q.type === "S") a[String(q.id)] = 4;
    for (const q of RIASEC_QUESTIONS) if (q.type === "E") a[String(q.id)] = 3;
    const r = scoreRiasec(a);
    expect(r.top3).toEqual(["A", "S", "E"]);
    expect(r.scores.A).toBe(100);
    expect(r.scores.R).toBe(0);
  });
});

describe("marks", () => {
  it("accepts 0 to 100 and rejects anything else", () => {
    expect(parseMark("0")).toBe(0);
    expect(parseMark("100")).toBe(100);
    expect(parseMark("101")).toBe("invalid");
    expect(parseMark("-5")).toBe("invalid");
    expect(parseMark("7.5")).toBe("invalid");
    expect(parseMark("abc")).toBe("invalid");
  });
  it("treats a blank subject as skipped, not zero", () => {
    expect(parseMark("")).toBeNull();
    expect(averageMark({ math: 80, sci: 60 })).toBe(70);
    expect(averageMark({})).toBeNull();
  });
});

describe("recommendation model", () => {
  const p = scorePersonality(answerAll((q) => ("INTP".includes(q.key) ? 5 : 1)));
  const r = scoreRiasec(interests(3));

  it("weights personality 20%, interests 40% and academics 40%", () => {
    expect(MODEL_WEIGHTS).toEqual({ personality: 0.2, interest: 0.4, academic: 0.4 });
    const rec = recommend(p, r, { math: 90, sci: 90, bi: 90, bm: 90 }).find((x) => x.pathway.id === "stemA");
    expect(rec?.parts.academic).toBe(90);
    expect(rec?.score).toBe(Math.round((rec?.parts.personality ?? 0) * 0.2 + (rec?.parts.interest ?? 0) * 0.4 + 90 * 0.4));
  });
  it("ignores missing marks instead of counting them as zero", () => {
    const rec = recommend(p, r, { math: 90 }).find((x) => x.pathway.id === "stemA");
    expect(rec?.parts.academic).toBe(90);
    const none = recommend(p, r, {}).find((x) => x.pathway.id === "stemA");
    expect(none?.parts.academic).toBeNull();
    expect(none?.weights.academic).toBe(0);
    expect((none?.weights.personality ?? 0) + (none?.weights.interest ?? 0)).toBeCloseTo(1);
  });
  it("never lets personality disqualify a pathway", () => {
    for (const type of ["ESTJ", "INFP", "ENTP", "ISFJ"]) {
      const pers = scorePersonality(answerAll((q) => (type.includes(q.key) ? 5 : 1)));
      for (const rec of recommend(pers, r, {})) expect(rec.parts.personality).toBeGreaterThanOrEqual(40);
    }
  });
  it("covers all seven pathways and hides Islamic Studies from Moral Education students", () => {
    expect(PATHWAYS.map((x) => x.id)).toEqual(["stemA", "stemB", "stemC", "sastera", "perakaunan", "tvet", "agama"]);
    expect(recommend(p, r, {}, "islam")).toHaveLength(7);
    expect(recommend(p, r, {}, "moral").some((x) => x.pathway.id === "agama")).toBe(false);
  });
  it("gives each demo student a fitting top pathway", () => {
    const top = DEMO_PROFILES.map((d) => {
      const s = demoState(d);
      const pers = scorePersonality(s.mbti ?? {});
      expect(pers.code).toBe(d.type);
      return recommend(pers, scoreRiasec(s.riasec ?? {}), s.marks ?? {}, s.pimType).slice(0, 3).map((x) => `${x.pathway.id}:${x.score}`);
    });
    expect(top[0]?.[0]).toMatch(/^stem/);
    expect(top[1]?.[0]).toMatch(/^perakaunan/);
    expect(top[2]?.[0]).toMatch(/^sastera/);
  });
});
