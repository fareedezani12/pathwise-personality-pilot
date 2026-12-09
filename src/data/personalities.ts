import type { B, FamilyId } from "@/lib/types";

export interface Family {
  id: FamilyId;
  name: B;
  desc: B;
}

export const FAMILIES: Family[] = [
  { id: "analyst", name: ["Penganalisis", "Analysts"], desc: ["Suka berfikir secara logik, strategik dan ingin tahu.", "Logical, strategic and curious thinkers."] },
  { id: "diplomat", name: ["Diplomat", "Diplomats"], desc: ["Berempati, berimaginasi dan didorong oleh nilai.", "Empathetic, imaginative and value-driven."] },
  { id: "sentinel", name: ["Pengawal", "Sentinels"], desc: ["Bertanggungjawab, teratur dan boleh diharap.", "Responsible, organised and dependable."] },
  { id: "explorer", name: ["Peneroka", "Explorers"], desc: ["Spontan, praktikal dan suka mencuba.", "Spontaneous, practical and hands-on."] },
];

export interface Personality {
  code: string;
  name: B;
  family: FamilyId;
  tagline: B;
  desc: B;
  traits: B[];
  strengths: B[];
  learning: B[];
  growth: B[];
  careers: B[];
}

const p = (
  code: string,
  family: FamilyId,
  name: B,
  tagline: B,
  desc: B,
  traits: B[],
  strengths: B[],
  learning: B[],
  growth: B[],
  careers: B[],
): Personality => ({ code, family, name, tagline, desc, traits, strengths, learning, growth, careers });

export const PERSONALITIES: Personality[] = [
  p("INTJ", "analyst", ["Arkitek", "Architect"], ["Perancang yang berpandangan jauh", "The far-sighted planner"],
    ["Kamu suka merancang langkah demi langkah ke arah matlamat besar dan gemar mencari cara yang lebih baik untuk melakukan sesuatu.", "You like planning step by step towards big goals and enjoy finding better ways of doing things."],
    [["Strategik", "Strategic"], ["Berdikari", "Independent"], ["Tekun", "Determined"], ["Ingin tahu", "Curious"]],
    [["Merancang jangka panjang", "Long-term planning"], ["Menyelesaikan masalah rumit", "Solving complex problems"], ["Belajar secara kendiri", "Self-directed learning"]],
    [["Peta minda dan rangka konsep", "Mind maps and concept outlines"], ["Masa tenang untuk fokus mendalam", "Quiet time for deep focus"], ["Projek yang mencabar pemikiran", "Projects that stretch your thinking"]],
    [["Berkongsi idea dengan rakan lebih kerap", "Sharing ideas with classmates more often"], ["Bersabar dengan cara kerja orang lain", "Being patient with how others work"]],
    [["Jurutera", "Engineer"], ["Saintis data", "Data scientist"], ["Arkitek", "Architect"], ["Perancang strategi", "Strategy planner"]]),
  p("INTP", "analyst", ["Ahli Logik", "Logician"], ["Peneroka idea yang sentiasa bertanya", "The idea explorer who keeps asking why"],
    ["Kamu seronok membongkar cara sesuatu berfungsi dan suka bermain dengan teori serta kemungkinan baharu.", "You enjoy taking apart how things work and love playing with theories and new possibilities."],
    [["Analitikal", "Analytical"], ["Kreatif", "Inventive"], ["Objektif", "Objective"], ["Terbuka", "Open-minded"]],
    [["Berfikir secara logik", "Logical reasoning"], ["Mengesan corak", "Spotting patterns"], ["Mencipta penyelesaian asli", "Inventing original solutions"]],
    [["Eksperimen dan cuba-jaya", "Experiments and trial and error"], ["Soalan terbuka yang mendalam", "Deep open-ended questions"], ["Belajar mengikut rentak sendiri", "Learning at your own pace"]],
    [["Menyiapkan projek hingga selesai", "Finishing projects completely"], ["Menjelaskan idea dengan ringkas", "Explaining ideas simply"]],
    [["Pembangun perisian", "Software developer"], ["Penyelidik", "Researcher"], ["Ahli matematik", "Mathematician"], ["Pereka permainan", "Game designer"]]),
  p("ENTJ", "analyst", ["Komander", "Commander"], ["Pemimpin yang berani menetapkan hala tuju", "The bold leader who sets direction"],
    ["Kamu cepat melihat apa yang perlu dilakukan dan suka menggerakkan pasukan untuk mencapainya.", "You quickly see what needs to be done and like moving a team to achieve it."],
    [["Tegas", "Decisive"], ["Yakin", "Confident"], ["Tersusun", "Organised"], ["Bercita-cita", "Ambitious"]],
    [["Memimpin pasukan", "Leading teams"], ["Menetapkan matlamat", "Setting goals"], ["Membuat keputusan pantas", "Making quick decisions"]],
    [["Tugasan berasaskan matlamat", "Goal-based tasks"], ["Perbahasan dan pembentangan", "Debates and presentations"], ["Peranan ketua dalam projek", "Leadership roles in projects"]],
    [["Mendengar pandangan ahli kumpulan", "Listening to teammates' views"], ["Meraikan proses, bukan hanya keputusan", "Valuing the process, not only results"]],
    [["Pengurus projek", "Project manager"], ["Usahawan", "Entrepreneur"], ["Peguam", "Lawyer"], ["Jurutera pengurusan", "Engineering manager"]]),
  p("ENTP", "analyst", ["Pendebat", "Debater"], ["Pencetus idea yang suka mencabar", "The spark who loves a challenge"],
    ["Kamu petah, cepat berfikir dan suka melihat sesuatu isu dari pelbagai sudut.", "You are quick-witted and love looking at an issue from many angles."],
    [["Petah", "Quick-witted"], ["Inovatif", "Innovative"], ["Bertenaga", "Energetic"], ["Berani mencuba", "Daring"]],
    [["Menjana idea baharu", "Generating new ideas"], ["Berhujah dengan yakin", "Arguing a case confidently"], ["Menyesuaikan diri dengan cepat", "Adapting quickly"]],
    [["Sumbang saran berkumpulan", "Group brainstorming"], ["Kajian kes dan debat", "Case studies and debates"], ["Projek yang pelbagai", "Varied projects"]],
    [["Fokus pada satu tugasan hingga siap", "Sticking with one task until done"], ["Menjaga perasaan semasa berhujah", "Minding feelings while debating"]],
    [["Usahawan teknologi", "Tech entrepreneur"], ["Pakar pemasaran", "Marketing specialist"], ["Perunding", "Consultant"], ["Pereka inovasi", "Innovation designer"]]),
  p("INFJ", "diplomat", ["Pembela", "Advocate"], ["Pemikir tenang yang berprinsip", "The quiet thinker with principles"],
    ["Kamu memahami orang lain dengan mendalam dan mahu usaha kamu membawa makna kepada masyarakat.", "You understand others deeply and want your efforts to mean something to the community."],
    [["Berwawasan", "Insightful"], ["Prihatin", "Caring"], ["Berprinsip", "Principled"], ["Teliti", "Thoughtful"]],
    [["Memahami perasaan orang", "Understanding people's feelings"], ["Menulis dan merenung", "Writing and reflecting"], ["Merancang dengan teliti", "Planning with care"]],
    [["Pembacaan dan jurnal refleksi", "Reading and reflective journals"], ["Perbincangan kumpulan kecil", "Small-group discussions"], ["Tugasan yang bermakna", "Meaningful assignments"]],
    [["Menjaga masa rehat sendiri", "Protecting your own rest time"], ["Menyuarakan keperluan diri", "Voicing your own needs"]],
    [["Kaunselor", "Counsellor"], ["Penulis", "Writer"], ["Pakar psikologi", "Psychologist"], ["Doktor", "Doctor"]]),
  p("INFP", "diplomat", ["Pendamai", "Mediator"], ["Pemimpi yang penuh empati", "The empathetic dreamer"],
    ["Kamu kaya dengan imaginasi, setia pada nilai diri dan suka mengekspresikan perasaan melalui karya.", "You are rich in imagination, true to your values and like expressing feelings through creative work."],
    [["Imaginatif", "Imaginative"], ["Ikhlas", "Sincere"], ["Lembut hati", "Gentle"], ["Idealistik", "Idealistic"]],
    [["Penulisan kreatif", "Creative writing"], ["Mendengar dengan empati", "Listening with empathy"], ["Melihat kebaikan orang lain", "Seeing the good in others"]],
    [["Belajar melalui cerita", "Learning through stories"], ["Ruang untuk berkarya", "Room to create"], ["Topik yang dekat di hati", "Topics close to your heart"]],
    [["Mengurus tarikh akhir", "Managing deadlines"], ["Menerima teguran dengan tenang", "Taking feedback calmly"]],
    [["Penulis", "Writer"], ["Pereka grafik", "Graphic designer"], ["Guru", "Teacher"], ["Pekerja sosial", "Social worker"]]),
  p("ENFJ", "diplomat", ["Protagonis", "Protagonist"], ["Pemimpin yang menaikkan semangat", "The leader who lifts others up"],
    ["Kamu mudah mesra, pandai memberi dorongan dan gembira melihat rakan berjaya bersama.", "You are warm, good at encouraging others and happy to see friends succeed together."],
    [["Karismatik", "Charismatic"], ["Penyayang", "Warm"], ["Bertanggungjawab", "Responsible"], ["Meyakinkan", "Persuasive"]],
    [["Membimbing rakan", "Mentoring peers"], ["Berkomunikasi dengan jelas", "Communicating clearly"], ["Menyatukan pasukan", "Bringing a team together"]],
    [["Belajar sambil mengajar rakan", "Learning by teaching friends"], ["Kerja berkumpulan", "Group work"], ["Pembentangan lisan", "Oral presentations"]],
    [["Tidak terlalu memikul beban orang", "Not carrying everyone's burdens"], ["Membuat keputusan untuk diri sendiri", "Making decisions for yourself"]],
    [["Guru", "Teacher"], ["Pengurus sumber manusia", "HR manager"], ["Pegawai perhubungan awam", "Public relations officer"], ["Pemimpin NGO", "NGO leader"]]),
  p("ENFP", "diplomat", ["Juru Kempen", "Campaigner"], ["Pembawa semangat yang ceria", "The cheerful spirit-bringer"],
    ["Kamu penuh idea, mudah teruja dan pandai menghubungkan orang dengan peluang baharu.", "You are full of ideas, easily excited and good at connecting people with new opportunities."],
    [["Bersemangat", "Enthusiastic"], ["Kreatif", "Creative"], ["Peramah", "Friendly"], ["Optimis", "Optimistic"]],
    [["Memberi inspirasi", "Inspiring others"], ["Berfikir di luar kotak", "Thinking outside the box"], ["Membina hubungan", "Building relationships"]],
    [["Aktiviti interaktif", "Interactive activities"], ["Projek kreatif berkumpulan", "Creative group projects"], ["Kepelbagaian tugasan", "A variety of tasks"]],
    [["Menyusun keutamaan", "Setting priorities"], ["Menyiapkan apa yang dimulakan", "Finishing what you start"]],
    [["Pencipta kandungan", "Content creator"], ["Pakar pemasaran", "Marketer"], ["Pengacara", "Host"], ["Usahawan sosial", "Social entrepreneur"]]),
  p("ISTJ", "sentinel", ["Ahli Logistik", "Logistician"], ["Pelaksana yang teliti dan boleh diharap", "The careful, dependable doer"],
    ["Kamu berpegang pada janji, menghargai peraturan yang jelas dan menyiapkan kerja dengan kemas.", "You keep your word, value clear rules and complete work neatly."],
    [["Teliti", "Thorough"], ["Berdisiplin", "Disciplined"], ["Jujur", "Honest"], ["Praktikal", "Practical"]],
    [["Mengurus masa", "Managing time"], ["Ketepatan fakta", "Accuracy with facts"], ["Konsisten", "Consistency"]],
    [["Arahan langkah demi langkah", "Step-by-step instructions"], ["Jadual belajar tetap", "A fixed study timetable"], ["Latih tubi dan ulang kaji", "Drills and revision"]],
    [["Mencuba kaedah baharu", "Trying new methods"], ["Lebih terbuka kepada perubahan", "Being more open to change"]],
    [["Akauntan", "Accountant"], ["Juruaudit", "Auditor"], ["Jurutera awam", "Civil engineer"], ["Pegawai tadbir", "Administrative officer"]]),
  p("ISFJ", "sentinel", ["Pelindung", "Defender"], ["Penjaga yang setia dan prihatin", "The loyal, caring guardian"],
    ["Kamu peka terhadap keperluan orang sekeliling dan sanggup berusaha senyap-senyap untuk membantu.", "You notice what people around you need and quietly work hard to help."],
    [["Penyabar", "Patient"], ["Setia", "Loyal"], ["Rajin", "Hardworking"], ["Bertimbang rasa", "Considerate"]],
    [["Menjaga orang lain", "Caring for others"], ["Ingatan terhadap butiran", "Remembering details"], ["Bekerja dengan tekun", "Working steadily"]],
    [["Contoh praktikal", "Practical examples"], ["Suasana tenang dan menyokong", "A calm, supportive setting"], ["Nota yang tersusun", "Well-organised notes"]],
    [["Berani menyuarakan pendapat", "Speaking up with your opinion"], ["Mengiktiraf pencapaian sendiri", "Recognising your own achievements"]],
    [["Jururawat", "Nurse"], ["Guru prasekolah", "Preschool teacher"], ["Ahli farmasi", "Pharmacist"], ["Pustakawan", "Librarian"]]),
  p("ESTJ", "sentinel", ["Eksekutif", "Executive"], ["Pengurus yang cekap dan tegas", "The efficient, firm organiser"],
    ["Kamu suka keadaan yang teratur, pandai mengagihkan tugas dan memastikan kerja berjalan lancar.", "You like order, are good at assigning tasks and make sure work runs smoothly."],
    [["Cekap", "Efficient"], ["Tegas", "Firm"], ["Teratur", "Orderly"], ["Bertanggungjawab", "Accountable"]],
    [["Mengurus projek", "Managing projects"], ["Mengikut perancangan", "Following a plan"], ["Memimpin dengan jelas", "Leading with clarity"]],
    [["Matlamat dan rubrik yang jelas", "Clear goals and rubrics"], ["Senarai semak tugasan", "Task checklists"], ["Peranan ketua kumpulan", "Group-leader roles"]],
    [["Lebih fleksibel dengan idea baharu", "Being flexible with new ideas"], ["Memberi ruang kepada pandangan berbeza", "Making room for different views"]],
    [["Pengurus perniagaan", "Business manager"], ["Pegawai bank", "Bank officer"], ["Pegawai polis / tentera", "Police / military officer"], ["Pengurus operasi", "Operations manager"]]),
  p("ESFJ", "sentinel", ["Konsul", "Consul"], ["Rakan yang mesra dan suka membantu", "The warm friend who loves to help"],
    ["Kamu suka menjaga hubungan baik, peka terhadap suasana dan seronok meraikan orang lain.", "You like keeping good relationships, read the mood well and enjoy celebrating others."],
    [["Mesra", "Sociable"], ["Pemurah", "Generous"], ["Bekerjasama", "Cooperative"], ["Prihatin", "Attentive"]],
    [["Bekerja dalam pasukan", "Teamwork"], ["Menganjurkan aktiviti", "Organising activities"], ["Menyokong rakan", "Supporting friends"]],
    [["Belajar berkumpulan", "Group study"], ["Maklum balas yang membina", "Encouraging feedback"], ["Aktiviti yang berstruktur", "Structured activities"]],
    [["Tidak terlalu risau pandangan orang", "Worrying less about what others think"], ["Belajar berkata tidak", "Learning to say no"]],
    [["Guru", "Teacher"], ["Pegawai perhubungan pelanggan", "Customer relations officer"], ["Perancang acara", "Event planner"], ["Pegawai kesihatan", "Healthcare officer"]]),
  p("ISTP", "explorer", ["Virtuoso", "Virtuoso"], ["Tukang yang tenang dan cekap", "The calm, skilful maker"],
    ["Kamu belajar paling baik dengan tangan sendiri dan tenang menyelesaikan masalah apabila sesuatu rosak.", "You learn best with your own hands and stay calm fixing things when they break."],
    [["Praktikal", "Practical"], ["Tenang", "Calm"], ["Berdikari", "Self-reliant"], ["Pemerhati", "Observant"]],
    [["Kemahiran teknikal", "Technical skills"], ["Menyelesaikan masalah segera", "Solving problems on the spot"], ["Menggunakan alatan", "Using tools"]],
    [["Amali dan bengkel", "Practicals and workshops"], ["Membuka dan memasang semula", "Taking apart and rebuilding"], ["Tugasan ringkas dan jelas", "Short, clear tasks"]],
    [["Merancang lebih awal", "Planning further ahead"], ["Berkongsi apa yang difikirkan", "Sharing what you are thinking"]],
    [["Jurutera mekanikal", "Mechanical engineer"], ["Juruteknik", "Technician"], ["Juruterbang", "Pilot"], ["Pakar forensik", "Forensic specialist"]]),
  p("ISFP", "explorer", ["Pengembara", "Adventurer"], ["Seniman yang lembut dan bebas", "The gentle, free-spirited artist"],
    ["Kamu menghargai keindahan, suka mencuba perkara baharu dan menunjukkan diri melalui karya, bukan kata-kata.", "You appreciate beauty, like trying new things and show who you are through what you make rather than words."],
    [["Artistik", "Artistic"], ["Peka", "Sensitive"], ["Fleksibel", "Flexible"], ["Rendah diri", "Humble"]],
    [["Mereka bentuk dan berkarya", "Designing and creating"], ["Peka pada warna dan bentuk", "A good eye for colour and form"], ["Menyesuaikan diri", "Adapting easily"]],
    [["Projek seni dan reka bentuk", "Art and design projects"], ["Belajar melalui pengalaman", "Learning through experience"], ["Kebebasan memilih cara", "Freedom to choose your approach"]],
    [["Merancang matlamat jangka panjang", "Planning long-term goals"], ["Mempertahankan idea sendiri", "Standing up for your ideas"]],
    [["Pereka fesyen", "Fashion designer"], ["Jurugambar", "Photographer"], ["Pereka dalaman", "Interior designer"], ["Cef", "Chef"]]),
  p("ESTP", "explorer", ["Usahawan", "Entrepreneur"], ["Pengambil peluang yang berani", "The bold opportunity-taker"],
    ["Kamu pantas bertindak, suka cabaran dan pandai membaca situasi di hadapan mata.", "You act fast, love a challenge and read the situation in front of you well."],
    [["Berani", "Bold"], ["Lincah", "Agile"], ["Realistik", "Realistic"], ["Meyakinkan", "Persuasive"]],
    [["Bertindak pantas", "Acting quickly"], ["Berunding", "Negotiating"], ["Tenang di bawah tekanan", "Staying cool under pressure"]],
    [["Pertandingan dan simulasi", "Competitions and simulations"], ["Aktiviti fizikal dan amali", "Physical and hands-on activities"], ["Cabaran dunia sebenar", "Real-world challenges"]],
    [["Berfikir kesan jangka panjang", "Thinking about long-term effects"], ["Bersabar dengan tugasan teori", "Patience with theory work"]],
    [["Usahawan", "Entrepreneur"], ["Eksekutif jualan", "Sales executive"], ["Atlet / jurulatih", "Athlete / coach"], ["Pegawai bomba", "Firefighter"]]),
  p("ESFP", "explorer", ["Penghibur", "Entertainer"], ["Penyeri suasana yang ceria", "The cheerful life of the room"],
    ["Kamu menghidupkan suasana, suka membuat orang tersenyum dan belajar dengan baik melalui pengalaman.", "You light up the room, love making people smile and learn well through experience."],
    [["Ceria", "Cheerful"], ["Spontan", "Spontaneous"], ["Peramah", "Outgoing"], ["Ekspresif", "Expressive"]],
    [["Persembahan dan pentas", "Performing on stage"], ["Menceriakan pasukan", "Lifting team spirit"], ["Bergaul dengan semua orang", "Getting along with everyone"]],
    [["Lakonan dan main peranan", "Drama and role-play"], ["Belajar sambil bergerak", "Learning while moving"], ["Kerja berkumpulan yang meriah", "Lively group work"]],
    [["Fokus semasa ulang kaji", "Staying focused when revising"], ["Merancang perbelanjaan dan masa", "Planning money and time"]],
    [["Pelakon / penyanyi", "Actor / singer"], ["Pengacara TV", "TV host"], ["Pegawai pelancongan", "Tourism officer"], ["Pengurus acara", "Event manager"]]),
];

export const personalityByCode = (code: string): Personality | undefined =>
  PERSONALITIES.find((x) => x.code === code);
export const familyById = (id: FamilyId): Family => FAMILIES.find((f) => f.id === id) as Family;
