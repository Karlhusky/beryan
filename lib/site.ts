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
  role: "Pengembang Media Pembelajaran",
  contact: {
    email: "bbull044@gmail.com",
    github: "https://github.com/bbull044-ops",
    linkedin: "https://www.linkedin.com/in/r-beryan-sya-banna-511005206/",
  },
  year: 2026,
  description:
    "Portofolio R. Beryan Sya'banna, pengembang media pembelajaran digital yang memadukan teknologi web, desain interaktif, multimedia, learning management system, augmented reality, dan virtual reality. Menampilkan studi kasus HistoAR, HisToSky, dan AR x VR Sejarah Indonesia.",
  nav: [
    { label: "HistoAR", href: "#histoar" },
    { label: "HisToSky", href: "#histosky" },
    { label: "AR x VR", href: "#artester" },
    { label: "Tentang", href: "#tentang" },
  ] satisfies NavLink[],
  hero: {
    eyebrow: "Portofolio 2026",
    titleLead: "Merancang pengalaman",
    titleAccent: "belajar yang lebih baik.",
    role: "Pengembang Media Pembelajaran · Web Development · Interactive Learning Experience",
    lede: "Saya merancang dan mengembangkan media pembelajaran digital yang menggabungkan teknologi web, desain antarmuka, multimedia, serta pengalaman interaktif. Karya yang ditampilkan berangkat dari proyek pendidikan dan menjadi bukti proses mengubah kebutuhan belajar menjadi produk digital yang dapat digunakan.",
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
      title: "Pengalaman kerja",
      items: [
        "PT Exa Mitra Solusi — Staff, Sales (Februari 2025–Agustus 2025; terakhir aktif bermitra 1 Agustus 2025)",
      ],
    },
    {
      title: "Organisasi",
      items: [
        "Himpunan Mahasiswa Sejarah (HIMAS) — Staff Bidang 5 (AKPRO) (2023–2024)",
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
        "Pengembangan media pembelajaran digital",
        "Desain pengalaman belajar dan UI/UX",
        "Riset dan pengembangan konten edukasi",
        "Pengembangan web (React, TypeScript, Supabase)",
        "AR dan 3D (A-Frame, MindAR, Blender)",
      ],
    },
  ],
  about: {
    eyebrow: "Tentang",
    title: "Teknologi untuk pengalaman belajar.",
    paragraphs: [
      "Saya merancang dan mengembangkan media pembelajaran digital yang membantu proses belajar menjadi lebih interaktif, mudah diakses, dan relevan dengan kebutuhan pengguna.",
      "Fokus saya adalah proses pengembangan dari hulu ke hilir: memahami kebutuhan belajar, menyusun konsep dan alur materi, merancang antarmuka, lalu membangun pengalaman digitalnya. Saya mengeksplorasi web development, learning management system, multimedia interaktif, augmented reality, dan virtual reality. HistoAR, HisToSky, serta AR x VR Sejarah Indonesia merupakan studi kasus dari pengalaman tersebut di bidang pendidikan sejarah. Ke depan, pendekatan dan kemampuan ini dapat diterapkan pada berbagai bidang pembelajaran.",
    ],
    facts: [
      { label: "Fokus", value: "Pengembangan media pembelajaran" },
      { label: "Karya", value: "HistoAR, HisToSky & AR x VR" },
      { label: "Pendekatan", value: "Teknologi & desain interaktif" },
      { label: "Tahun", value: "2026" },
    ],
  },
  footer: {
    title: "Pengalaman belajar yang baik dimulai dari rasa ingin tahu.",
    lede: "Terima kasih sudah melihat portofolio ini. Untuk diskusi, kolaborasi, atau pengembangan media pembelajaran, silakan kirim email.",
    credit: "© 2026 R. Beryan Sya'banna. Dibangun dengan Next.js, TypeScript, dan sedikit obsesi pada detail.",
    note: "Tangkapan layar HisToSky berasal dari dokumentasi penelitian; nama siswa tidak ditampilkan.",
  },
} as const;
