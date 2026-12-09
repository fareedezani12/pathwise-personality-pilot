import type { B, Dim, RiasecKey, SubjectId } from "@/lib/types";

export type PathwayId = "stemA" | "stemB" | "stemC" | "sastera" | "perakaunan" | "tvet" | "agama";

export interface Pathway {
  id: PathwayId;
  name: B;
  /** "official": a KPM upper-secondary package category. "example": an example subject combination or route. */
  kind: "official" | "example";
  group: B;
  tagline: B;
  desc: B;
  subjects: B[];
  further: B[];
  careers: B[];
  character: string;
  /** Scoring rules — edit here to tune the prototype model. Each weight set sums to 1. */
  riasec: Partial<Record<RiasecKey, number>>;
  marks: Partial<Record<SubjectId, number>>;
  /** Mild lean per dimension: +1 = first letter (E/S/T/J), -1 = second letter (I/N/F/P). Never disqualifying. */
  lean: Partial<Record<Dim, number>>;
  /** Only shown to students who take Pendidikan Islam. */
  islamOnly?: true;
}

/** Component weights of the prototype model (must sum to 1). */
export const MODEL_WEIGHTS = { personality: 0.2, interest: 0.4, academic: 0.4 } as const;

export const CORE_SUBJECTS: B[] = [
  ["Bahasa Melayu", "Bahasa Melayu"],
  ["Bahasa Inggeris", "English"],
  ["Matematik", "Mathematics"],
  ["Sejarah", "History"],
  ["Pendidikan Islam / Pendidikan Moral", "Islamic Education / Moral Education"],
];

export const PATHWAYS: Pathway[] = [
  {
    id: "stemA",
    name: ["STEM A", "STEM A"],
    kind: "official",
    group: ["Pakej STEM", "STEM Package"],
    tagline: ["Sains tulen sepenuhnya", "The full pure-science route"],
    desc: [
      "Gabungan semua sains tulen bersama Matematik Tambahan. Sesuai untuk pelajar yang gemar menyiasat, mengira dan memahami cara alam berfungsi.",
      "All the pure sciences together with Additional Mathematics. Suits students who love investigating, calculating and understanding how the world works.",
    ],
    subjects: [["Fizik", "Physics"], ["Kimia", "Chemistry"], ["Biologi", "Biology"], ["Matematik Tambahan", "Additional Mathematics"]],
    further: [["Matrikulasi / Asasi Sains", "Matriculation / Science Foundation"], ["STPM Sains", "STPM Science"], ["Diploma sains & kesihatan", "Science & health diplomas"]],
    careers: [["Doktor perubatan", "Medical doctor"], ["Ahli farmasi", "Pharmacist"], ["Jurutera", "Engineer"], ["Saintis penyelidik", "Research scientist"], ["Saintis data", "Data scientist"]],
    character: "INTJ",
    riasec: { I: 0.55, R: 0.2, C: 0.15, S: 0.1 },
    marks: { math: 0.4, sci: 0.4, bi: 0.1, bm: 0.1 },
    lean: { SN: -0.4, TF: 0.4 },
  },
  {
    id: "stemB",
    name: ["STEM B", "STEM B"],
    kind: "official",
    group: ["Pakej STEM", "STEM Package"],
    tagline: ["Sains tulen + teknologi", "Pure science + technology"],
    desc: [
      "Sekurang-kurangnya dua sains tulen dan Matematik Tambahan, digabungkan dengan elektif gunaan seperti Sains Komputer. Sesuai untuk minat kejuruteraan dan teknologi.",
      "At least two pure sciences and Additional Mathematics, combined with an applied elective such as Computer Science. Suits engineering and technology interests.",
    ],
    subjects: [["Fizik", "Physics"], ["Kimia", "Chemistry"], ["Matematik Tambahan", "Additional Mathematics"], ["Sains Komputer / Grafik Komunikasi Teknikal", "Computer Science / Technical Communication Graphics"]],
    further: [["Matrikulasi Kejuruteraan / Sains Komputer", "Engineering / Computer Science Matriculation"], ["Asasi Kejuruteraan", "Engineering Foundation"], ["Diploma Politeknik", "Polytechnic diplomas"]],
    careers: [["Jurutera perisian", "Software engineer"], ["Jurutera mekanikal / elektrik", "Mechanical / electrical engineer"], ["Arkitek", "Architect"], ["Penganalisis keselamatan siber", "Cybersecurity analyst"]],
    character: "INTP",
    riasec: { I: 0.4, R: 0.3, C: 0.15, E: 0.15 },
    marks: { math: 0.35, sci: 0.3, rbt: 0.15, ask: 0.1, bi: 0.1 },
    lean: { TF: 0.4, SN: 0.2 },
  },
  {
    id: "stemC",
    name: ["STEM C", "STEM C"],
    kind: "official",
    group: ["Pakej STEM", "STEM Package"],
    tagline: ["Sains gunaan & teknologi", "Applied science & technology"],
    desc: [
      "Sekurang-kurangnya dua elektif STEM gunaan atau Mata Pelajaran Vokasional, tanpa perlu mengambil semua sains tulen. Sesuai untuk pelajar yang suka belajar secara praktikal.",
      "At least two applied STEM electives or vocational subjects, without taking all the pure sciences. Suits students who like learning by doing.",
    ],
    subjects: [["Sains Tambahan", "Additional Science"], ["Grafik Komunikasi Teknikal", "Technical Communication Graphics"], ["Sains Komputer", "Computer Science"], ["Reka Cipta / Sains Rumah Tangga / Pertanian", "Invention / Home Science / Agriculture"]],
    further: [["Diploma Politeknik & Kolej Komuniti", "Polytechnic & Community College diplomas"], ["Asasi Teknologi", "Technology Foundation"], ["Program TVET bertauliah", "Accredited TVET programmes"]],
    careers: [["Pereka produk", "Product designer"], ["Juruteknologi makanan", "Food technologist"], ["Pembangun aplikasi", "App developer"], ["Juruteknik makmal", "Lab technologist"]],
    character: "ISTP",
    riasec: { R: 0.45, I: 0.2, A: 0.2, C: 0.15 },
    marks: { rbt: 0.3, ask: 0.2, sci: 0.2, math: 0.2, bi: 0.1 },
    lean: { SN: 0.5, JP: -0.2 },
  },
  {
    id: "sastera",
    name: ["Sastera dan Kemanusiaan", "Arts and Humanities"],
    kind: "official",
    group: ["Pakej Kemanusiaan dan Sastera", "Humanities and Arts Package"],
    tagline: ["Bahasa, manusia & masyarakat", "Language, people & society"],
    desc: [
      "Menumpukan bahasa, kesusasteraan, sejarah, geografi dan seni. Sesuai untuk pelajar yang suka membaca, menulis, berkarya dan memahami manusia.",
      "Focuses on languages, literature, history, geography and the arts. Suits students who like reading, writing, creating and understanding people.",
    ],
    subjects: [["Kesusasteraan Melayu Komunikatif", "Communicative Malay Literature"], ["Geografi", "Geography"], ["Pendidikan Seni Visual", "Visual Arts Education"], ["Bahasa tambahan (Arab, Cina, Tamil dan lain-lain)", "Additional language (Arabic, Chinese, Tamil and others)"]],
    further: [["STPM Sastera", "STPM Arts"], ["Asasi Undang-undang / TESL / Pengurusan", "Law / TESL / Management Foundation"], ["Diploma komunikasi & seni", "Communication & arts diplomas"]],
    careers: [["Peguam", "Lawyer"], ["Guru", "Teacher"], ["Wartawan / pencipta kandungan", "Journalist / content creator"], ["Pereka grafik", "Graphic designer"], ["Pegawai psikologi", "Psychology officer"]],
    character: "INFP",
    riasec: { A: 0.35, S: 0.35, E: 0.2, I: 0.1 },
    marks: { bm: 0.25, bi: 0.25, sej: 0.25, geo: 0.15, pim: 0.1 },
    lean: { TF: -0.4, SN: -0.3 },
  },
  {
    id: "perakaunan",
    name: ["Perakaunan dan Perniagaan", "Accounting and Business"],
    kind: "example",
    group: ["Contoh kombinasi — Kemanusiaan dan Sastera", "Example combination — Humanities and Arts"],
    tagline: ["Nombor, wang & kepimpinan", "Numbers, money & leadership"],
    desc: [
      "Kombinasi elektif ikhtisas seperti Prinsip Perakaunan, Ekonomi dan Perniagaan. Sesuai untuk pelajar yang teliti dengan nombor dan berminat memimpin atau berniaga.",
      "A combination of professional electives such as Principles of Accounting, Economics and Business. Suits students who are careful with numbers and like leading or trading.",
    ],
    subjects: [["Prinsip Perakaunan", "Principles of Accounting"], ["Ekonomi", "Economics"], ["Perniagaan", "Business"], ["Matematik Tambahan (pilihan)", "Additional Mathematics (optional)"]],
    further: [["Asasi / Diploma Perakaunan", "Accounting Foundation / Diploma"], ["STPM Sastera (Ekonomi, Perakaunan)", "STPM Arts (Economics, Accounting)"], ["Kelayakan profesional seperti ACCA", "Professional qualifications such as ACCA"]],
    careers: [["Akauntan", "Accountant"], ["Usahawan", "Entrepreneur"], ["Penganalisis kewangan", "Financial analyst"], ["Pengurus pemasaran", "Marketing manager"]],
    character: "ESTJ",
    riasec: { E: 0.4, C: 0.4, S: 0.1, I: 0.1 },
    marks: { math: 0.35, bi: 0.2, bm: 0.15, sej: 0.1, geo: 0.1, ask: 0.1 },
    lean: { JP: 0.5, TF: 0.3, EI: 0.2 },
  },
  {
    id: "tvet",
    name: ["Teknikal dan Vokasional (TVET)", "Technical and Vocational (TVET)"],
    kind: "example",
    group: ["Laluan kemahiran — Kolej Vokasional / SM Teknik", "Skills route — Vocational College / Technical School"],
    tagline: ["Kemahiran tangan yang diiktiraf", "Recognised hands-on skills"],
    desc: [
      "Pembelajaran berasaskan kemahiran dan latihan amali di Kolej Vokasional, Sekolah Menengah Teknik atau melalui Mata Pelajaran Vokasional. Kemasukan tertakluk kepada permohonan berasingan.",
      "Skills-based learning and practical training at Vocational Colleges, Technical Schools or through vocational subjects. Entry is by separate application.",
    ],
    subjects: [["Teknologi Elektrik & Elektronik", "Electrical & Electronic Technology"], ["Teknologi Automotif", "Automotive Technology"], ["Seni Kulinari", "Culinary Arts"], ["Rekaan Fesyen / Animasi", "Fashion Design / Animation"]],
    further: [["Sijil & Diploma Vokasional Malaysia", "Malaysian Vocational Certificate & Diploma"], ["Politeknik, ILP, IKBN, GiatMARA", "Polytechnic, ILP, IKBN, GiatMARA"], ["Ijazah Teknologi di MTUN", "Technology degrees at MTUN universities"]],
    careers: [["Juruteknik automotif", "Automotive technician"], ["Cef", "Chef"], ["Pendawai elektrik", "Electrician"], ["Juruanimasi", "Animator"], ["Jurukimpal bertauliah", "Certified welder"]],
    character: "ESTP",
    riasec: { R: 0.55, A: 0.15, E: 0.15, C: 0.15 },
    marks: { rbt: 0.4, sci: 0.2, math: 0.2, ask: 0.2 },
    lean: { SN: 0.6, JP: -0.2 },
  },
  {
    id: "agama",
    name: ["Pengajian Islam", "Islamic Studies"],
    kind: "example",
    group: ["Contoh kombinasi — Kemanusiaan dan Sastera", "Example combination — Humanities and Arts"],
    tagline: ["Ilmu agama & bahasa Arab", "Religious knowledge & Arabic"],
    desc: [
      "Kombinasi elektif Pengajian Islam yang biasa ditawarkan di SMKA, SABK atau Kelas Aliran Agama. Sesuai untuk pelajar yang berminat mendalami ilmu agama dan berkhidmat kepada masyarakat.",
      "A combination of Islamic Studies electives commonly offered at SMKA, SABK or religious-stream classes. Suits students keen to deepen religious knowledge and serve the community.",
    ],
    subjects: [["Pendidikan Al-Quran dan As-Sunnah", "Al-Quran and As-Sunnah Education"], ["Pendidikan Syariah Islamiah", "Islamic Syariah Education"], ["Bahasa Arab", "Arabic"], ["Tasawwur Islam", "Tasawwur Islam"]],
    further: [["STAM / STPM", "STAM / STPM"], ["Asasi & Diploma Pengajian Islam", "Islamic Studies Foundation & Diploma"], ["Pengajian Syariah & undang-undang", "Syariah & law studies"]],
    careers: [["Guru Pendidikan Islam", "Islamic Education teacher"], ["Pegawai syariah", "Syariah officer"], ["Pegawai kewangan Islam", "Islamic finance officer"], ["Penterjemah bahasa Arab", "Arabic translator"]],
    character: "ISFJ",
    riasec: { S: 0.45, C: 0.2, I: 0.2, A: 0.15 },
    marks: { pim: 0.45, bm: 0.25, sej: 0.15, bi: 0.15 },
    lean: { TF: -0.4, JP: 0.3 },
    islamOnly: true,
  },
];

export const pathwayById = (id: string): Pathway | undefined => PATHWAYS.find((p) => p.id === id);
