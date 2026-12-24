import { asset } from "@/lib/utils";

export type NavLink = {
  label: string;
  href: string;
};

export type Fact = {
  value: string;
  label: string;
};

export const site = {
  name: "R. Beryan Sya'banna",
  shortName: "Beryan",
  initials: "RB",
  role: "Media pembelajaran sejarah",
  contact: {
    email: "bbull044@gmail.com",
    github: "https://github.com/Karlhusky",
    linkedin: "https://www.linkedin.com/in/r-beryan-sya-banna-511005206/",
  },
  year: 2026,
  description:
    "Portofolio R. Beryan Sya'banna: HistoAR (WebAR prasejarah Indonesia bersama Prof. Dr. Wawan Darmawan, S.Pd., M.Hum.), HisToSky (LMS CIRC untuk skripsi), dan AR x VR Sejarah Indonesia (AR & tur 360° objek sejarah, Tim IT Pendidikan Sejarah 22 UPI).",
  nav: [
    { label: "HistoAR", href: "#histoar" },
    { label: "HisToSky", href: "#histosky" },
    { label: "AR x VR", href: "#artester" },
    { label: "Tentang", href: "#tentang" },
  ] satisfies NavLink[],
  hero: {
    eyebrow: "Portofolio 2026",
    titleLead: "Tiga cara membawa sejarah",
    titleAccent: "keluar dari buku.",
    role: "Pendidikan Sejarah UPI, lulus Februari 2027. Membangun media pembelajaran sejarah interaktif.",
    lede: "HistoAR menghadirkan prasejarah Indonesia lewat augmented reality. HisToSky menata pembelajaran CIRC menjadi sistem untuk guru dan siswa. AR x VR Sejarah Indonesia membawa sepuluh objek purba ke kamera dan tur 360° candi. Tiga karya, satu benang: sejarah yang tidak berhenti di halaman.",
    primaryCta: { label: "Jelajahi karya", href: "#histoar" },
    secondaryCta: { label: "Kunjungi HistoAR", href: "https://histoar.com" },
    plates: [
      {
        src: asset("/images/histoar/home.webp"),
        width: 1440,
        height: 900,
        alt: "Beranda HistoAR menampilkan judul besar dan model 3D Meganthropus Paleojavanicus.",
        plate: "Plate 01",
        title: "HistoAR",
        caption: "Beranda · arsip prasejarah Indonesia",
      },
      {
        src: asset("/images/histosky/s1-lkd6.webp"),
        width: 1600,
        height: 608,
        alt: "Antarmuka HisToSky panel guru pada tahap presentasi hasil kelompok.",
        plate: "Plate 02",
        title: "HisToSky",
        caption: "Panel guru · presentasi hasil kelompok",
      },
      {
        src: asset("/images/artester/home.webp"),
        width: 1440,
        height: 900,
        alt: "Beranda AR x VR Sejarah Indonesia dengan gambar manusia purba yang memindai marker QR.",
        plate: "Plate 03",
        title: "AR x VR",
        caption: "Sejarah Indonesia · AR & tur 360°",
      },
    ],
  },
  resume: [
    {
      title: "Pendidikan",
      items: [
        "Pendidikan Sejarah, FPIPS, Universitas Pendidikan Indonesia (2022–Februari 2027)",
        "SMAN 1 Ciawi Tasikmalaya (lulus 2022)",
      ],
    },
    {
      title: "Organisasi",
      items: [
        "Ikatan Mahasiswa Tasik (IMT) UPI (2023–2024)",
        "Ikatan Remaja Masjid (IREMA) (2020–2025)",
      ],
    },
    {
      title: "Cara kerja",
      items: [
        "Kerja sama tim",
        "Pemecahan masalah yang terstruktur",
        "Perencanaan yang detail",
        "Menimbang opsi dan dampak jangka panjang sebelum memutuskan",
      ],
    },
    {
      title: "Keahlian",
      items: [
        "Media pembelajaran sejarah",
        "Riset konten sejarah",
        "Pengembangan web (React, TypeScript, Supabase)",
        "AR dan 3D (A-Frame, MindAR, Blender)",
      ],
    },
  ],
  about: {
    eyebrow: "Tentang",
    title: "Sejarah dulu. Teknologi kemudian.",
    paragraphs: [
      "Saya membangun media pembelajaran sejarah.",
      "HistoAR saya kembangkan bersama Prof. Dr. Wawan Darmawan, S.Pd., M.Hum. untuk membawa objek purba ke tangan siswa. HisToSky saya kerjakan sendiri sebagai proyek skripsi dan media pembelajaran: menata cara siswa membaca, berdiskusi, dan menulis lewat alur CIRC. AR x VR Sejarah Indonesia adalah proyek Tim IT Pendidikan Sejarah 22 UPI yang pengerjaan teknisnya saya tangani sendiri. Di ketiganya, pekerjaan saya mencakup riset konten, desain antarmuka, hingga backend dan frontend.",
    ],
    facts: [
      { label: "Fokus", value: "Media pembelajaran sejarah" },
      { label: "Karya", value: "HistoAR, HisToSky & AR x VR" },
      { label: "Konteks", value: "Riset pendidikan sejarah" },
      { label: "Tahun", value: "2026" },
    ],
  },
  footer: {
    title: "Sejarah yang baik selalu mengundang pertanyaan.",
    lede: "Terima kasih sudah melihat tiga karya ini. Untuk diskusi, kolaborasi, atau pertanyaan, silakan kirim email.",
    credit: "© 2026 R. Beryan Sya'banna. Dibangun dengan Next.js, TypeScript, dan sedikit obsesi pada detail.",
    note: "Tangkapan layar HisToSky berasal dari dokumentasi penelitian; nama siswa tidak ditampilkan.",
  },
} as const;
