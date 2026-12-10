import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, FlaskConical } from "lucide-react";

import { Character } from "@/components/Character";
import { DEMO_PROFILES, demoState } from "@/data/demo";
import { useLang } from "@/lib/i18n";
import { setState } from "@/lib/store";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Mod Demo Pameran – PathIQ" },
      { name: "description", content: "Terokai keputusan PathIQ serta-merta menggunakan tiga profil pelajar rekaan." },
      { property: "og:title", content: "Mod Demo Pameran – PathIQ" },
      { property: "og:description", content: "Terokai keputusan PathIQ serta-merta menggunakan tiga profil pelajar rekaan." },
    ],
  }),
  component: Demo,
});

const TONES = ["bg-analyst-soft", "bg-sentinel-soft", "bg-diplomat-soft"];

function Demo() {
  const { tr, tb } = useLang();
  const navigate = useNavigate();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-night px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-primary-foreground">
          <FlaskConical className="size-4" />
          {tr("Mod Demo Pameran", "Exhibition Demo Mode")}
        </span>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{tr("Pilih seorang pelajar rekaan", "Pick a fictional student")}</h1>
        <p className="mt-3 text-muted-foreground">{tr("Ketiga-tiga profil ini adalah rekaan untuk tujuan demonstrasi. Jawapan mereka dikira menggunakan enjin pemarkahan sebenar PathIQ.", "All three profiles are fictional and for demonstration only. Their answers are scored with PathIQ's real scoring engine.")}</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {DEMO_PROFILES.map((d, i) => (
          <button
            key={d.id}
            type="button"
            onClick={() => { setState(demoState(d)); void navigate({ to: "/keputusan" }); }}
            className="card-soft group relative overflow-hidden p-6 text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-pop"
          >
            <div className={`absolute inset-x-0 top-0 h-56 rounded-b-[40%] ${TONES[i]}`} />
            <Character code={d.character} className="relative mx-auto h-56 transition-transform duration-300 group-hover:scale-105" />
            <span className="relative mt-4 inline-block rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">{tr("Profil rekaan", "Fictional profile")} · {d.profile.nickname}</span>
            <h2 className="relative mt-3 text-xl font-extrabold text-foreground">{tb(d.title)}</h2>
            <p className="relative mt-1.5 text-sm text-muted-foreground">{tb(d.blurb)}</p>
            <span className="relative mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-primary">
              {tr("Lihat keputusan", "View results")}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
