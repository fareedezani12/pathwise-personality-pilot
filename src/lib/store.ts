import { useMemo, useSyncExternalStore } from "react";

import { recommend, scorePersonality, scoreRiasec } from "@/lib/scoring";
import type { Analysis, Lang, Marks } from "@/lib/types";

export interface Profile {
  nickname: string;
  school: string;
  level: string;
  aspiration: string;
}
export interface ChatMsg {
  role: "user" | "assistant";
  content: string;
  source?: "ai" | "rule";
}
export interface State {
  ready: boolean;
  lang: Lang;
  profile: Profile | null;
  mbti: Record<string, number>;
  riasec: Record<string, number>;
  marks: Marks;
  pimType: "islam" | "moral";
  academicDone: boolean;
  demoId: string | null;
  chat: ChatMsg[];
  analysis: { sig: string; source: "ai" | "rule"; data: Analysis } | null;
}

const KEY = "pathiq:v1";
const INITIAL: State = {
  ready: false,
  lang: "ms",
  profile: null,
  mbti: {},
  riasec: {},
  marks: {},
  pimType: "islam",
  academicDone: false,
  demoId: null,
  chat: [],
  analysis: null,
};

let state: State = INITIAL;
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

export function setState(patch: Partial<State> | ((s: State) => Partial<State>)) {
  state = { ...state, ...(typeof patch === "function" ? patch(state) : patch) };
  if (state.ready && typeof window !== "undefined") {
    try {
      const { ready: _ready, ...persisted } = state;
      window.localStorage.setItem(KEY, JSON.stringify(persisted));
    } catch {
      // Storage may be unavailable (private mode); the session still works in memory.
    }
  }
  emit();
}

/** Loads the anonymous session from this browser. Call once after hydration. */
export function hydrateStore() {
  if (state.ready) return;
  let saved: Partial<State> = {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) saved = JSON.parse(raw) as Partial<State>;
  } catch {
    saved = {};
  }
  state = { ...INITIAL, ...saved, ready: true };
  emit();
}

/** Clears every answer and result but keeps the chosen language. */
export function resetSession() {
  setState({ ...INITIAL, ready: true, lang: state.lang });
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useStore(): State {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => INITIAL,
  );
}

export function useResults() {
  const s = useStore();
  return useMemo(() => {
    const personality = scorePersonality(s.mbti);
    const riasec = scoreRiasec(s.riasec);
    const complete = personality.complete && riasec.complete && s.academicDone;
    const recs = recommend(personality, riasec, s.marks, s.pimType);
    return { personality, riasec, recs, complete };
  }, [s.mbti, s.riasec, s.marks, s.pimType, s.academicDone]);
}
