import { asset } from "@/lib/utils";

export type CycleId = "s1" | "s2" | "s3";

export type Stage = {
  n: number;
  label: string;
  description: string;
};

export type Cycle = {
  id: CycleId;
  number: string;
  label: string;
  topic: string;
  short: string;
};

export const histosky = {
  id: "histosky",
  number: "02",
  name: "HisToSky",
  kicker: "Ekshibit 02 / 02 · LMS",
  lede: "Platform pembelajaran sejarah yang menerjemahkan model CIRC menjadi alur digital bagi guru dan siswa.",
  body: "HisToSky dikembangkan secara mandiri sebagai proyek skripsi untuk mendukung pembelajaran sejarah dengan model CIRC. Guru dapat mengelola materi, kelompok, tes, dan rekap nilai, sementara siswa mengikuti proses membaca, berdiskusi, menulis, hingga mempresentasikan hasil. Alur ini diterapkan dalam tiga siklus penelitian tindakan kelas.",
  year: "2026",
  status: "Proyek skripsi",
  meta: [
    { label: "Tahun", value: "2026" },
    { label: "Status", value: "Proyek skripsi" },
    { label: "Peran", value: "Fullstack developer · individu" },
    { label: "Konteks", value: "Penelitian tindakan kelas" },
  ],
  stats: [
    { value: "08", label: "Tahap CIRC" },
    { value: "03", label: "Siklus PTK" },
    { value: "02", label: "Peran pengguna" },
    { value: "01", label: "Proyek individu" },
  ],
  stack: [
    "React 19",
    "TypeScript",
    "TanStack Start",
    "Supabase",
    "TipTap",
    "Tailwind CSS",
  ],
  note: "Dokumentasi penelitian tiga siklus. Tangkapan layar menampilkan antarmuka guru; nama siswa tidak ditampilkan.",
} as const;

export const stages: Stage[] = [
  {
    n: 1,
    label: "Pembentukan Kelompok Belajar",
    description:
      "Guru membagi peserta didik ke dalam kelompok heterogen dan menjelaskan alur CIRC yang akan dijalani.",
  },
  {
    n: 2,
    label: "Pemberian Teks Bacaan",
    description:
      "Setiap kelompok menerima teks bacaan sesuai topik siklus untuk dibaca dan dipahami bersama.",
  },
  {
    n: 3,
    label: "Membaca dan Memahami Teks",
    description:
      "Siswa membaca teks, menandai gagasan penting, lalu menyiapkan bahan diskusi kelompok.",
  },
  {
    n: 4,
    label: "Diskusi Isi Bacaan",
    description:
      "Kelompok membahas isi bacaan dan menyusun pemahaman bersama sebelum menulis.",
  },
  {
    n: 5,
    label: "Menulis Tanggapan",
    description:
      "Setiap siswa menuliskan tanggapan terhadap teks dan hasil diskusi kelompoknya.",
  },
  {
    n: 6,
    label: "Presentasi Hasil Kelompok",
    description:
      "Kelompok menyajikan hasil bacaan dan diskusi di depan kelas untuk ditanggapi.",
  },
  {
    n: 7,
    label: "Evaluasi Pembelajaran",
    description:
      "Guru dan siswa mengevaluasi jalannya diskusi serta kualitas argumen tiap kelompok.",
  },
  {
    n: 8,
    label: "Penghargaan Kelompok",
    description:
      "Guru memberi apresiasi kepada kelompok dengan kerja sama dan argumen terbaik.",
  },
];

export const cycles: Cycle[] = [
  {
    id: "s1",
    number: "01",
    label: "Siklus 01",
    topic: "Jalur Rempah & Interkoneksi Nusantara",
    short: "Jalur Rempah",
  },
  {
    id: "s2",
    number: "02",
    label: "Siklus 02",
    topic: "Jatuhnya Konstantinopel",
    short: "Konstantinopel",
  },
  {
    id: "s3",
    number: "03",
    label: "Siklus 03",
    topic: "Saudagar & Penguasa Lokal Nusantara",
    short: "Saudagar Lokal",
  },
];

export function stageImage(cycle: CycleId, stage: number): string {
  return asset(`/images/histosky/${cycle}-lkd${stage}.webp`);
}

export function stageAlt(cycle: Cycle, stage: Stage): string {
  return `HisToSky, ${cycle.label} (${cycle.topic}), tahap ${stage.n}: ${stage.label}.`;
}
