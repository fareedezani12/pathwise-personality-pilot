import { useCallback } from "react";

import { useStore } from "@/lib/store";
import type { B, Lang } from "@/lib/types";

export const pick = (b: B, lang: Lang): string => (lang === "en" ? b[1] : b[0]);

/** `tr("Teks Melayu", "English text")` returns the string for the active language. */
export function useLang() {
  const { lang } = useStore();
  const tr = useCallback((ms: string, en: string) => (lang === "en" ? en : ms), [lang]);
  const tb = useCallback((b: B) => pick(b, lang), [lang]);
  return { lang, tr, tb };
}

export const DISCLAIMER: B = [
  "Cadangan PathIQ bertujuan membantu penerokaan laluan pendidikan dan bukan keputusan penempatan rasmi. Pelajar digalakkan berbincang dengan guru kaunseling, ibu bapa dan pihak sekolah.",
  "PathIQ's suggestions are meant to support the exploration of education pathways and are not an official placement decision. Students are encouraged to talk with their school counsellor, parents and school.",
];
