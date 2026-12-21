import Image from "next/image";
import { Icon } from "@/components/icons";
import { site } from "@/lib/site";

const [platePrimary, plateSecondary, plateTertiary] = site.hero.plates;

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-anim d1">{site.hero.eyebrow}</p>

          <h1 id="hero-title" className="hero-title hero-anim d2">
            {site.hero.titleLead} <em>{site.hero.titleAccent}</em>
          </h1>

          <p className="hero-lede hero-anim d3">{site.hero.lede}</p>

          <div className="hero-actions hero-anim d4">
            <a className="btn" href={site.hero.primaryCta.href}>
              {site.hero.primaryCta.label}
              <Icon name="arrow-down" size={17} />
            </a>
            <a className="text-link" href={site.hero.secondaryCta.href} target="_blank" rel="noreferrer">
              <span>{site.hero.secondaryCta.label}</span>
              <Icon name="arrow-up-right" size={16} />
            </a>
          </div>
        </div>

        <div className="hero-plates">
          <span className="plate-side hero-anim d7" aria-hidden="true">
            Arsip 2026 · Tiga karya
          </span>

          <figure className="plate plate-a hero-anim d5">
            <div className="plate-media">
              <Image
                src={platePrimary.src}
                alt={platePrimary.alt}
                width={platePrimary.width}
                height={platePrimary.height}
                sizes="(min-width: 1100px) 560px, (min-width: 900px) 46vw, 88vw"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <figcaption className="plate-cap">
              <span>
                <strong>{platePrimary.plate}</strong> · {platePrimary.title}
              </span>
              <span className="plate-cap-note">{platePrimary.caption}</span>
            </figcaption>
          </figure>

          <figure className="plate plate-b hero-anim d6">
            <div className="plate-media">
              <Image
                src={plateSecondary.src}
                alt={plateSecondary.alt}
                width={plateSecondary.width}
                height={plateSecondary.height}
                sizes="(min-width: 1100px) 300px, 30vw, 46vw"
                loading="eager"
              />
            </div>
            <figcaption className="plate-cap">
              <span>
                <strong>{plateSecondary.plate}</strong> · {plateSecondary.title}
              </span>
              <span className="plate-cap-note">{plateSecondary.caption}</span>
            </figcaption>
          </figure>

          <figure className="plate plate-c hero-anim">
            <div className="plate-media">
              <Image
                src={plateTertiary.src}
                alt={plateTertiary.alt}
                width={plateTertiary.width}
                height={plateTertiary.height}
                sizes="(min-width: 1100px) 240px, (min-width: 900px) 22vw, 44vw"
                loading="eager"
              />
            </div>
            <figcaption className="plate-cap">
              <span>
                <strong>{plateTertiary.plate}</strong> · {plateTertiary.title}
              </span>
              <span className="plate-cap-note">{plateTertiary.caption}</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="container">
        <ul className="facts hero-anim d7" aria-label="Ringkasan karya">
          {site.hero.facts.map((fact) => (
            <li className="fact" key={fact.label}>
              <strong>{fact.value}</strong>
              <span>{fact.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
