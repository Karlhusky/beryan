import type { IconName } from "@/components/icons";
import { asset } from "@/lib/utils";

export type ArTesterFeature = {
  index: string;
  icon: IconName;
  title: string;
  body: string;
};

export type ArTesterGalleryItem = {
  id: string;
  tab: string;
  src: string;
  alt: string;
  caption: string;
  location: string;
};

export type ArTesterCollectionItem = {
  barcode: number;
  name: string;
  era: string;
  kind: string;
};

export type MetaItem = {
  label: string;
  value: string;
};

export const artester = {
  id: "artester",
  number: "03",
  name: "AR x VR Sejarah Indonesia",
  kicker: "Ekshibit 03 / 03 · AR & VR",
  titleLead: "AR",
  titleMark: "x",
  titleRest: "VR",
  subtitle: "Sejarah Indonesia",
  lede: "Sepuluh objek sejarah Indonesia yang muncul dari marker cetak, bisa diputar dalam 3D, dan ditelusuri lewat tur 360° candi.",
  body: "Aplikasi web tanpa install: siswa memindai barcode marker 0–9 lewat kamera ponsel, lalu objek seperti Prasasti Ciaruteun, Homo Erectus, hingga Candi Borobudur muncul di hadapan mereka. Marker 8–9 membuka tur 360° Borobudur dan Prambanan. Dikerjakan dalam Tim IT Pendidikan Sejarah 22 UPI dengan seluruh pengerjaan saya tangani sendiri, dari konten dan aset sampai AR, VR, dan antarmukanya.",
  year: "2025",
  status: "Live",
  url: "https://ar-tester.vercel.app",
  urlLabel: "Buka ar-tester.vercel.app",
  repoUrl: "https://github.com/Siberyanhusky/Ar-Tester",
  repoLabel: "Repo GitHub",
  meta: [
    { label: "Tahun", value: "2025" },
    { label: "Status", value: "Live" },
    { label: "Peran", value: "Fullstack developer" },
    { label: "Tim", value: "Tim IT Pendidikan Sejarah 22, UPI" },
  ] satisfies MetaItem[],
  features: [
    {
      index: "01",
      icon: "scan",
      title: "Pindai marker",
      body: "Sepuluh barcode marker 0–9 dicetak dan dipindai lewat kamera ponsel. Tanpa aplikasi tambahan, cukup browser.",
    },
    {
      index: "02",
      icon: "layers",
      title: "Sepuluh objek",
      body: "Dari Prasasti Ciaruteun, alat batu, dan fosil manusia purba sampai dolmen, menhir, Borobudur, dan Prambanan.",
    },
    {
      index: "03",
      icon: "cube",
      title: "Model 3D",
      body: "Delapan objek punya model GLB yang bisa diputar, di-zoom, dan dipan di 3D Viewer, lengkap dengan mode kualitas rendah.",
    },
    {
      index: "04",
      icon: "compass",
      title: "Tur 360°",
      body: "Borobudur dan Prambanan dijelajahi langsung dari browser: tujuh titik pandang, dari stupa utama sampai halaman candi.",
    },
  ] satisfies ArTesterFeature[],
  gallery: [
    {
      id: "beranda",
      tab: "Beranda",
      src: asset("/images/artester/home.webp"),
      alt: "Beranda AR x VR Sejarah Indonesia: judul aplikasi dan gambar manusia purba yang memindai marker QR.",
      caption: "Halaman depan menempatkan satu ajakan: pindai marker, lalu lihat objek sejarah muncul di depan kamera.",
      location: "ar-tester.vercel.app",
    },
    {
      id: "objek",
      tab: "Objek",
      src: asset("/images/artester/objek.webp"),
      alt: "Daftar Objek Sejarah di AR x VR Sejarah Indonesia: sepuluh kartu objek dengan barcode 0 sampai 9.",
      caption: "Sepuluh objek dalam satu katalog: artefak, fosil, bangunan megalitik, dan dua candi, masing-masing dengan barcode marker.",
      location: "ar-tester.vercel.app/#objek",
    },
    {
      id: "ar",
      tab: "AR Viewer",
      src: asset("/images/artester/ar-viewer.webp"),
      alt: "AR Viewer menampilkan objek Homo Erectus di atas marker barcode beserta kartu informasi dan tombol lihat model 3D.",
      caption: "Kamera membaca marker, objek Homo Erectus muncul di hadapan pengguna, dan kartu informasi menjelaskan periodenya.",
      location: "ar-tester.vercel.app/ar-viewer.html",
    },
    {
      id: "model",
      tab: "3D Viewer",
      src: asset("/images/artester/viewer-3d.webp"),
      alt: "3D Viewer menampilkan model Prasasti Ciaruteun dengan panel detail periode, lokasi, aksara, dan bahasa.",
      caption: "Mode 3D mandiri: model dapat diputar, di-zoom, dan dipan, dengan panel detail di sampingnya.",
      location: "ar-tester.vercel.app/3d-viewer.html",
    },
    {
      id: "borobudur",
      tab: "Borobudur",
      src: asset("/images/artester/tour-borobudur.webp"),
      alt: "Tur 360° Candi Borobudur menampilkan stupa berlubang dengan langit senja.",
      caption: "Tur 360° Borobudur membawa pengunjung berdiri di antara stupa, dari tiga titik pandang.",
      location: "ar-tester.vercel.app/virtual-tour.html?temple=borobudur",
    },
    {
      id: "prambanan",
      tab: "Prambanan",
      src: asset("/images/artester/tour-prambanan.webp"),
      alt: "Tur 360° Candi Prambanan dari udara menampilkan kompleks candi dengan latar senja.",
      caption: "Prambanan dilihat dari udara dan dari halaman tiap candi, dengan empat titik pandang.",
      location: "ar-tester.vercel.app/virtual-tour.html?temple=prambanan",
    },
  ] satisfies ArTesterGalleryItem[],
  collection: [
    {
      barcode: 0,
      name: "Prasasti Ciaruteun",
      era: "Kerajaan Tarumanegara · Abad 5 M",
      kind: "Artefak",
    },
    {
      barcode: 1,
      name: "Kapak Genggam",
      era: "Paleolitikum · 2 juta–200 ribu tahun lalu",
      kind: "Artefak",
    },
    {
      barcode: 2,
      name: "Kapak Lonjong",
      era: "Neolitikum · 3000–1500 SM",
      kind: "Artefak",
    },
    {
      barcode: 3,
      name: "Homo Erectus",
      era: "Pleistosen Tengah · 1,5 juta–300 ribu tahun lalu",
      kind: "Fosil",
    },
    {
      barcode: 4,
      name: "Meganthropus Paleojavanicus",
      era: "Pleistosen Awal · 1–2 juta tahun lalu",
      kind: "Fosil",
    },
    {
      barcode: 5,
      name: "Dolmen",
      era: "Megalitikum · 2000 SM–500 M",
      kind: "Struktur",
    },
    {
      barcode: 6,
      name: "Kjokkenmoddinger",
      era: "Mesolitikum · 10.000–3000 SM",
      kind: "Struktur",
    },
    {
      barcode: 7,
      name: "Menhir",
      era: "Megalitikum · 2000 SM–500 M",
      kind: "Struktur",
    },
    {
      barcode: 8,
      name: "Candi Borobudur",
      era: "Dinasti Syailendra · 780–830 M",
      kind: "Tur 360°",
    },
    {
      barcode: 9,
      name: "Candi Prambanan",
      era: "Kerajaan Mataram Kuno · 856 M",
      kind: "Tur 360°",
    },
  ] satisfies ArTesterCollectionItem[],
  phone: {
    src: asset("/images/artester/home-mobile.webp"),
    alt: "Tampilan ponsel beranda AR x VR Sejarah Indonesia dengan judul aplikasi dan tombol Mulai AR x VR Experience.",
    width: 420,
    height: 909,
  },
  stats: [
    { value: "10", label: "Objek sejarah" },
    { value: "10", label: "Marker AR" },
    { value: "08", label: "Model 3D" },
    { value: "02", label: "Tur 360°" },
  ],
  stack: ["HTML", "CSS", "JavaScript", "A-Frame", "AR.js", "Three.js", "Pannellum", "GLB / glTF"],
  note: "Tangkapan layar diambil dari ar-tester.vercel.app · karya Tim IT Pendidikan Sejarah 22, UPI.",
} as const;
