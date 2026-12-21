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
  role: "Fullstack developer · Media pembelajaran sejarah",
  contact: {
    email: "bbull044@gmail.com",
  },
  year: 2026,
  description:
    "Portofolio R. Beryan Sya'banna, fullstack developer: HistoAR (WebAR prasejarah Indonesia bersama Prof. Wawan) dan HisToSky (LMS CIRC untuk skripsi).",
  nav: [
    { label: "Indeks", href: "#indeks" },
    { label: "HistoAR", href: "#histoar" },
    { label: "HisToSky", href: "#histosky" },
    { label: "Tentang", href: "#tentang" },
  ] satisfies NavLink[],
  hero: {
    eyebrow: "Portofolio 2026 · Fullstack developer",
    titleLead: "Dua cara membawa sejarah",
    titleAccent: "keluar dari buku.",
    lede: "HistoAR menghadirkan prasejarah Indonesia lewat augmented reality. HisToSky menata pembelajaran CIRC menjadi sistem yang bisa dijalankan guru dan siswa. Dua karya, satu benang: sejarah yang tidak berhenti di halaman.",
    primaryCta: { label: "Jelajahi karya", href: "#indeks" },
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
    ],
    facts: [
      { value: "02", label: "Karya" },
      { value: "14", label: "Materi AR" },
      { value: "08", label: "Tahap CIRC" },
      { value: "03", label: "Siklus PTK" },
      { value: "2026", label: "Tahun" },
    ] satisfies Fact[],
  },
  index: {
    eyebrow: "Indeks karya",
    title: "Dua ekshibit.",
    lede: "Satu dibangun untuk membawa objek purba ke ruang kelas. Satu lagi untuk menata alur belajar yang bisa diukur.",
    entries: [
      {
        number: "01",
        title: "HistoAR",
        description: "WebAR arsip prasejarah Indonesia",
        meta: "2026 · Live",
        href: "#histoar",
        thumb: asset("/images/histoar/home.webp"),
        thumbAlt: "Pratinjau beranda HistoAR",
      },
      {
        number: "02",
        title: "HisToSky",
        description: "LMS pembelajaran sejarah model CIRC",
        meta: "2026 · Proyek skripsi",
        href: "#histosky",
        thumb: asset("/images/histosky/s2-lkd3.webp"),
        thumbAlt: "Pratinjau halaman materi HisToSky",
      },
    ],
  },
  about: {
    eyebrow: "Tentang",
    title: "Sejarah dulu. Teknologi kemudian.",
    paragraphs: [
      "Saya fullstack developer yang membangun media pembelajaran sejarah.",
      "HistoAR saya kembangkan bersama Prof. Wawan untuk membawa objek purba ke tangan siswa. HisToSky saya kerjakan sendiri sebagai proyek skripsi dan media pembelajaran: menata cara siswa membaca, berdiskusi, dan menulis lewat alur CIRC. Di keduanya, pekerjaan saya mencakup riset konten, desain antarmuka, hingga backend dan frontend.",
    ],
    principles: [
      {
        number: "01",
        title: "Konten sebelum efek",
        body: "Setiap tombol, model, dan teks berangkat dari materi sejarah yang mau dipahami.",
      },
      {
        number: "02",
        title: "Alat harus bisa dipakai",
        body: "Antarmuka dirancang untuk guru dan siswa yang punya waktu terbatas.",
      },
      {
        number: "03",
        title: "Bukti di atas klaim",
        body: "Status live, kode, dan dokumentasi penelitian dibiarkan berbicara sendiri.",
      },
    ],
    facts: [
      { label: "Fokus", value: "Media pembelajaran sejarah" },
      { label: "Karya", value: "HistoAR & HisToSky" },
      { label: "Konteks", value: "Riset pendidikan sejarah" },
      { label: "Tahun", value: "2026" },
    ],
  },
  footer: {
    title: "Sejarah yang baik selalu mengundang pertanyaan.",
    lede: "Terima kasih sudah melihat dua karya ini. Untuk diskusi, kolaborasi, atau pertanyaan, silakan kirim email.",
    credit: "© 2026 R. Beryan Sya'banna. Dibangun dengan Next.js, TypeScript, dan sedikit obsesi pada detail.",
    note: "Tangkapan layar HisToSky berasal dari dokumentasi penelitian; nama siswa tidak ditampilkan.",
  },
} as const;
