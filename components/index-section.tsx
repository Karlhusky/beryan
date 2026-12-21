import Image from "next/image";
import { Icon } from "@/components/icons";
import { site } from "@/lib/site";
import { revealDelay } from "@/lib/utils";

export function IndexSection() {
  return (
    <section className="section index-section" id="indeks" aria-labelledby="indeks-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">Indeks karya / 01</p>
            <h2 id="indeks-title" className="section-title">
              {site.index.title}
            </h2>
          </div>
          <p className="section-lede">{site.index.lede}</p>
        </div>

        <ol className="index-list">
          {site.index.entries.map((entry, index) => (
            <li key={entry.number} data-reveal style={revealDelay(index * 110)}>
              <a className="index-row" href={entry.href}>
                <span className="index-num mono">{entry.number}</span>
                <span className="index-title">{entry.title}</span>
                <span className="index-desc">{entry.description}</span>
                <span className="index-meta mono">{entry.meta}</span>
                <span className="index-thumb">
                  <Image src={entry.thumb} alt={entry.thumbAlt} width={1440} height={900} sizes="132px" />
                </span>
                <span className="index-arrow" aria-hidden="true">
                  <Icon name="arrow-down" size={18} />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
