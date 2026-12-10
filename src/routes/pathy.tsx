import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Info, Send, Trash2 } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { PathyMascot } from "@/components/Brand";
import { Button } from "@/components/ui/button";
import { askPathy } from "@/lib/ai.functions";
import { ruleReply } from "@/lib/analysis";
import { buildFacts, pathwayReference } from "@/lib/facts";
import { useLang } from "@/lib/i18n";
import { setState, useStore, type ChatMsg } from "@/lib/store";
import { useProfileContext } from "@/lib/useAnalysis";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pathy")({
  head: () => ({
    meta: [
      { title: "Tanya Pathy – Pembantu Bimbingan PathIQ" },
      { name: "description", content: "Berbual dengan Pathy, pembantu bimbingan digital PathIQ, tentang aliran Tingkatan 4, subjek dan kerjaya." },
      { property: "og:title", content: "Tanya Pathy – Pembantu Bimbingan PathIQ" },
      { property: "og:description", content: "Berbual dengan Pathy, pembantu bimbingan digital PathIQ, tentang aliran Tingkatan 4, subjek dan kerjaya." },
    ],
  }),
  component: Pathy,
});

const SUGGESTED: [string, string][] = [
  ["Aliran apa yang sesuai dengan saya?", "Which pathway suits me?"],
  ["Apakah perbezaan STEM A dan STEM B?", "What is the difference between STEM A and STEM B?"],
  ["Bagaimana jika saya lemah dalam Matematik?", "What if I am weak in Mathematics?"],
  ["Apakah kerjaya yang boleh saya terokai?", "Which careers can I explore?"],
  ["Bagaimana saya boleh menjadi seorang jurutera?", "How can I become an engineer?"],
];

function Pathy() {
  const { tr, lang } = useLang();
  const s = useStore();
  const { ctx, complete } = useProfileContext();
  const ask = useServerFn(askPathy);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [s.chat.length, busy]);

  const send = async (text: string) => {
    const q = text.trim().slice(0, 500);
    if (!q || busy) return;
    const history: ChatMsg[] = [...s.chat, { role: "user", content: q }];
    setState({ chat: history });
    setInput("");
    setBusy(true);
    let reply: ChatMsg;
    try {
      const r = await ask({
        data: {
          lang,
          facts: complete ? buildFacts(ctx, lang) : null,
          pathways: pathwayReference(),
          messages: history.slice(-10).map((m) => ({ role: m.role, content: m.content.slice(0, 1200) })),
        },
      });
      reply = r.ok ? { role: "assistant", content: r.text, source: "ai" } : { role: "assistant", content: ruleReply(q, complete ? ctx : null, lang), source: "rule" };
    } catch {
      reply = { role: "assistant", content: ruleReply(q, complete ? ctx : null, lang), source: "rule" };
    }
    setState((st) => ({ chat: [...st.chat, reply] }));
    setBusy(false);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 lg:grid-cols-[20rem_1fr]">
      <aside className="space-y-4">
        <div className="relative overflow-hidden rounded-[2rem] bg-dawn p-6 text-center shadow-soft">
          <PathyMascot className="mx-auto h-40 animate-float" />
          <h1 className="mt-2 text-2xl font-extrabold text-foreground">Pathy</h1>
          <p className="text-sm font-semibold text-muted-foreground">{tr("Pembantu bimbingan digital PathIQ", "PathIQ's digital guidance assistant")}</p>
          <span className={cn("mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold", complete ? "bg-diplomat-soft text-diplomat" : "bg-card text-muted-foreground")}>
            {complete ? tr(`Menggunakan profil ${ctx.personality.code} kamu`, `Using your ${ctx.personality.code} profile`) : tr("Tiada profil — jawapan umum", "No profile — general answers")}
          </span>
        </div>
        <p className="flex gap-2 rounded-2xl border border-primary/20 bg-accent/60 px-4 py-3 text-xs leading-relaxed text-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" />
          {tr("Pathy ialah pembantu bimbingan digital, bukan pengganti guru kaunseling bertauliah. Jangan kongsi maklumat peribadi seperti nombor kad pengenalan atau alamat.", "Pathy is a digital guidance assistant, not a replacement for a qualified school counsellor. Do not share personal details such as an IC number or address.")}
        </p>
      </aside>

      <section className="card-soft flex h-[calc(100vh-11rem)] min-h-[32rem] flex-col overflow-hidden" aria-label={tr("Perbualan dengan Pathy", "Chat with Pathy")}>
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <span className="flex items-center gap-2 text-sm font-extrabold text-foreground"><span className="size-2.5 rounded-full bg-diplomat" />{tr("Pathy sedia membantu", "Pathy is ready to help")}</span>
          <Button variant="ghost" size="sm" disabled={!s.chat.length || busy} onClick={() => setState({ chat: [] })}><Trash2 />{tr("Kosongkan", "Clear")}</Button>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6" aria-live="polite">
          <div className="flex gap-3">
            <PathyMascot className="size-10 shrink-0" />
            <p className="max-w-[85%] rounded-3xl rounded-tl-md bg-accent px-4 py-3 text-sm leading-relaxed text-foreground">
              {tr(`Hai${ctx.nickname ? ` ${ctx.nickname}` : ""}! Saya Pathy. Tanya saya tentang aliran Tingkatan 4, subjek atau kerjaya.`, `Hi${ctx.nickname ? ` ${ctx.nickname}` : ""}! I'm Pathy. Ask me about Form 4 pathways, subjects or careers.`)}
            </p>
          </div>
          {s.chat.map((m, i) => m.role === "user" ? (
            <div key={i} className="flex justify-end"><p className="max-w-[85%] whitespace-pre-wrap rounded-3xl rounded-tr-md bg-hero px-4 py-3 text-sm leading-relaxed text-primary-foreground">{m.content}</p></div>
          ) : (
            <div key={i} className="flex gap-3">
              <PathyMascot className="size-10 shrink-0" />
              <div className="max-w-[85%]">
                <p className="whitespace-pre-wrap rounded-3xl rounded-tl-md bg-accent px-4 py-3 text-sm leading-relaxed text-foreground">{m.content}</p>
                <span className="mt-1 block pl-2 text-[11px] font-bold text-muted-foreground">{m.source === "ai" ? tr("Jawapan AI", "AI answer") : tr("Jawapan berasaskan peraturan (bukan AI)", "Rule-based answer (not AI)")}</span>
              </div>
            </div>
          ))}
          {busy && (
            <div className="flex gap-3" role="status">
              <PathyMascot className="size-10 shrink-0 animate-float" />
              <p className="flex items-center gap-1.5 rounded-3xl rounded-tl-md bg-accent px-4 py-4">
                {[0, 1, 2].map((d) => <span key={d} className="size-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: `${d * 150}ms` }} />)}
                <span className="sr-only">{tr("Pathy sedang menaip", "Pathy is typing")}</span>
              </p>
            </div>
          )}
          <div ref={endRef} />
        </div>
        <div className="border-t border-border px-4 py-3 sm:px-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {SUGGESTED.map(([ms, en]) => (
              <button key={ms} type="button" disabled={busy} onClick={() => void send(tr(ms, en))} className="shrink-0 rounded-full border border-primary/25 bg-card px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-accent disabled:opacity-50">
                {tr(ms, en)}
              </button>
            ))}
          </div>
          <form onSubmit={submit} className="flex gap-2">
            <label htmlFor="pathy-input" className="sr-only">{tr("Soalan kamu", "Your question")}</label>
            <input id="pathy-input" value={input} maxLength={500} onChange={(e) => setInput(e.target.value)} placeholder={tr("Taip soalan kamu…", "Type your question…")} autoComplete="off" className="h-12 flex-1 rounded-full border border-input bg-card px-5 text-sm text-foreground" />
            <Button type="submit" variant="hero" size="icon" className="size-12" disabled={busy || !input.trim()} aria-label={tr("Hantar", "Send")}><Send /></Button>
          </form>
        </div>
      </section>
    </div>
  );
}
