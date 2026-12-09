import { personalityByCode } from "@/data/personalities";
import { DIM_INFO, RIASEC_INFO } from "@/data/questions";
import { subjectName } from "@/data/subjects";
import { pick } from "@/lib/i18n";
import type { PersonalityResult, Recommendation, RiasecResult } from "@/lib/scoring";
import type { Analysis, Dim, Lang, Marks } from "@/lib/types";

export interface AnalysisContext {
  nickname: string;
  aspiration: string;
  personality: PersonalityResult;
  riasec: RiasecResult;
  marks: Marks;
  recs: Recommendation[];
}

const list = (items: string[], lang: Lang) =>
  items.length <= 1
    ? (items[0] ?? "")
    : `${items.slice(0, -1).join(", ")} ${lang === "en" ? "and" : "dan"} ${items[items.length - 1]}`;

/** Deterministic, rule-based explanation used whenever the AI service is unavailable. */
export function buildRuleAnalysis(ctx: AnalysisContext, lang: Lang): Analysis {
  const en = lang === "en";
  const t = (ms: string, e: string) => (en ? e : ms);
  const type = personalityByCode(ctx.personality.code);
  const name = ctx.nickname || t("kamu", "you");
  const interests = ctx.riasec.top3.map((k) => pick(RIASEC_INFO[k].name, lang));
  const top = ctx.recs.slice(0, 3);
  const weak = [...new Set(top.flatMap((r) => r.weakSubjects))].map((id) => pick(subjectName(id), lang));

  const reasons = top.map((r) => {
    const n = pick(r.pathway.name, lang);
    const ints = list(r.topInterests.map((k) => pick(RIASEC_INFO[k].name, lang)), lang);
    const strong = r.strongSubjects.map((id) => pick(subjectName(id), lang));
    const acad =
      r.parts.academic === null
        ? t("Tiada markah berkaitan dimasukkan, jadi skor ini berdasarkan minat dan personaliti sahaja.", "No relevant marks were entered, so this score is based on interests and personality only.")
        : strong.length
          ? t(`Markah yang kukuh dalam ${list(strong, lang)} turut menyokong pilihan ini.`, `Strong marks in ${list(strong, lang)} also support this option.`)
          : t("Markah subjek berkaitan masih boleh diperkukuh untuk menyokong pilihan ini.", "Marks in the related subjects can still be strengthened to support this option.");
    return t(
      `${n} (${r.score}%): minat ${ints} sepadan dengan aktiviti utama laluan ini. ${acad}`,
      `${n} (${r.score}%): your ${ints} interests match the main activities of this pathway. ${acad}`,
    );
  });

  const balanced = (Object.keys(ctx.personality.dims) as Dim[]).filter((d) => ctx.personality.dims[d].tied);
  const alt = ctx.recs.slice(3, 5).map((r) => `${pick(r.pathway.name, lang)} (${r.score}%)`);

  return {
    summary: t(
      `${name} menunjukkan profil ${ctx.personality.code}${type ? ` (${type.name[0]})` : ""} dengan minat paling kuat dalam bidang ${list(interests, lang)}. Gabungan ini paling hampir dengan ${top[0] ? top[0].pathway.name[0] : "-"}.`,
      `${name} shows a ${ctx.personality.code}${type ? ` (${type.name[1]})` : ""} profile with the strongest interests in the ${list(interests, lang)} areas. This mix sits closest to ${top[0] ? top[0].pathway.name[1] : "-"}.`,
    ),
    strengths: [
      ...(type ? type.strengths.map((s) => pick(s, lang)) : []),
      t(`Minat yang jelas dalam bidang ${interests[0] ?? "-"}`, `A clear interest in the ${interests[0] ?? "-"} area`),
    ],
    learning: [
      ...(type ? type.learning.map((s) => pick(s, lang)) : []),
      ...balanced.map((d) =>
        t(
          `Dimensi ${DIM_INFO[d].firstName[0]}–${DIM_INFO[d].secondName[0]} kamu seimbang, jadi cuba kedua-dua gaya belajar.`,
          `Your ${DIM_INFO[d].firstName[1]}–${DIM_INFO[d].secondName[1]} dimension is balanced, so try both learning styles.`,
        ),
      ),
    ],
    reasons,
    improvements: [
      ...(weak.length
        ? [t(`Perkukuh ${list(weak, lang)} kerana subjek ini penting untuk laluan yang dicadangkan.`, `Strengthen ${list(weak, lang)}, as these subjects matter for the suggested pathways.`)]
        : [t("Kekalkan prestasi semasa dan cabar diri dengan soalan aras tinggi.", "Keep up your current performance and stretch yourself with higher-order questions.")]),
      ...(type ? type.growth.map((s) => pick(s, lang)) : []),
    ],
    alternatives: alt.length
      ? alt.map((a) => t(`${a} — wajar diterokai sebagai pilihan lain.`, `${a} — worth exploring as another option.`))
      : [t("Terokai semua laluan di halaman Terokai Aliran.", "Explore every pathway on the Explore Pathways page.")],
    nextSteps: [
      t("Bincangkan keputusan ini dengan guru kaunseling dan ibu bapa.", "Discuss these results with your school counsellor and parents."),
      t("Semak pakej mata pelajaran Tingkatan 4 yang ditawarkan di sekolah kamu.", "Check which Form 4 subject packages your school offers."),
      ...(ctx.aspiration
        ? [t(`Cari maklumat tentang kelayakan untuk menjadi ${ctx.aspiration}.`, `Look up what is required to become: ${ctx.aspiration}.`)]
        : [t("Senaraikan tiga kerjaya yang menarik minat kamu dan kaji laluannya.", "List three careers that interest you and research their routes.")]),
      t("Sertai kelab atau pertandingan yang berkaitan dengan minat utama kamu.", "Join a club or competition linked to your main interest."),
    ],
  };
}

const has = (q: string, ...words: string[]) => words.some((w) => q.includes(w));

/** Rule-based fallback for Pathy when the AI service cannot be reached. */
export function ruleReply(question: string, ctx: AnalysisContext | null, lang: Lang): string {
  const en = lang === "en";
  const t = (ms: string, e: string) => (en ? e : ms);
  const q = question.toLowerCase();
  const top = ctx?.recs.slice(0, 3) ?? [];
  if (has(q, "stem a", "stem b", "beza", "differ"))
    return t(
      "STEM A merangkumi semua sains tulen (Fizik, Kimia, Biologi) bersama Matematik Tambahan. STEM B memerlukan sekurang-kurangnya dua sains tulen dan Matematik Tambahan, digabungkan dengan elektif gunaan seperti Sains Komputer. STEM A lebih luas untuk bidang perubatan dan sains hayat, manakala STEM B lebih tertumpu kepada kejuruteraan dan teknologi. Pakej sebenar bergantung pada sekolah kamu.",
      "STEM A covers all the pure sciences (Physics, Chemistry, Biology) with Additional Mathematics. STEM B needs at least two pure sciences and Additional Mathematics, combined with an applied elective such as Computer Science. STEM A keeps medicine and life sciences open, while STEM B leans towards engineering and technology. The actual packages depend on your school.",
    );
  if (has(q, "matematik", "math", "lemah", "weak"))
    return t(
      "Lemah dalam Matematik sekarang bukan penamat. Mulakan dengan topik asas Tingkatan 1–3, buat latihan pendek setiap hari dan minta bantuan guru atau rakan. Jika Matematik kekal mencabar, laluan seperti Sastera dan Kemanusiaan atau TVET kurang bergantung kepadanya, tetapi STEM dan Perakaunan memerlukan asas yang kukuh.",
      "Being weak in Mathematics now is not the end. Start with core Form 1–3 topics, do short daily practice and ask a teacher or friend for help. If Maths stays hard, routes like Arts and Humanities or TVET rely on it less, while STEM and Accounting need a solid base.",
    );
  if (has(q, "jurutera", "engineer"))
    return t(
      "Untuk menjadi jurutera: pilih pakej STEM (biasanya STEM A atau STEM B) dengan Fizik dan Matematik Tambahan di Tingkatan 4, dapatkan keputusan SPM yang baik, kemudian sambung ke Matrikulasi, Asasi Kejuruteraan, STPM atau Diploma. Selepas itu ambil Ijazah Sarjana Muda Kejuruteraan yang diiktiraf dan berdaftar dengan Lembaga Jurutera Malaysia. Laluan TVET ke Ijazah Teknologi Kejuruteraan juga wujud.",
      "To become an engineer: choose a STEM package (usually STEM A or STEM B) with Physics and Additional Mathematics in Form 4, do well in SPM, then continue to Matriculation, an Engineering Foundation, STPM or a Diploma. After that take an accredited Bachelor of Engineering and register with the Board of Engineers Malaysia. A TVET route to an Engineering Technology degree also exists.",
    );
  if (has(q, "kerjaya", "career")) {
    const careers = top.flatMap((r) => r.pathway.careers.slice(0, 2).map((c) => pick(c, lang)));
    return careers.length
      ? t(`Berdasarkan profil kamu, antara kerjaya yang boleh diterokai: ${careers.join(", ")}. Ini contoh sahaja — minat boleh berubah dan banyak kerjaya terbuka kepada pelbagai personaliti.`, `Based on your profile, careers you could explore include: ${careers.join(", ")}. These are only examples — interests change and many careers are open to all kinds of personalities.`)
      : t("Lengkapkan penilaian dahulu supaya saya boleh mencadangkan kerjaya mengikut profil kamu. Sementara itu, lihat halaman Terokai Aliran.", "Complete the assessment first so I can suggest careers that fit your profile. Meanwhile, have a look at the Explore Pathways page.");
  }
  if (has(q, "aliran", "sesuai", "pathway", "suit", "stream"))
    return top.length
      ? t(`Tiga laluan paling hampir dengan profil kamu: ${top.map((r) => `${r.pathway.name[0]} (${r.score}%)`).join(", ")}. Skor ini ialah petunjuk penerokaan, bukan ramalan kejayaan. Bincangkan dengan guru kaunseling.`, `The three pathways closest to your profile: ${top.map((r) => `${r.pathway.name[1]} (${r.score}%)`).join(", ")}. These scores are exploration indicators, not predictions of success. Talk it over with your counsellor.`)
      : t("Saya belum mempunyai profil kamu. Lengkapkan penilaian atau cuba Mod Demo untuk melihat cadangan laluan.", "I do not have your profile yet. Complete the assessment or try Demo Mode to see pathway suggestions.");
  return t(
    "Saya boleh membantu tentang pakej mata pelajaran Tingkatan 4, perbezaan laluan, kerjaya dan cara memperbaiki subjek. Cuba salah satu soalan cadangan di bawah.",
    "I can help with Form 4 subject packages, how pathways differ, careers and improving subjects. Try one of the suggested questions below.",
  );
}
