import Image from "next/image";
import { Icon } from "@/components/icons";
import { histosky } from "@/lib/histosky";
import { revealDelay } from "@/lib/utils";

export function HisToSkySection() {
  return (
    <section className="exhibit exhibit-paper histosky" id="histosky" aria-labelledby="histosky-title">
      <div className="container">
        <header className="exhibit-head">
          <div className="exhibit-top" data-reveal>
            <p className="eyebrow">{histosky.kicker}</p>
            <p className="exhibit-tag mono">
              {histosky.year} · {histosky.status}
            </p>
          </div>

          <div className="exhibit-title-row">
            <h2 id="histosky-title" className="exhibit-title" data-reveal>
              HisTo<em>Sky</em>
            </h2>
            <p className="exhibit-lede" data-reveal style={revealDelay(90)}>
              {histosky.lede}
            </p>
          </div>

          <div className="exhibit-intro" data-reveal style={revealDelay(140)}>
            <p className="exhibit-body">{histosky.body}</p>
            <dl className="meta-grid">
              {histosky.meta.map((item) => (
                <div key={item.label}>
                  <dt className="mono">{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="shots" data-reveal>
          {histosky.shots.map((shot) => (
            <figure key={shot.src}>
              <Image src={shot.src} alt={shot.caption} width={1600} height={608} sizes="(min-width: 900px) 900px, 94vw" />
              <figcaption className="mono">{shot.caption}</figcaption>
            </figure>
          ))}
        </div>

        <p className="privacy-note">
          <Icon name="lock" size={15} />
          {histosky.note}
        </p>

        <div className="outro">
          <div className="stack-wrap">
            <span className="stack-label mono">Stack</span>
            <ul className="stack">
              {histosky.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <a className="btn btn-live" href={histosky.url} target="_blank" rel="noreferrer">
            {histosky.urlLabel}
            <Icon name="arrow-up-right" size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
