import { Link, useNavigate } from "@tanstack/react-router";
import { FlaskConical, Languages, Menu, RotateCcw, X } from "lucide-react";
import { useState } from "react";

import { Logo } from "@/components/Brand";
import { Button } from "@/components/ui/button";
import { DEMO_PROFILES } from "@/data/demo";
import { DISCLAIMER, useLang } from "@/lib/i18n";
import { resetSession, setState, useStore } from "@/lib/store";

const NAV = [
  { to: "/", ms: "Utama", en: "Home" },
  { to: "/personaliti", ms: "Kenali Personaliti", en: "Personalities" },
  { to: "/aliran", ms: "Terokai Aliran", en: "Pathways" },
  { to: "/pathy", ms: "Tanya Pathy", en: "Ask Pathy" },
  { to: "/tentang", ms: "Tentang Kami", en: "About" },
] as const;

export function SiteHeader() {
  const { lang, tr } = useLang();
  const s = useStore();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const demo = DEMO_PROFILES.find((d) => d.id === s.demoId);

  const langToggle = (
    <button
      type="button"
      onClick={() => setState({ lang: lang === "ms" ? "en" : "ms" })}
      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-bold text-foreground transition-colors hover:bg-accent"
      aria-label={tr("Tukar bahasa kepada English", "Switch language to Bahasa Melayu")}
    >
      <Languages className="size-4 text-primary" />
      <span className={lang === "ms" ? "text-primary" : "text-muted-foreground"}>BM</span>
      <span className="text-muted-foreground">/</span>
      <span className={lang === "en" ? "text-primary" : "text-muted-foreground"}>EN</span>
    </button>
  );

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      {demo && (
        <div className="bg-night text-primary-foreground">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-1.5 text-xs font-semibold">
            <FlaskConical className="size-3.5" />
            <span>
              {tr("MOD DEMO PAMERAN — profil rekaan:", "EXHIBITION DEMO MODE — fictional profile:")} {demo.profile.nickname}
            </span>
            <button
              type="button"
              className="inline-flex items-center gap-1 underline underline-offset-2"
              onClick={() => {
                resetSession();
                void navigate({ to: "/demo" });
              }}
            >
              <RotateCcw className="size-3" />
              {tr("Keluar demo", "Exit demo")}
            </button>
          </div>
        </div>
      )}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link to="/" aria-label="PathIQ" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label={tr("Navigasi utama", "Main navigation")}>
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              activeProps={{ className: "bg-accent text-primary" }}
            >
              {tr(n.ms, n.en)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {langToggle}
          <Button asChild variant="hero" className="hidden sm:inline-flex">
            <Link to="/mula">{tr("Mula Penilaian", "Start Assessment")}</Link>
          </Button>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card lg:hidden"
            aria-label={tr("Buka menu", "Open menu")}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-4 pb-4 pt-2 lg:hidden" aria-label={tr("Menu mudah alih", "Mobile menu")}>
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-accent"
                activeProps={{ className: "bg-accent text-primary" }}
              >
                {tr(n.ms, n.en)}
              </Link>
            ))}
            <Link to="/demo" onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-semibold text-foreground hover:bg-accent">
              {tr("Mod Demo Pameran", "Exhibition Demo Mode")}
            </Link>
            <Button asChild variant="hero" size="lg" className="mt-2">
              <Link to="/mula" onClick={() => setOpen(false)}>
                {tr("Mulakan Penilaian Percuma", "Start the Free Assessment")}
              </Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  const { tr, tb } = useLang();
  return (
    <footer className="no-print mt-24 border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {tr(
              "Platform penerokaan laluan pendidikan untuk pelajar Tingkatan 3 — menggabungkan personaliti, minat kerjaya dan prestasi akademik.",
              "An education pathway exploration platform for Form 3 students — combining personality, career interests and academic performance.",
            )}
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold text-foreground">{tr("Terokai", "Explore")}</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {NAV.slice(1).map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-primary">
                  {tr(n.ms, n.en)}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/demo" className="hover:text-primary">
                {tr("Mod Demo Pameran", "Exhibition Demo Mode")}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold text-foreground">{tr("Penilaian", "Assessment")}</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/mula" className="hover:text-primary">{tr("Mulakan penilaian", "Start the assessment")}</Link></li>
            <li><Link to="/keputusan" className="hover:text-primary">{tr("Keputusan saya", "My results")}</Link></li>
            <li><Link to="/laporan" className="hover:text-primary">{tr("Laporan saya", "My report")}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs leading-relaxed text-muted-foreground">
          {tb(DISCLAIMER)}{" "}
          {tr(
            "PathIQ ialah prototaip inovasi pendidikan dan tidak bersekutu dengan MBTI® atau 16Personalities.",
            "PathIQ is an educational innovation prototype and is not affiliated with MBTI® or 16Personalities.",
          )}
        </p>
      </div>
    </footer>
  );
}

export function DisclaimerNote({ className }: { className?: string }) {
  const { tb } = useLang();
  return (
    <p className={`rounded-2xl border border-primary/20 bg-accent/60 px-4 py-3 text-sm leading-relaxed text-foreground ${className ?? ""}`}>
      {tb(DISCLAIMER)}
    </p>
  );
}
