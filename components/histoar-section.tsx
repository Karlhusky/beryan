"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/icons";
import { histoar } from "@/lib/histoar";
import { cn, revealDelay } from "@/lib/utils";

type GalleryId = (typeof histoar.gallery)[number]["id"];

export function HistoArSection() {
  const [active, setActive] = useState<GalleryId>(histoar.gallery[0].id);
  const activeItem = histoar.gallery.find((item) => item.id === active) ?? histoar.gallery[0];
  const activeIndex = histoar.gallery.findIndex((item) => item.id === activeItem.id);

  return (
    <section className="exhibit exhibit-dark histoar" id="histoar" aria-labelledby="histoar-title">
      <div className="container">
        <header className="exhibit-head">
          <div className="exhibit-top" data-reveal>
            <p className="eyebrow">{histoar.kicker}</p>
            <p className="exhibit-tag mono">
              {histoar.year} · {histoar.status}
            </p>
          </div>

          <div className="exhibit-title-row">
            <h2 id="histoar-title" className="exhibit-title" data-reveal>
              Histo<em>AR</em>
            </h2>
            <p className="exhibit-lede" data-reveal style={revealDelay(90)}>
              {histoar.lede}
            </p>
          </div>

          <div className="exhibit-intro" data-reveal style={revealDelay(140)}>
            <p className="exhibit-body">{histoar.body}</p>
            <dl className="meta-grid">
              {histoar.meta.map((item) => (
                <div key={item.label}>
                  <dt className="mono">{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <div className="sub-label" data-reveal>
          <span className="mono">Kemampuan kunci</span>
          <span className="mono">01 — 04</span>
        </div>

        <ul className="feature-grid">
          {histoar.features.map((feature, index) => (
            <li className="feature" key={feature.index} data-reveal style={revealDelay(index * 70)}>
              <div className="feature-top">
                <span className="feature-index mono">{feature.index}</span>
                <span className="feature-icon" aria-hidden="true">
                  <Icon name={feature.icon} size={19} />
                </span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </li>
          ))}
        </ul>

        <div className="sub-label" data-reveal>
          <span className="mono">Antarmuka live</span>
          <span className="mono">05 tangkapan layar</span>
        </div>

        <div className="showcase" data-reveal>
          <div className="showcase-main">
            <div className="tabs" role="group" aria-label="Pilih halaman HistoAR">
              {histoar.gallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="tab"
                  aria-pressed={item.id === activeItem.id}
                  aria-controls="histoar-panel"
                  onClick={() => setActive(item.id)}
                >
                  {item.tab}
                </button>
              ))}
            </div>

            <div className="browser browser-dark">
              <div className="browser-bar">
                <span className="browser-url mono">{activeItem.location}</span>
                <span className="browser-label mono">Arsip digital prasejarah Indonesia</span>
                <span className="browser-live mono">
                  <i aria-hidden="true" />
                  Live
                </span>
              </div>

              <div className="browser-view" id="histoar-panel">
                {histoar.gallery.map((item) => (
                  <Image
                    key={item.id}
                    src={item.src}
                    alt={item.alt}
                    width={1440}
                    height={900}
                    sizes="(min-width: 1100px) 900px, (min-width: 900px) 70vw, 94vw"
                    className={cn(item.id === activeItem.id && "is-active")}
                    aria-hidden={item.id === activeItem.id ? undefined : true}
                    loading="eager"
                  />
                ))}
              </div>

              <div className="browser-foot">
                <p className="browser-caption" key={activeItem.id} aria-live="polite">
                  {activeItem.caption}
                </p>
                <span className="browser-counter mono" aria-hidden="true">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(histoar.gallery.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          <aside className="showcase-aside" aria-label="Tampilan ponsel">
            <figure className="phone">
              <div className="phone-screen">
                <Image
                  src={histoar.phone.src}
                  alt={histoar.phone.alt}
                  width={histoar.phone.width}
                  height={histoar.phone.height}
                  sizes="210px"
                  loading="lazy"
                />
              </div>
            </figure>
            <p className="phone-label mono">Tampilan ponsel · 390 px</p>
          </aside>
        </div>

        <ul className="stat-row" data-reveal>
          {histoar.stats.map((stat) => (
            <li className="stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>

        <div className="outro">
          <div className="stack-wrap">
            <span className="stack-label mono">Stack</span>
            <ul className="stack">
              {histoar.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <a className="btn btn-live" href={histoar.url} target="_blank" rel="noreferrer">
            {histoar.urlLabel}
            <Icon name="arrow-up-right" size={17} />
          </a>
        </div>

        <p className="source-note mono">{histoar.note}</p>
      </div>
    </section>
  );
}
