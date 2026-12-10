import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo } from "react";

import { generateAnalysis } from "@/lib/ai.functions";
import { buildRuleAnalysis, type AnalysisContext } from "@/lib/analysis";
import { buildFacts } from "@/lib/facts";
import { setState, useResults, useStore } from "@/lib/store";

export function useProfileContext(): { ctx: AnalysisContext; complete: boolean; ready: boolean } {
  const s = useStore();
  const { personality, riasec, recs, complete } = useResults();
  const ctx = useMemo<AnalysisContext>(
    () => ({ nickname: s.profile?.nickname ?? "", aspiration: s.profile?.aspiration ?? "", personality, riasec, marks: s.marks, recs }),
    [s.profile, s.marks, personality, riasec, recs],
  );
  return { ctx, complete, ready: s.ready };
}

const inflight = new Set<string>();

/** Fetches the AI explanation once per unique result set; falls back to the rule-based engine. */
export function useAnalysis(ctx: AnalysisContext, enabled: boolean) {
  const s = useStore();
  const run = useServerFn(generateAnalysis);
  const sig = useMemo(
    () => JSON.stringify([s.lang, ctx.nickname, ctx.aspiration, ctx.personality.code, ctx.riasec.scores, ctx.marks, ctx.recs.slice(0, 3).map((r) => [r.pathway.id, r.score])]),
    [s.lang, ctx],
  );
  const current = s.analysis?.sig === sig ? s.analysis : null;

  useEffect(() => {
    if (!enabled || !s.ready || current || inflight.has(sig)) return;
    inflight.add(sig);
    const lang = s.lang;
    run({ data: buildFacts(ctx, lang) })
      .then((r) => {
        if (!r.ok) throw new Error("ai unavailable");
        setState({ analysis: { sig, source: "ai", data: r.data } });
      })
      .catch(() => setState({ analysis: { sig, source: "rule", data: buildRuleAnalysis(ctx, lang) } }))
      .finally(() => inflight.delete(sig));
  }, [enabled, s.ready, s.lang, current, sig, ctx, run]);

  return { analysis: current, loading: enabled && !current };
}
