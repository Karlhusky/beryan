import { asset } from "@/lib/utils";

export const histosky = {
  id: "histosky",
  number: "02",
  name: "HisToSky",
  url: "https://his-to-skyv2.vercel.app/",
  urlLabel: "Buka LMS HisToSky",
  kicker: "Ekshibit 02 / 03 · LMS",
  lede: "LMS yang mengubah delapan tahap CIRC menjadi alur kelas yang jelas, dari kelompok belajar sampai penghargaan.",
  body: "Dikerjakan individu sebagai proyek skripsi dan media pembelajaran. Guru menyiapkan materi, kelompok, pretest–posttest, dan rekap nilai; siswa membaca, berdiskusi, menulis tanggapan, lalu melihat refleksinya. Tiga siklus penelitian tindakan kelas menjadi kerangka kontennya.",
  year: "2026",
  status: "Proyek skripsi",
  meta: [
    { label: "Tahun", value: "2026" },
    { label: "Status", value: "Proyek skripsi" },
    { label: "Peran", value: "Pengembang · individu" },
    { label: "Konteks", value: "Penelitian tindakan kelas" },
  ],
  shots: [
    { src: asset("/images/histosky/s1-lkd1.webp"), caption: "Pembentukan kelompok belajar" },
    { src: asset("/images/histosky/s2-lkd3.webp"), caption: "Membaca dan memahami teks" },
    { src: asset("/images/histosky/s1-lkd6.webp"), caption: "Presentasi hasil kelompok" },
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

