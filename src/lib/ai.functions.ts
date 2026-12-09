import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const short = z.string().max(160);
const factsSchema = z.object({
  lang: z.enum(["ms", "en"]),
  nickname: z.string().max(40),
  aspiration: z.string().max(80),
  type: short,
  dims: z.array(short).max(4),
  interests: z.array(short).max(6),
  marks: z.array(short).max(9),
  recs: z.array(z.string().max(400)).max(7),
});
export type AiFacts = z.infer<typeof factsSchema>;

const analysisSchema = z.object({
  summary: z.string(),
  strengths: z.array(z.string()),
  learning: z.array(z.string()),
  reasons: z.array(z.string()),
  improvements: z.array(z.string()),
  alternatives: z.array(z.string()),
  nextSteps: z.array(z.string()),
});

const stringList = { type: "array", items: { type: "string" } } as const;
const ANALYSIS_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["summary", "strengths", "learning", "reasons", "improvements", "alternatives", "nextSteps"],
  properties: {
    summary: { type: "string" },
    strengths: stringList,
    learning: stringList,
    reasons: stringList,
    improvements: stringList,
    alternatives: stringList,
    nextSteps: stringList,
  },
} as const;

function factsText(f: AiFacts): string {
  return [
    `Nama panggilan: ${f.nickname || "-"}`,
    `Cita-cita: ${f.aspiration || "-"}`,
    `Profil personaliti (penerokaan): ${f.type}`,
    `Dimensi: ${f.dims.join("; ")}`,
    `Minat RIASEC (0-100): ${f.interests.join("; ")}`,
    `Markah terkini: ${f.marks.length ? f.marks.join("; ") : "tiada markah dimasukkan"}`,
    "Cadangan laluan (dikira oleh model PathIQ: personaliti 20%, minat 40%, akademik 40%):",
    ...f.recs.map((r, i) => `${i + 1}. ${r}`),
  ].join("\n");
}

const GUARDRAILS = `Kamu ialah enjin penerangan PathIQ, platform penerokaan laluan pendidikan untuk pelajar Tingkatan 3 di Malaysia.
Peraturan:
- Jangan ubah kedudukan atau skor cadangan; hanya terangkan keputusan yang diberi.
- Skor ialah petunjuk kesesuaian untuk penerokaan, bukan ramalan kejayaan akademik.
- Jangan katakan mana-mana personaliti lebih baik atau tidak layak untuk sesuatu laluan atau kerjaya.
- Subjek tanpa markah bermaksud tidak dimasukkan, bukan sifar.
- Pakej mata pelajaran dan syarat sebenar bergantung pada sekolah; galakkan perbincangan dengan guru kaunseling dan ibu bapa.
- Nada mesra, positif dan sesuai untuk pelajar berumur 15 tahun. Ayat pendek.`;

export const generateAnalysis = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => factsSchema.parse(input))
  .handler(async ({ data }) => {
    try {
      const { streamResponse } = await import("@lovable.dev/ai-gateway");
      const stream = await streamResponse({
        model: "openai/gpt-6.1-sol",
        instructions: `${GUARDRAILS}
Tulis dalam ${data.lang === "en" ? "English" : "Bahasa Melayu"}.
Pulangkan JSON: summary (2 ayat), strengths (3-4 kekuatan pelajar), learning (3 cara belajar yang sesuai), reasons (tepat 3 item, satu bagi setiap cadangan 1 hingga 3 mengikut turutan, mulakan dengan nama laluan), improvements (2-3 perkara untuk diperbaiki), alternatives (2 laluan lain untuk diterokai dengan sebab ringkas), nextSteps (3-4 langkah seterusnya yang konkrit). Setiap item maksimum 2 ayat.`,
        input: factsText(data),
        text: {
          format: { type: "json_schema", name: "pathiq_analysis", schema: ANALYSIS_JSON_SCHEMA, strict: true },
        },
      });
      let text = "";
      for await (const event of stream) {
        if (event.type === "response.output_text.delta") text += event.delta;
      }
      const parsed = analysisSchema.parse(JSON.parse(text));
      return { ok: true as const, data: parsed };
    } catch (error) {
      console.error("generateAnalysis failed", error);
      return { ok: false as const };
    }
  });

const chatSchema = z.object({
  lang: z.enum(["ms", "en"]),
  facts: factsSchema.nullable(),
  pathways: z.string().max(3000),
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(1200) }))
    .min(1)
    .max(12),
});

export const askPathy = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => chatSchema.parse(input))
  .handler(async ({ data }) => {
    try {
      const { streamResponse } = await import("@lovable.dev/ai-gateway");
      const stream = await streamResponse({
        model: "openai/gpt-6.1-sol",
        instructions: `Kamu ialah Pathy, pembantu bimbingan digital PathIQ untuk pelajar Tingkatan 3 di Malaysia. Kamu bukan pengganti guru kaunseling bertauliah.
${GUARDRAILS}
- Jawab hanya soalan tentang pendidikan, subjek, laluan Tingkatan 4, pengajian lanjutan dan kerjaya. Untuk topik lain, tolak dengan sopan.
- Jika pelajar menyatakan tekanan emosi yang serius, galakkan mereka bercakap dengan guru kaunseling atau orang dewasa yang dipercayai.
- Jawab dalam ${data.lang === "en" ? "English" : "Bahasa Melayu"}, maksimum 120 patah perkataan, teks biasa tanpa markdown. Gunakan senarai bertanda "-" jika perlu.

Rujukan laluan PathIQ:
${data.pathways}

Profil pelajar:
${data.facts ? factsText(data.facts) : "Pelajar belum melengkapkan penilaian."}`,
        input: data.messages.map((m) => ({ role: m.role, content: m.content })),
      });
      let text = "";
      for await (const event of stream) {
        if (event.type === "response.output_text.delta") text += event.delta;
      }
      if (!text.trim()) return { ok: false as const };
      return { ok: true as const, text: text.trim() };
    } catch (error) {
      console.error("askPathy failed", error);
      return { ok: false as const };
    }
  });
