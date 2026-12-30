import { AboutSection } from "@/components/about-section";
import { ArTesterSection } from "@/components/artester-section";
import { Hero } from "@/components/hero";
import { HistoArSection } from "@/components/histoar-section";
import { HisToSkySection } from "@/components/histosky-section";
import { RevealObserver } from "@/components/reveal-observer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: site.contact.email,
  description: site.description,
  knowsAbout: [
    "Pengembangan media pembelajaran",
    "Instructional design",
    "Interactive learning",
    "Web development",
    "Augmented reality",
    "Virtual tour 360°",
    "Learning management system",
    "Penelitian tindakan kelas",
  ],
};

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#konten">
        Lewati ke konten
      </a>

      <SiteHeader />

      <main id="konten">
        <Hero />
        <HistoArSection />
        <HisToSkySection />
        <ArTesterSection />
        <AboutSection />
      </main>

      <SiteFooter />
      <RevealObserver />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
