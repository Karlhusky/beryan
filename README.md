# Portofolio — R. Beryan Sya'banna

Situs portofolio statis milik **R. Beryan Sya'banna**, pengembang media pembelajaran, yang menampilkan tiga studi kasus: **HistoAR** (WebAR arsip prasejarah Indonesia, live di [histoar.com](https://histoar.com), dikembangkan bersama Prof. Dr. Wawan Darmawan, S.Pd., M.Hum.), **HisToSky** (LMS pembelajaran sejarah dengan model CIRC, proyek individu untuk skripsi), dan **AR x VR Sejarah Indonesia** (AR, 3D viewer, dan tur 360° objek sejarah Indonesia, live di [ar-tester.vercel.app](https://ar-tester.vercel.app), karya Tim IT Pendidikan Sejarah 22 UPI).

Dibangun dengan Next.js 16 (App Router, `output: "export"`), React 19, dan TypeScript strict. Seluruh konten dan tampilan ditulis dalam file `.ts` / `.tsx` + satu `app/globals.css`; tidak ada file HTML statis yang ditulis tangan.

## Menjalankan

```bash
npm install
npm run dev        # pengembangan di http://localhost:3000
npm run build      # ekspor statis ke folder out/
npm run preview    # menyajikan out/ (butuh koneksi untuk mengunduh `serve`)
npm run typecheck  # tsc --noEmit
npm run test:e2e   # uji asap Playwright terhadap situs di URL (default http://127.0.0.1:4173)
```

Untuk `test:e2e`, jalankan `npm run build`, sajikan `out/` di port 4173 (`npm run preview -- -l 4173` atau `python -m http.server 4173 --bind 127.0.0.1 --directory out`), lalu jalankan di terminal lain:

```powershell
$env:URL="http://127.0.0.1:4173/"; npm run test:e2e
```

Playwright membutuhkan Chromium: `npx playwright install chromium`.

## Struktur

```
app/
  layout.tsx        font (Fraunces, Public Sans, IBM Plex Mono), metadata, OG/Twitter
  page.tsx          komposisi halaman + JSON-LD
  globals.css       seluruh sistem desain, animasi, dan breakpoint
components/
  site-header.tsx   header + menu ponsel
  hero.tsx          hero + tiga plate spesimen
  index-section.tsx indeks tiga karya
  histoar-section.tsx  vitrin gelap + galeri tab 5 layar + plate ponsel
  histosky-section.tsx penjelajah 3 siklus × 8 tahap CIRC
  artester-section.tsx vitrin malam AR x VR + galeri tab 6 layar + ledger 10 marker
  about-section.tsx tentang + kartu katalog
  site-footer.tsx   footer
  icons.tsx         ikon SVG inline
  reveal-observer.tsx  reveal saat menggulir (IntersectionObserver)
lib/
  site.ts           identitas, hero, indeks, tentang, footer
  histoar.ts        salinan, fitur, meta, galeri, statistik, stack
  histosky.ts       salinan, 8 tahap CIRC, 3 siklus, pemetaan gambar
  artester.ts       salinan, fitur, meta, galeri, koleksi 10 marker, statistik, stack
  utils.ts          helper (cn, revealDelay, basePath, asset)
tests/smoke.mjs     uji asap Playwright (interaksi, overflow, reduced motion)
.github/workflows/deploy.yml  build + deploy otomatis ke GitHub Pages
public/images/      tangkapan layar WebP HistoAR, HisToSky & AR x VR
public/og.png       gambar pratinjau sosial 1200×630
public/icon.png     favicon 64×64 "RB"
```

Aset di `public/` selalu dirujuk lewat `asset("/images/...")` agar otomatis mendapat prefix `NEXT_PUBLIC_BASE_PATH` saat di-deploy ke sub-path (GitHub Pages).

## Mengubah konten

Semua teks dan data ada di `lib/`, bukan di dalam komponen:

- `lib/site.ts` — identitas, positioning pengembang media pembelajaran, hero, fakta, kartu katalog, prinsip, footer.
- `lib/histoar.ts` — kicker, lede, isi, meta (termasuk baris kolaborasi), 4 fitur, 5 item galeri (tab, caption, URL), data ponsel, statistik, stack, catatan.
- `lib/histosky.ts` — kicker, lede, isi, meta, statistik, stack, 8 tahap CIRC (label + deskripsi), 3 siklus, dan fungsi `stageImage()` yang memetakan siklus/tahap ke `/images/histosky/s{n}-lkd{m}.webp`.
- `lib/artester.ts` — kicker, lede, isi, meta (Tim IT Pendidikan Sejarah 22, UPI), 4 fitur, 6 item galeri (tab, caption, URL live), koleksi 10 marker (barcode, era, jenis), data ponsel, statistik, stack, tautan live & repo GitHub.

Konten beranda adalah **portofolio pengembangan media pembelajaran dengan studi kasus dari bidang pendidikan sejarah**; perbarui angka, status, atau fitur bila layanan berubah.

## Catatan konten & publikasi

Informasi berikut sudah dikonfirmasi pemilik situs:

- **Peran:** pengembang media pembelajaran digital. HistoAR dikembangkan bersama **Prof. Dr. Wawan Darmawan, S.Pd., M.Hum.**; HisToSky adalah proyek individu untuk **skripsi** sekaligus media pembelajaran CIRC (LMS). AR x VR Sejarah Indonesia dikreditkan ke **Tim IT Pendidikan Sejarah 22, UPI**, dengan seluruh pengerjaan (konten, aset, AR, VR, antarmuka) ditangani sendiri.
- **Kontak:** `bbull044@gmail.com` — tampil di tombol email footer, baris Kontak pada kartu katalog, dan JSON-LD. Diatur lewat `site.contact.email` di `lib/site.ts`.
- **Angka & status:** HistoAR `Live` (14 materi, 45 model 3D, 72 narasi audio, 10 soal kuis akhir); HisToSky `Proyek skripsi` (3 siklus × 8 tahap CIRC); AR x VR `Live` (10 objek, 10 marker, 8 model 3D, 2 tur 360°).
- **Izin gambar:** penulis adalah peneliti; tangkapan layar HisToSky boleh ditampilkan. Tetap jangan menambahkan tangkapan layar yang memuat nama atau nilai siswa. Tangkapan layar AR x VR diambil dari situs live `ar-tester.vercel.app`.

## Deployment — GitHub Pages

Situs ini online di **https://karlhusky.github.io/beryan/** lewat GitHub Pages (repo `Karlhusky/beryan`, publik).

- **Otomatis:** setiap `git push` ke `main` memicu `.github/workflows/deploy.yml` (build `out/` → unggah artefak → deploy). Bisa juga dijalankan manual dari tab **Actions**.
- **Sekali setting:** di repo GitHub buka **Settings → Pages → Build and deployment → Source: GitHub Actions**.
- **Variabel build di workflow:**
  - `NEXT_PUBLIC_SITE_URL=https://karlhusky.github.io/beryan` → `og:image` dan metadata absolut.
  - `NEXT_PUBLIC_BASE_PATH=/beryan` → `basePath` Next + prefix aset di `public/` (lewat helper `asset()` di `lib/utils.ts`).

Tanpa kedua variabel itu (mis. `npm run dev` / `npm run build` lokal), situs berjalan di root `/` seperti biasa.

### Build lokal untuk meniru GitHub Pages

```powershell
$env:NEXT_PUBLIC_SITE_URL="https://karlhusky.github.io/beryan"
$env:NEXT_PUBLIC_BASE_PATH="/beryan"
npm run build
```

Hasil di `out/` harus disajikan di bawah subfolder `/beryan/` (bukan root). Setelah selesai, hapus kedua env tersebut bila ingin kembali ke build root lokal.

### Hosting statis lain

`npm run build` juga menghasilkan situs statis di `out/` yang bisa diunggah ke Netlify, Vercel, Cloudflare Pages, atau Nginx. Untuk domain sendiri di root, cukup set `NEXT_PUBLIC_SITE_URL` tanpa `NEXT_PUBLIC_BASE_PATH`.

- Semua rute berupa `/` (`trailingSlash: true`).
- Folder `out/`, `.next/`, `node_modules/`, dan file internal (`AUDIT.md`, `AGENTS.md`, `.claude/`, `.opencode/`) tidak ikut ke repo publik — sudah ada di `.gitignore`.

## Aset

- `public/images/histoar/` — 11 gambar WebP (1440×900, ponsel 390×844) dari tangkapan layar langsung histoar.com. Yang dirujuk UI: `home`, `pengalaman`, `materi`, `kuis`, `histoai`, dan `home-mobile`; sisanya cadangan.
- `public/images/histosky/` — 24 gambar WebP 1600×608 (`s1-lkd1.webp` … `s3-lkd8.webp`).
- `public/images/artester/` — 7 gambar WebP dari ar-tester.vercel.app: `home`, `objek`, `ar-viewer`, `viewer-3d`, `tour-borobudur`, `tour-prambanan` (1440×900), dan `home-mobile` (420×909).
- `public/og.png` — 1200×630.
- `public/icon.png` — favicon 64×64.

Font diambil saat build lewat `next/font/google` dan di-host sendiri oleh Next di `out/` (tidak ada permintaan ke Google saat runtime).
