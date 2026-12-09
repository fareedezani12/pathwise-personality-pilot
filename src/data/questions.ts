import type { B, Dim, RiasecKey } from "@/lib/types";

export interface MbtiQuestion {
  id: number;
  dim: Dim;
  /** Which letter of the dimension agreeing with this statement points to. */
  key: string;
  text: B;
}

const q = (id: number, dim: Dim, key: string, ms: string, en: string): MbtiQuestion => ({
  id,
  dim,
  key,
  text: [ms, en],
});

// 6 items per dimension: 3 keyed to each pole (the second-pole items are reverse-scored).
const BANK: MbtiQuestion[] = [
  q(1, "EI", "E", "Saya berasa bertenaga selepas meluangkan masa bersama ramai kawan.", "I feel energised after spending time with lots of friends."),
  q(2, "EI", "I", "Saya lebih suka belajar bersendirian di tempat yang tenang.", "I prefer studying alone in a quiet place."),
  q(3, "EI", "E", "Saya mudah memulakan perbualan dengan pelajar yang baru dikenali.", "I find it easy to start a conversation with students I have just met."),
  q(4, "EI", "I", "Selepas hari yang sibuk di sekolah, saya perlukan masa bersendirian untuk berehat.", "After a busy school day, I need time alone to recharge."),
  q(5, "EI", "E", "Saya suka menyuarakan idea secara spontan semasa perbincangan kumpulan.", "I like sharing ideas spontaneously during group discussions."),
  q(6, "EI", "I", "Saya biasanya berfikir dahulu dalam diam sebelum berkongsi pendapat.", "I usually think quietly first before sharing my opinion."),
  q(7, "SN", "S", "Saya lebih mudah faham apabila guru memberi contoh sebenar, langkah demi langkah.", "I understand better when the teacher gives real examples, step by step."),
  q(8, "SN", "N", "Saya suka membayangkan idea baharu yang belum pernah dicuba.", "I enjoy imagining new ideas that have never been tried."),
  q(9, "SN", "S", "Saya memberi perhatian kepada fakta dan butiran kecil.", "I pay attention to facts and small details."),
  q(10, "SN", "N", "Saya lebih tertarik kepada gambaran besar berbanding butiran.", "I am more drawn to the big picture than to details."),
  q(11, "SN", "S", "Saya lebih yakin dengan cara yang sudah terbukti berkesan.", "I feel more confident using methods that are already proven to work."),
  q(12, "SN", "N", "Saya sering tertanya-tanya “bagaimana jika…?” tentang sesuatu perkara.", "I often wonder “what if…?” about things."),
  q(13, "TF", "T", "Apabila membuat keputusan, saya mengutamakan logik dan fakta.", "When making decisions, I put logic and facts first."),
  q(14, "TF", "F", "Saya mempertimbangkan perasaan orang lain sebelum membuat keputusan.", "I consider other people's feelings before making a decision."),
  q(15, "TF", "T", "Saya selesa memberi teguran yang jujur walaupun kurang enak didengar.", "I am comfortable giving honest feedback even when it is hard to hear."),
  q(16, "TF", "F", "Saya cepat perasan apabila kawan sedang sedih atau tertekan.", "I quickly notice when a friend is sad or stressed."),
  q(17, "TF", "T", "Saya suka menganalisis sebab dan akibat sesuatu masalah.", "I like analysing the causes and effects of a problem."),
  q(18, "TF", "F", "Suasana harmoni dalam kumpulan lebih penting bagi saya daripada memenangi hujah.", "Group harmony matters more to me than winning an argument."),
  q(19, "JP", "J", "Saya suka merancang jadual belajar lebih awal.", "I like planning my study schedule ahead of time."),
  q(20, "JP", "P", "Saya lebih suka bertindak mengikut keadaan daripada mengikut jadual yang ketat.", "I prefer going with the flow over following a strict schedule."),
  q(21, "JP", "J", "Saya berasa lega apabila tugasan siap sebelum tarikh akhir.", "I feel relieved when work is finished before the deadline."),
  q(22, "JP", "P", "Saya sering mendapat idea terbaik pada saat-saat akhir.", "I often get my best ideas at the last minute."),
  q(23, "JP", "J", "Meja dan nota saya biasanya tersusun kemas.", "My desk and notes are usually neat and organised."),
  q(24, "JP", "P", "Saya suka membiarkan pilihan terbuka sebelum membuat keputusan muktamad.", "I like keeping my options open before making a final decision."),
];

/** Presentation order interleaves the four dimensions so no dimension appears in a block. */
export const MBTI_QUESTIONS: MbtiQuestion[] = [0, 1, 2, 3, 4, 5].flatMap((i) =>
  [0, 6, 12, 18].map((base) => BANK[base + i] as MbtiQuestion),
);

export const DIM_INFO: Record<Dim, { first: string; second: string; firstName: B; secondName: B }> = {
  EI: { first: "E", second: "I", firstName: ["Ekstrovert", "Extraversion"], secondName: ["Introvert", "Introversion"] },
  SN: { first: "S", second: "N", firstName: ["Pemerhati", "Sensing"], secondName: ["Intuitif", "Intuition"] },
  TF: { first: "T", second: "F", firstName: ["Pemikir", "Thinking"], secondName: ["Perasa", "Feeling"] },
  JP: { first: "J", second: "P", firstName: ["Perancang", "Judging"], secondName: ["Fleksibel", "Perceiving"] },
};

export const AGREE_LABELS: B[] = [
  ["Sangat tidak setuju", "Strongly disagree"],
  ["Tidak setuju", "Disagree"],
  ["Neutral", "Neutral"],
  ["Setuju", "Agree"],
  ["Sangat setuju", "Strongly agree"],
];

export const INTEREST_LABELS: B[] = [
  ["Langsung tidak berminat", "Not interested at all"],
  ["Kurang berminat", "Slightly interested"],
  ["Sederhana", "Somewhat interested"],
  ["Berminat", "Interested"],
  ["Sangat berminat", "Very interested"],
];

export interface RiasecQuestion {
  id: number;
  type: RiasecKey;
  text: B;
}
const r = (id: number, type: RiasecKey, ms: string, en: string): RiasecQuestion => ({ id, type, text: [ms, en] });

const RBANK: RiasecQuestion[] = [
  r(1, "R", "Membaiki basikal atau peralatan elektrik yang rosak di rumah.", "Repairing a bicycle or a broken electrical appliance at home."),
  r(2, "R", "Membina model atau projek RBT menggunakan alatan tangan.", "Building a model or RBT project using hand tools."),
  r(3, "R", "Berkebun, bertukang atau menyertai perkhemahan dan aktiviti luar yang lasak.", "Gardening, woodwork, or joining camping and rugged outdoor activities."),
  r(4, "I", "Menjalankan eksperimen di makmal sains.", "Carrying out experiments in the science lab."),
  r(5, "I", "Menyelesaikan teka-teki Matematik atau masalah logik.", "Solving Mathematics puzzles or logic problems."),
  r(6, "I", "Mengkaji mengapa sesuatu fenomena berlaku, contohnya gerhana atau banjir kilat.", "Investigating why things happen, such as eclipses or flash floods."),
  r(7, "A", "Melukis, mereka poster atau menyunting video.", "Drawing, designing posters or editing videos."),
  r(8, "A", "Menulis cerpen, puisi atau lirik lagu.", "Writing short stories, poems or song lyrics."),
  r(9, "A", "Membuat persembahan muzik, teater atau tarian pada sambutan Hari Guru.", "Performing music, theatre or dance at the Teachers' Day celebration."),
  r(10, "S", "Membantu rakan memahami topik yang sukar.", "Helping a classmate understand a difficult topic."),
  r(11, "S", "Menyertai aktiviti sukarelawan atau gotong-royong.", "Joining volunteer activities or a gotong-royong."),
  r(12, "S", "Menjadi Pembimbing Rakan Sebaya dan mendengar masalah rakan.", "Being a peer counsellor (PRS) and listening to friends' problems."),
  r(13, "E", "Mengetuai kelab, rumah sukan atau projek kumpulan.", "Leading a club, sports house or group project."),
  r(14, "E", "Menjual barangan di gerai Hari Kokurikulum atau koperasi sekolah.", "Selling items at a Co-curriculum Day stall or the school co-op."),
  r(15, "E", "Meyakinkan orang lain menyokong idea saya dalam debat atau pembentangan.", "Convincing others to support my idea in a debate or presentation."),
  r(16, "C", "Menyusun fail, nota dan jadual supaya teratur.", "Organising files, notes and timetables neatly."),
  r(17, "C", "Merekod kutipan wang kelas atau akaun koperasi sekolah.", "Recording class fund collections or school co-op accounts."),
  r(18, "C", "Menyemak data dan mengisi hamparan elektronik dengan teliti.", "Checking data and filling in spreadsheets carefully."),
];

export const RIASEC_QUESTIONS: RiasecQuestion[] = [0, 1, 2].flatMap((i) =>
  [0, 3, 6, 9, 12, 15].map((base) => RBANK[base + i] as RiasecQuestion),
);

export const RIASEC_ORDER: RiasecKey[] = ["R", "I", "A", "S", "E", "C"];

export const RIASEC_INFO: Record<RiasecKey, { name: B; short: B; desc: B; character: string }> = {
  R: { name: ["Realistik", "Realistic"], short: ["Pembuat", "Doer"], desc: ["Suka kerja praktikal, alatan, mesin dan aktiviti luar.", "Enjoys hands-on work, tools, machines and the outdoors."], character: "ISTP" },
  I: { name: ["Investigatif", "Investigative"], short: ["Pemikir", "Thinker"], desc: ["Suka menyiasat, menganalisis dan menyelesaikan masalah.", "Enjoys investigating, analysing and solving problems."], character: "INTP" },
  A: { name: ["Artistik", "Artistic"], short: ["Pencipta", "Creator"], desc: ["Suka berkarya, mereka bentuk dan mengekspresikan idea.", "Enjoys creating, designing and expressing ideas."], character: "ISFP" },
  S: { name: ["Sosial", "Social"], short: ["Pembantu", "Helper"], desc: ["Suka membantu, mengajar dan bekerjasama dengan orang lain.", "Enjoys helping, teaching and working with people."], character: "ENFJ" },
  E: { name: ["Enterprising", "Enterprising"], short: ["Pemimpin", "Persuader"], desc: ["Suka memimpin, meyakinkan orang dan memulakan projek.", "Enjoys leading, persuading and starting projects."], character: "ENTJ" },
  C: { name: ["Konvensional", "Conventional"], short: ["Penyusun", "Organiser"], desc: ["Suka kerja teratur, data, rekod dan ketelitian.", "Enjoys organised work, data, records and accuracy."], character: "ISTJ" },
};
