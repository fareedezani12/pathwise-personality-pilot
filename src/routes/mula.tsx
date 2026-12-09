import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Lock, RotateCcw, ShieldCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Character } from "@/components/Character";
import { AssessmentSteps } from "@/components/QuestionFlow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MBTI_QUESTIONS, RIASEC_QUESTIONS } from "@/data/questions";
import { useLang } from "@/lib/i18n";
import { resetSession, setState, useStore } from "@/lib/store";

export const Route = createFileRoute("/mula")({
  head: () => ({
    meta: [
      { title: "Mulakan Penilaian – PathIQ" },
      { name: "description", content: "Mulakan penilaian PathIQ tanpa akaun. Hanya nama panggilan diperlukan." },
      { property: "og:title", content: "Mulakan Penilaian – PathIQ" },
      { property: "og:description", content: "Mulakan penilaian PathIQ tanpa akaun. Hanya nama panggilan diperlukan." },
    ],
  }),
  component: Onboarding,
});

const LEVELS = ["Tingkatan 3", "Tingkatan 2", "Tingkatan 1", "Tingkatan 4"];

function Onboarding() {
  const { tr } = useLang();
  const s = useStore();
  const navigate = useNavigate();
  const [nickname, setNickname] = useState("");
  const [school, setSchool] = useState("");
  const [level, setLevel] = useState(LEVELS[0] as string);
  const [aspiration, setAspiration] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!s.ready || s.demoId || !s.profile) return;
    setNickname(s.profile.nickname);
    setSchool(s.profile.school);
    setLevel(s.profile.level);
    setAspiration(s.profile.aspiration);
  }, [s.ready, s.demoId, s.profile]);

  const mbtiCount = Object.keys(s.mbti).length;
  const riasecCount = Object.keys(s.riasec).length;
  const inProgress = !s.demoId && mbtiCount + riasecCount > 0;
  const resumeTo = mbtiCount < MBTI_QUESTIONS.length ? "/ujian/personaliti" : riasecCount < RIASEC_QUESTIONS.length ? "/ujian/minat" : s.academicDone ? "/keputusan" : "/ujian/akademik";

  const start = (name: string) => {
    if (s.demoId) resetSession();
    setState({ profile: { nickname: name, school: school.trim(), level, aspiration: aspiration.trim() } });
    void navigate({ to: "/ujian/personaliti" });
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const name = nickname.trim();
    if (name.length < 2) {
      setError(tr("Sila masukkan nama panggilan (sekurang-kurangnya 2 huruf).", "Please enter a nickname (at least 2 characters)."));
      return;
    }
    start(name);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <AssessmentSteps current={1} />
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative hidden lg:block">
          <div className="absolute inset-8 rounded-[3rem] bg-dawn" />
          <Character code="ENFJ" className="relative mx-auto h-[26rem]" float />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{tr("Hai! Jom berkenalan dulu", "Hi! Let's get to know you")}</h1>
          <p className="mt-2 text-muted-foreground">{tr("Hanya maklumat asas diperlukan. Tiada akaun, e-mel atau kata laluan.", "Only the basics are needed. No account, email or password.")}</p>

          {inProgress && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-primary/20 bg-accent/60 p-4">
              <p className="text-sm font-semibold text-foreground">
                {tr(`Penilaian terdahulu ditemui (${mbtiCount + riasecCount}/42 soalan dijawab).`, `A previous assessment was found (${mbtiCount + riasecCount}/42 questions answered).`)}
              </p>
              <div className="flex gap-2">
                <Button asChild size="sm" variant="hero">
                  <Link to={resumeTo}>{tr("Sambung", "Resume")}</Link>
                </Button>
                <Button size="sm" variant="outline" onClick={() => resetSession()}>
                  <RotateCcw />
                  {tr("Mula semula", "Start over")}
                </Button>
              </div>
            </div>
          )}

          <form onSubmit={submit} className="card-soft mt-6 space-y-5 p-6 sm:p-8" noValidate>
            <div>
              <Label htmlFor="nickname" className="font-bold">{tr("Nama panggilan", "Nickname")} *</Label>
              <Input id="nickname" value={nickname} maxLength={20} autoComplete="off" onChange={(e) => { setNickname(e.target.value); setError(""); }} placeholder={tr("cth. Aina", "e.g. Aina")} aria-invalid={error ? true : undefined} aria-describedby="nickname-help" className="mt-2 h-12 rounded-2xl" />
              <p id="nickname-help" className={error ? "mt-1.5 text-sm font-semibold text-destructive" : "mt-1.5 text-xs text-muted-foreground"} role={error ? "alert" : undefined}>
                {error || tr("Tidak perlu nama penuh.", "No need for your full name.")}
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="level" className="font-bold">{tr("Tahap semasa", "Current level")}</Label>
                <select id="level" value={level} onChange={(e) => setLevel(e.target.value)} className="mt-2 h-12 w-full rounded-2xl border border-input bg-card px-3 text-sm font-medium text-foreground">
                  {LEVELS.map((l) => (
                    <option key={l} value={l}>{tr(l, l.replace("Tingkatan", "Form"))}</option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="school" className="font-bold">{tr("Nama sekolah (pilihan)", "School name (optional)")}</Label>
                <Input id="school" value={school} maxLength={60} autoComplete="off" onChange={(e) => setSchool(e.target.value)} placeholder="SMK …" className="mt-2 h-12 rounded-2xl" />
              </div>
            </div>
            <div>
              <Label htmlFor="aspiration" className="font-bold">{tr("Cita-cita, jika sudah ada (pilihan)", "Career aspiration, if you have one (optional)")}</Label>
              <Input id="aspiration" value={aspiration} maxLength={60} autoComplete="off" onChange={(e) => setAspiration(e.target.value)} placeholder={tr("cth. Jurutera, guru, pereka grafik", "e.g. Engineer, teacher, graphic designer")} className="mt-2 h-12 rounded-2xl" />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button type="submit" variant="hero" size="xl" className="flex-1">
                {tr("Mulakan Penilaian", "Start the Assessment")}
                <ArrowRight />
              </Button>
              <Button type="button" variant="outline" size="xl" onClick={() => start(tr("Tetamu", "Guest"))}>
                {tr("Teruskan sebagai tetamu", "Continue as guest")}
              </Button>
            </div>
            <ul className="space-y-1.5 border-t border-border pt-4 text-xs text-muted-foreground">
              <li className="flex gap-2"><Lock className="size-3.5 shrink-0 text-primary" />{tr("Jawapan disimpan pada pelayar peranti ini sahaja.", "Answers are stored only in this device's browser.")}</li>
              <li className="flex gap-2"><ShieldCheck className="size-3.5 shrink-0 text-primary" />{tr("Kami tidak meminta nombor kad pengenalan, alamat atau nombor telefon.", "We never ask for an IC number, address or phone number.")}</li>
            </ul>
          </form>
        </div>
      </div>
    </div>
  );
}
