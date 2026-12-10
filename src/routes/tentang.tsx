import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Heart, Lock, Scale, ShieldCheck, UserRound } from "lucide-react";

import { Character } from "@/components/Character";
import { DisclaimerNote } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { MODEL_WEIGHTS } from "@/data/pathways";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/tentang")({
  head: () => ({
    meta: [
      { title: "Tentang PathIQ – Cara Cadangan Dikira" },
      { name: "description", content: "Ketahui tujuan PathIQ, model pemarkahan telus 20/40/40, privasi pelajar dan had penggunaan platform." },
      { property: "og:title", content: "Tentang PathIQ – Cara Cadangan Dikira" },
      { property: "og:description", content: "Ketahui tujuan PathIQ, model pemarkahan telus 20/40/40, privasi pelajar dan had penggunaan platform." },
    ],
  }),
  component: About,
});

function About() {
  const { tr } = useLang();
  const weights = [
    { icon: Heart, pct: MODEL_WEIGHTS.interest, tone: "bg-diplomat", title: tr("Minat kerjaya", "Career interests"), text: tr("Sejauh mana minat RIASEC kamu sepadan dengan aktiviti utama sesuatu laluan.", "How closely your RIASEC interests match a pathway's main activities.") },
    { icon: BarChart3, pct: MODEL_WEIGHTS.academic, tone: "bg-sentinel", title: tr("Prestasi akademik", "Academic performance"), text: tr("Purata berwajaran markah subjek yang berkaitan. Subjek tanpa markah diabaikan, bukan dikira sifar.", "A weighted average of relevant subject marks. Subjects without marks are ignored, not counted as zero.") },
    { icon: UserRound, pct: MODEL_WEIGHTS.personality, tone: "bg-analyst", title: tr("Kecenderungan personaliti", "Personality preferences"), text: tr("Pelarasan kecil sahaja. Personaliti tidak pernah menyingkirkan pelajar daripada mana-mana laluan.", "A small adjustment only. Personality never rules a student out of any pathway.") },
  ];
  const points = [
    { icon: Lock, title: tr("Tanpa akaun", "No account"), text: tr("Hanya nama panggilan diminta. Jawapan disimpan pada pelayar peranti sendiri dan boleh dipadam dengan butang set semula.", "Only a nickname is asked for. Answers stay in the device's own browser and can be erased with the reset button.") },
    { icon: ShieldCheck, title: tr("Bukan ujian rasmi", "Not an official test"), text: tr("Soal selidik personaliti dicipta oleh PathIQ untuk penerokaan. Ia bukan MBTI® atau 16Personalities dan tidak disahkan secara klinikal.", "The personality questionnaire was created by PathIQ for exploration. It is not MBTI® or 16Personalities and is not clinically validated.") },
    { icon: Scale, title: tr("Telus dan boleh diubah", "Transparent and adjustable"), text: tr("Setiap skor menunjukkan pecahannya. Peraturan pemarkahan setiap laluan disimpan dalam satu fail konfigurasi.", "Every score shows its breakdown. Each pathway's scoring rules live in one configuration file.") },
  ];
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-primary">{tr("Tentang kami", "About us")}</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">{tr("Membantu pelajar memilih dengan lebih yakin", "Helping students choose with more confidence")}</h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">{tr("Pada penghujung Tingkatan 3, pelajar perlu memilih pakej mata pelajaran yang membentuk dua tahun seterusnya. PathIQ ialah prototaip inovasi pendidikan yang menggabungkan tiga sumber maklumat — personaliti, minat dan markah — supaya perbualan dengan guru kaunseling dan ibu bapa bermula dengan gambaran yang lebih jelas.", "At the end of Form 3, students choose a subject package that shapes the next two years. PathIQ is an educational innovation prototype that brings together three sources of information — personality, interests and marks — so conversations with counsellors and parents start from a clearer picture.")}</p>
        </div>
        <div className="relative flex justify-center">
          <div className="absolute inset-x-6 bottom-0 top-10 rounded-[3rem] bg-dawn" />
          <Character code="ISFJ" className="relative h-64" />
          <Character code="ENTP" className="relative -ml-10 h-72" float />
          <Character code="ESTP" className="relative -ml-10 h-64" />
        </div>
      </div>

      <section className="mt-16">
        <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">{tr("Cara skor kesesuaian dikira", "How suitability scores are calculated")}</h2>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{tr("Model prototaip yang telus. Skor ialah petunjuk untuk penerokaan, bukan ramalan kejayaan akademik.", "A transparent prototype model. Scores are indicators for exploration, not predictions of academic success.")}</p>
        <div className="mt-6 flex h-6 overflow-hidden rounded-full" role="img" aria-label={tr("Minat 40%, akademik 40%, personaliti 20%", "Interests 40%, academics 40%, personality 20%")}>
          {weights.map((w) => <span key={w.title} className={w.tone} style={{ width: `${w.pct * 100}%` }} />)}
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {weights.map((w) => (
            <article key={w.title} className="card-soft p-6">
              <span className={`inline-flex size-11 items-center justify-center rounded-2xl text-primary-foreground ${w.tone}`}><w.icon className="size-5" /></span>
              <p className="mt-3 text-4xl font-extrabold text-foreground">{Math.round(w.pct * 100)}%</p>
              <h3 className="text-lg font-extrabold text-foreground">{w.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-5 md:grid-cols-3">
        {points.map((p) => (
          <article key={p.title} className="rounded-3xl bg-accent/50 p-6">
            <p.icon className="size-6 text-primary" />
            <h2 className="mt-3 text-lg font-extrabold text-foreground">{p.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
          </article>
        ))}
      </section>

      <DisclaimerNote className="mt-10" />
      <div className="mt-10 text-center">
        <Button asChild variant="hero" size="xl"><Link to="/mula">{tr("Mulakan Penilaian Percuma", "Start the Free Assessment")}<ArrowRight /></Link></Button>
      </div>
    </div>
  );
}
