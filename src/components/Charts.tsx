import { ClientOnly } from "@tanstack/react-router";
import { cloneElement } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

import { RIASEC_INFO, RIASEC_ORDER } from "@/data/questions";
import { SUBJECTS } from "@/data/subjects";
import { useLang } from "@/lib/i18n";
import { isValidMark } from "@/lib/scoring";
import type { Marks, RiasecKey } from "@/lib/types";

const Skeleton = ({ h }: { h: number }) => <div className="w-full animate-pulse rounded-2xl bg-muted" style={{ height: h }} />;

export function markTone(m: number): string {
  return m >= 80 ? "var(--diplomat)" : m >= 65 ? "var(--primary)" : m >= 50 ? "var(--explorer-bright)" : "var(--rose)";
}

/** Pass `fixedWidth` where the chart must keep its size when the page is printed. */
function Frame({ height, fixedWidth, label, children }: { height: number; fixedWidth: number | undefined; label: string; children: React.ReactElement<{ width?: number; height?: number }> }) {
  return (
    <ClientOnly fallback={<Skeleton h={height} />}>
      {fixedWidth ? (
        <div className="mx-auto" style={{ height, width: fixedWidth }} role="img" aria-label={label}>
          {cloneElement(children, { width: fixedWidth, height })}
        </div>
      ) : (
        <div style={{ height }} role="img" aria-label={label}>
          <ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer>
        </div>
      )}
    </ClientOnly>
  );
}

export function MarksChart({ marks, height = 280, fixedWidth }: { marks: Marks; height?: number; fixedWidth?: number }) {
  const { tr } = useLang();
  const data = SUBJECTS.filter((s) => isValidMark(marks[s.id])).map((s) => ({ name: s.short, mark: marks[s.id] as number }));
  if (!data.length)
    return (
      <div className="flex items-center justify-center rounded-2xl bg-muted px-4 text-center text-sm font-semibold text-muted-foreground" style={{ height }}>
        {tr("Belum ada markah dimasukkan.", "No marks entered yet.")}
      </div>
    );
  return (
    <Frame height={height} fixedWidth={fixedWidth} label={tr("Carta markah mengikut subjek", "Chart of marks by subject")}>
          <BarChart data={data} margin={{ top: 22, right: 4, left: -24, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 4" />
            <XAxis dataKey="name" interval={0} tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12, fontWeight: 700 }} />
            <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
            <Bar dataKey="mark" radius={[10, 10, 4, 4]} maxBarSize={46} animationDuration={900} isAnimationActive={!fixedWidth}>
              {data.map((d) => (
                <Cell key={d.name} fill={markTone(d.mark)} />
              ))}
              <LabelList dataKey="mark" position="top" style={{ fill: "var(--foreground)", fontSize: 12, fontWeight: 800 }} />
            </Bar>
          </BarChart>
    </Frame>
  );
}

export function RiasecRadar({ scores, height = 300, fixedWidth }: { scores: Record<RiasecKey, number>; height?: number; fixedWidth?: number }) {
  const { tr, tb } = useLang();
  const data = RIASEC_ORDER.map((k) => ({ name: tb(RIASEC_INFO[k].name), value: scores[k] }));
  return (
    <Frame height={height} fixedWidth={fixedWidth} label={tr("Carta radar minat RIASEC", "RIASEC interest radar chart")}>
          <RadarChart data={data} outerRadius={fixedWidth ? "62%" : "72%"}>
            <PolarGrid stroke="var(--border)" />
            <PolarAngleAxis dataKey="name" tick={{ fill: "var(--foreground)", fontSize: 12, fontWeight: 700 }} />
            <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
            <Radar dataKey="value" stroke="var(--primary)" strokeWidth={3} fill="var(--secondary)" fillOpacity={0.45} animationDuration={900} isAnimationActive={!fixedWidth} dot={{ r: 4, fill: "var(--primary)" }} />
          </RadarChart>
    </Frame>
  );
}
