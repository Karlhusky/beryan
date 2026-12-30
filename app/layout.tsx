import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, Public_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { asset } from "@/lib/utils";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  style: ["normal", "italic"],
});

const body = Public_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const ogImage = new URL(asset("/og.png"), siteUrl).toString();

const title = `${site.name} — Portofolio Pengembang Media Pembelajaran`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "portofolio",
    "media pembelajaran",
    "learning media development",
    "instructional design",
    "interactive learning",
    "HistoAR",
    "HisToSky",
    "AR x VR Sejarah Indonesia",
    "Ar-Tester",
    "augmented reality",
    "virtual tour 360°",
    "CIRC",
    "R. Beryan Sya'banna",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    title,
    description: site.description,
    siteName: `${site.name} — Portofolio`,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: `Portofolio ${site.name}: pengembangan media pembelajaran digital`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: asset("/icon.png"), type: "image/png", sizes: "64x64" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3eee4",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
