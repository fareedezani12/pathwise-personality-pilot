import type { FamilyId } from "@/lib/types";

/** Literal class names per personality family so Tailwind can see them. */
export const FAMILY_STYLE: Record<
  FamilyId,
  { soft: string; solid: string; text: string; ring: string; chip: string }
> = {
  analyst: { soft: "bg-analyst-soft", solid: "bg-analyst", text: "text-analyst", ring: "ring-analyst/30", chip: "bg-analyst-soft text-analyst" },
  diplomat: { soft: "bg-diplomat-soft", solid: "bg-diplomat", text: "text-diplomat", ring: "ring-diplomat/30", chip: "bg-diplomat-soft text-diplomat" },
  sentinel: { soft: "bg-sentinel-soft", solid: "bg-sentinel", text: "text-sentinel", ring: "ring-sentinel/30", chip: "bg-sentinel-soft text-sentinel" },
  explorer: { soft: "bg-explorer-soft", solid: "bg-explorer", text: "text-explorer", ring: "ring-explorer/30", chip: "bg-explorer-soft text-explorer" },
};
