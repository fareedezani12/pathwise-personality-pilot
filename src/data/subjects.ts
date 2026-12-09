import type { B, SubjectId } from "@/lib/types";

export const SUBJECTS: { id: SubjectId; name: B; short: string; optional?: true }[] = [
  { id: "bm", name: ["Bahasa Melayu", "Bahasa Melayu"], short: "BM" },
  { id: "bi", name: ["Bahasa Inggeris", "English"], short: "BI" },
  { id: "math", name: ["Matematik", "Mathematics"], short: "MAT" },
  { id: "sci", name: ["Sains", "Science"], short: "SN" },
  { id: "sej", name: ["Sejarah", "History"], short: "SEJ" },
  { id: "geo", name: ["Geografi", "Geography"], short: "GEO" },
  { id: "rbt", name: ["Reka Bentuk dan Teknologi", "Design and Technology (RBT)"], short: "RBT" },
  { id: "ask", name: ["Asas Sains Komputer", "Basic Computer Science (ASK)"], short: "ASK", optional: true },
  { id: "pim", name: ["Pendidikan Islam / Moral", "Islamic / Moral Education"], short: "PI/PM" },
];

export const subjectName = (id: SubjectId): B =>
  (SUBJECTS.find((s) => s.id === id) as (typeof SUBJECTS)[number]).name;
