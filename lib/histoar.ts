import type { IconName } from "@/components/icons";
import { asset } from "@/lib/utils";

export type GalleryItem = {
  id: string;
  tab: string;
  src: string;
  alt: string;
  caption: string;
  location: string;
};

export type Feature = {
  index: string;
  icon: IconName;
  title: string;
  body: string;
};

export type MetaItem = {
  label: string;
  value: string;
};

export const histoar = {
  id: "histoar",
  number: "01",
  name: "HistoAR",
  kicker: "Ekshibit 01 / 03 · WebAR",
  lede: "Arsip prasejarah Indonesia yang bisa dipindai, diputar, dan didengar, langsung dari browser.",
  body: "Siswa mengarahkan kamera ke marker cetak, lalu model 3D fosil, alat batu, dan diorama kehidupan purba muncul di dunia nyata. Setiap model membawa narasi audio dan teks; setiap materi ditutup kuis. HistoAI menjawab pertanyaan, tetapi hanya dari isi HistoAR.",
  year: "2026",
  status: "Live",
  url: "https://histoar.com",
  urlLabel: "Buka histoar.com",
  meta: [
    { label: "Tahun", value: "2026" },
    { label: "Status", value: "Live" },
    { label: "Peran", value: "Pengembang" },
    { label: "Kolaborasi", value: "Prof. Dr. Wawan Darmawan, S.Pd., M.Hum." },
  ] satisfies MetaItem[],
  features: [
    {
      index: "01",
      icon: "scan",
      title: "Pindai & jelajahi",
      body: "Marker cetak memunculkan model 3D lewat kamera. Tanpa aplikasi tambahan, cukup browser.",
    },
    {
      index: "02",
      icon: "layers",
      title: "Empat belas materi",
      body: "Dari periodisasi geologi sampai Homo sapiens, tersusun seperti lapisan tanah.",
    },
    {
      index: "03",
      icon: "wave",
      title: "Narasi & kuis",
      body: "Setiap objek punya audio dan teks; kuis per materi menutup alur belajar.",
    },
  ] satisfies Feature[],
  gallery: [
    {
      id: "beranda",
      tab: "Beranda",
      src: asset("/images/histoar/home.webp"),
      alt: "Beranda HistoAR: judul “Sejarah yang bisa kamu bongkar sendiri” dengan spesimen Meganthropus Paleojavanicus.",
      caption: "Beranda menempatkan satu spesimen di depan; judulnya mengajak siswa membongkar sejarah sendiri.",
      location: "histoar.com",
    },
    {
      id: "materi",
      tab: "Materi",
      src: asset("/images/histoar/materi.webp"),
      alt: "Halaman katalog materi HistoAR berisi kartu-kartu materi yang tersusun seperti lapisan tanah.",
      caption: "Katalog materi dibaca sebagai peta lapisan: praaksara, periodisasi, lalu kehidupan purba.",
      location: "histoar.com/materi",
    },
    {
      id: "histoai",
      tab: "HistoAI",
      src: asset("/images/histoar/histoai.webp"),
      alt: "Antarmuka HistoAI, pemandu AI HistoAR, dengan contoh pertanyaan dan kolom percakapan.",
      caption: "HistoAI membatasi jawabannya pada materi kelas 10 yang ada di dalam HistoAR.",
      location: "histoar.com/#ai",
    },
  ] satisfies GalleryItem[],
  phone: {
    src: asset("/images/histoar/home-mobile.webp"),
    alt: "Tampilan ponsel beranda HistoAR dengan judul besar dan tombol Mulai Pengalaman.",
    width: 390,
    height: 844,
  },
  stats: [
    { value: "14", label: "Materi" },
    { value: "45", label: "Model 3D" },
    { value: "72", label: "Narasi audio" },
    { value: "10", label: "Soal kuis akhir" },
  ],
  stack: [
    "React 19",
    "TypeScript",
    "TanStack Start",
    "A-Frame",
    "MindAR",
    "three.js",
    "Tailwind CSS",
    "Blender",
    "HistoAI",
  ],
  note: "Tangkapan layar diambil dari histoar.com.",
} as const;
