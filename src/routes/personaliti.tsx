import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { FAMILY_STYLE } from "@/components/family";
import { PersonalityCard, PersonalityDialog } from "@/components/PersonalityDetail";
import { Button } from "@/components/ui/button";
import { FAMILIES, PERSONALITIES, type Personality } from "@/data/personalities";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/personaliti")({
  head: () => ({
    meta: [
      { title: "Kenali 16 Personaliti – PathIQ" },
      { name: "description", content: "Galeri interaktif 16 watak personaliti PathIQ dalam empat keluarga: Penganalisis, Diplomat, Pengawal dan Peneroka." },
      { property: "og:title", content: "Kenali 16 Personaliti – PathIQ" },
      { property: "og:description", content: "Galeri interaktif 16 watak personaliti PathIQ dalam empat keluarga: Penganalisis, Diplomat, Pengawal dan Peneroka." },
    ],
  }),
  component: Explorer,
});

function Explorer() {
  const { tr, tb } = useLang();
  const [family, setFamily] = useState("all");
  const [selected, setSelected] = useState<Personality | null>(null);
  const families = FAMILIES.filter((f) => family === "all" || f.id === family);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-extrabold uppercase tracking-widest text-primary">{tr("Penjelajah personaliti", "Personality explorer")}</span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">{tr("Kenali 16 Personaliti", "Meet the 16 Personalities")}</h1>
        <p className="mt-3 text-muted-foreground">{tr("Setiap watak mempunyai kekuatan tersendiri. Tiada yang lebih baik daripada yang lain, dan tiada kerjaya yang tertutup kepada mana-mana personaliti.", "Each character has its own strengths. None is better than another, and no career is closed to any personality.")}</p>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label={tr("Tapis mengikut keluarga", "Filter by family")}>
        <button type="button" role="tab" aria-selected={family === "all"} onClick={() => setFamily("all")} className={cn("rounded-full px-5 py-2.5 text-sm font-bold transition-colors", family === "all" ? "bg-ink text-primary-foreground" : "bg-card text-muted-foreground shadow-soft hover:bg-accent")}>
          {tr("Semua (16)", "All (16)")}
        </button>
        {FAMILIES.map((f) => (
          <button key={f.id} type="button" role="tab" aria-selected={family === f.id} onClick={() => setFamily(f.id)} className={cn("rounded-full px-5 py-2.5 text-sm font-bold transition-colors", family === f.id ? cn(FAMILY_STYLE[f.id].solid, "text-primary-foreground") : cn(FAMILY_STYLE[f.id].chip, "hover:opacity-80"))}>
            {tb(f.name)}
          </button>
        ))}
      </div>
      <div className="mt-10 space-y-12">
        {families.map((f) => (
          <section key={f.id} aria-labelledby={`fam-${f.id}`}>
            <div className="flex items-center gap-3">
              <span className={cn("h-8 w-2 rounded-full", FAMILY_STYLE[f.id].solid)} />
              <div>
                <h2 id={`fam-${f.id}`} className={cn("text-xl font-extrabold", FAMILY_STYLE[f.id].text)}>{tb(f.name)}</h2>
                <p className="text-sm text-muted-foreground">{tb(f.desc)}</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {PERSONALITIES.filter((p) => p.family === f.id).map((p) => (
                <PersonalityCard key={p.code} p={p} onClick={() => setSelected(p)} />
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="mt-14 rounded-[2rem] bg-dawn p-8 text-center shadow-soft">
        <h2 className="text-2xl font-extrabold text-foreground">{tr("Watak manakah paling hampir dengan kamu?", "Which character is closest to you?")}</h2>
        <Button asChild variant="hero" size="xl" className="mt-5"><Link to="/mula">{tr("Mulakan Penilaian Percuma", "Start the Free Assessment")}<ArrowRight /></Link></Button>
      </div>
      <PersonalityDialog p={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
