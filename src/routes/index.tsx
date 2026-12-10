import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Compass, FlaskConical, Heart, MessageCircle, Route as RouteIcon, Sparkles, Target, UserRound } from "lucide-react";
import { useState } from "react";

import { PathyMascot } from "@/components/Brand";
import { Character } from "@/components/Character";
import { FAMILY_STYLE } from "@/components/family";
import { PersonalityCard, PersonalityDialog } from "@/components/PersonalityDetail";
import { Button } from "@/components/ui/button";
import { FAMILIES, PERSONALITIES, type Personality } from "@/data/personalities";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PathIQ – Kenali Dirimu. Temui Laluan Masa Depanmu." },
      { name: "description", content: "Penilaian percuma untuk pelajar Tingkatan 3: kenali personaliti, minat kerjaya dan dapatkan cadangan pakej mata pelajaran Tingkatan 4." },
      { property: "og:title", content: "PathIQ – Kenali Dirimu. Temui Laluan Masa Depanmu." },
      { property: "og:description", content: "Penilaian percuma untuk pelajar Tingkatan 3: kenali personaliti, minat kerjaya dan dapatkan cadangan pakej mata pelajaran Tingkatan 4." },
    ],
  }),
  component: Index,
});

function HeroStage() {
  const { tr } = useLang();
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-xl">
      <div className="absolute inset-[6%] rounded-[42%_58%_55%_45%/50%_45%_55%_50%] bg-dawn shadow-pop" />
      <div className="dotted-bg absolute inset-[10%] rounded-full opacity-60" />
      <div className="absolute left-[8%] top-[6%] size-16 animate-spin-slow rounded-3xl border-4 border-dashed border-secondary/50" />
      <Character code="INFJ" className="absolute bottom-[14%] left-[2%] h-[52%] [--tilt:-4deg] animate-float-slow" />
      <Character code="ESTJ" className="absolute bottom-[14%] right-[1%] h-[52%] [--tilt:4deg] animate-float-slow [animation-delay:-3s]" />
      <Character code="INTP" className="absolute bottom-[9%] left-[15%] h-[64%] animate-float [animation-delay:-2s]" />
      <Character code="ISFP" className="absolute bottom-[9%] right-[13%] h-[64%] animate-float [animation-delay:-4s]" />
      <Character code="ENFP" alt={tr("Watak personaliti PathIQ", "PathIQ personality characters")} className="absolute bottom-[3%] left-1/2 h-[80%] -translate-x-1/2 drop-shadow-xl" />
      <div className="absolute left-0 top-[18%] animate-float rounded-2xl bg-card px-3 py-2 text-xs font-extrabold text-diplomat shadow-pop [animation-delay:-1s]">
        <Heart className="mr-1 inline size-3.5" />
        {tr("Minat: Artistik", "Interest: Artistic")}
      </div>
      <div className="absolute right-0 top-[10%] animate-float rounded-2xl bg-card px-3 py-2 text-xs font-extrabold text-primary shadow-pop [animation-delay:-3.5s]">
        <Target className="mr-1 inline size-3.5" />
        STEM B · 86%
      </div>
      <div className="absolute -bottom-1 right-[6%] animate-float-slow rounded-2xl bg-ink px-3 py-2 text-xs font-extrabold text-primary-foreground shadow-pop">
        <Sparkles className="mr-1 inline size-3.5 text-explorer-bright" />
        ENFP · {tr("Juru Kempen", "Campaigner")}
      </div>
    </div>
  );
}

function Index() {
  const { tr, tb } = useLang();
  const [family, setFamily] = useState<string>("all");
  const [selected, setSelected] = useState<Personality | null>(null);
  const shown = PERSONALITIES.filter((p) => family === "all" || p.family === family);

  const features = [
    { icon: UserRound, code: "INFJ", tone: "bg-analyst-soft", title: tr("Personaliti", "Personality"), text: tr("24 soalan ringkas untuk meneroka cara kamu berfikir, belajar dan membuat keputusan.", "24 short questions to explore how you think, learn and make decisions.") },
    { icon: Heart, code: "ISFP", tone: "bg-diplomat-soft", title: tr("Minat Kerjaya", "Career Interests"), text: tr("18 aktiviti berasaskan kerangka RIASEC untuk mengenal pasti bidang yang kamu gemari.", "18 activities based on the RIASEC framework to find the fields you enjoy.") },
    { icon: BarChart3, code: "ISTJ", tone: "bg-sentinel-soft", title: tr("Prestasi Akademik", "Academic Performance"), text: tr("Masukkan markah terkini. Subjek yang tiada markah boleh dilangkau, bukan dikira sifar.", "Enter your latest marks. Subjects without marks can be skipped and are never counted as zero.") },
  ];
  const steps = [
    { icon: UserRound, title: tr("Kenali diri", "Know yourself"), text: tr("Jawab penilaian personaliti dengan jujur — tiada jawapan betul atau salah.", "Answer the personality assessment honestly — there are no right or wrong answers.") },
    { icon: Heart, title: tr("Kongsi minat", "Share your interests"), text: tr("Nilai aktiviti sekolah dan harian yang kamu suka lakukan.", "Rate the school and everyday activities you like doing.") },
    { icon: BarChart3, title: tr("Masukkan markah", "Enter your marks"), text: tr("Tambah markah peperiksaan terkini untuk gambaran yang lebih tepat.", "Add your latest exam marks for a clearer picture.") },
    { icon: RouteIcon, title: tr("Temui laluan", "Find your pathway"), text: tr("Terima tiga cadangan laluan Tingkatan 4 bersama penerangan dan pelan tindakan.", "Get three suggested Form 4 pathways with explanations and a roadmap.") },
  ];

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-32 top-10 size-96 rounded-full bg-secondary/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full bg-diplomat/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-16">
          <div className="animate-rise text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-4 py-1.5 text-xs font-bold text-primary shadow-soft">
              <Compass className="size-4" />
              {tr("Untuk pelajar Tingkatan 3 di Malaysia", "For Form 3 students in Malaysia")}
            </span>
            <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {tr("Kenali Dirimu.", "Know Yourself.")}
              <br />
              <span className="text-gradient">{tr("Temui Laluan Masa Depanmu.", "Find Your Future Pathway.")}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              {tr(
                "PathIQ menggabungkan personaliti, minat kerjaya dan markah kamu untuk membantu meneroka pakej mata pelajaran Tingkatan 4 dan kerjaya yang sesuai — dalam masa kira-kira 10 minit.",
                "PathIQ combines your personality, career interests and marks to help you explore suitable Form 4 subject packages and careers — in about 10 minutes.",
              )}
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Button asChild variant="hero" size="xl">
                <Link to="/mula">
                  {tr("Mulakan Penilaian Percuma", "Start the Free Assessment")}
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <a href="#galeri">{tr("Terokai 16 Personaliti", "Explore the 16 Personalities")}</a>
              </Button>
            </div>
            <Link to="/demo" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary underline-offset-4 hover:underline">
              <FlaskConical className="size-4" />
              {tr("Pelawat pameran? Cuba Mod Demo", "Exhibition visitor? Try Demo Mode")}
            </Link>
          </div>
          <HeroStage />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="grid gap-5 md:grid-cols-3">
          {features.map((f) => (
            <article key={f.title} className="card-soft group relative overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-pop">
              <div className={cn("absolute -right-8 -top-8 size-40 rounded-full transition-transform duration-500 group-hover:scale-125", f.tone)} />
              <Character code={f.code} className="absolute -right-1 top-2 h-36 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105" />
              <span className="relative inline-flex size-12 items-center justify-center rounded-2xl bg-hero text-primary-foreground shadow-soft">
                <f.icon className="size-6" />
              </span>
              <h2 className="relative mt-14 text-xl font-extrabold text-foreground">{f.title}</h2>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-4">
        <div className="text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-primary">{tr("Cara ia berfungsi", "How it works")}</span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{tr("Empat langkah ke laluan kamu", "Four steps to your pathway")}</h2>
        </div>
        <ol className="relative mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-9 hidden border-t-4 border-dotted border-secondary/50 lg:block" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <span className="relative mx-auto flex size-[72px] items-center justify-center rounded-3xl bg-card text-primary shadow-pop ring-4 ring-background transition-transform hover:-rotate-6 hover:scale-105">
                <s.icon className="size-8" />
                <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-hero text-xs font-extrabold text-primary-foreground">{i + 1}</span>
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-foreground">{s.title}</h3>
              <p className="mx-auto mt-1.5 max-w-60 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="galeri" className="mx-auto mt-24 max-w-6xl scroll-mt-24 px-4">
        <div className="text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-primary">{tr("Galeri watak", "Character gallery")}</span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{tr("16 personaliti, 16 watak unik", "16 personalities, 16 unique characters")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">{tr("Klik mana-mana watak untuk mengenali ciri, kekuatan dan cara belajarnya.", "Click any character to see its traits, strengths and learning style.")}</p>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label={tr("Tapis mengikut keluarga", "Filter by family")}>
          <button type="button" role="tab" aria-selected={family === "all"} onClick={() => setFamily("all")} className={cn("rounded-full px-4 py-2 text-sm font-bold transition-colors", family === "all" ? "bg-ink text-primary-foreground" : "bg-card text-muted-foreground hover:bg-accent")}>
            {tr("Semua", "All")}
          </button>
          {FAMILIES.map((f) => (
            <button key={f.id} type="button" role="tab" aria-selected={family === f.id} onClick={() => setFamily(f.id)} className={cn("rounded-full px-4 py-2 text-sm font-bold transition-colors", family === f.id ? cn(FAMILY_STYLE[f.id].solid, "text-primary-foreground") : cn(FAMILY_STYLE[f.id].chip, "hover:opacity-80"))}>
              {tb(f.name)}
            </button>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {shown.map((p) => (
            <PersonalityCard key={p.code} p={p} compact onClick={() => setSelected(p)} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="soft" size="lg">
            <Link to="/personaliti">
              {tr("Buka Penjelajah Personaliti", "Open the Personality Explorer")}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-4">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-[2rem] bg-night p-8 text-primary-foreground shadow-pop">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
              <FlaskConical className="size-3.5" />
              {tr("Mod Demo Pameran", "Exhibition Demo Mode")}
            </span>
            <h2 className="mt-4 max-w-xs text-2xl font-extrabold leading-tight sm:text-3xl">{tr("Lihat keputusan dalam 5 saat", "See results in 5 seconds")}</h2>
            <p className="mt-2 max-w-xs text-sm leading-relaxed opacity-85">{tr("Pilih satu daripada tiga profil pelajar rekaan dan terokai papan pemuka penuh.", "Pick one of three fictional student profiles and explore the full dashboard.")}</p>
            <Button asChild variant="glass" size="lg" className="mt-6">
              <Link to="/demo">
                {tr("Buka Mod Demo", "Open Demo Mode")}
                <ArrowRight />
              </Link>
            </Button>
            <Character code="ENTJ" className="absolute -bottom-3 right-24 hidden h-48 sm:block" />
            <Character code="ESFP" className="absolute -bottom-3 right-2 h-52" float />
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-dawn p-8 shadow-soft">
            <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-primary">
              <MessageCircle className="size-3.5" />
              {tr("Kaunselor kerjaya AI", "AI career counsellor")}
            </span>
            <h2 className="mt-4 max-w-xs text-2xl font-extrabold leading-tight text-foreground sm:text-3xl">{tr("Ada soalan? Tanya Pathy", "Got a question? Ask Pathy")}</h2>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{tr("Pembantu bimbingan digital yang menjawab soalan tentang aliran, subjek dan kerjaya.", "A digital guidance assistant that answers questions about pathways, subjects and careers.")}</p>
            <Button asChild variant="hero" size="lg" className="mt-6">
              <Link to="/pathy">
                {tr("Berbual dengan Pathy", "Chat with Pathy")}
                <ArrowRight />
              </Link>
            </Button>
            <PathyMascot className="absolute -bottom-2 right-4 h-44 animate-float" />
          </div>
        </div>
      </section>

      <PersonalityDialog p={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
