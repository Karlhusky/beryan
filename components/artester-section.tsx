"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/icons";
import { artester } from "@/lib/artester";
import { cn, revealDelay } from "@/lib/utils";

type GalleryId = (typeof artester.gallery)[number]["id"];

export function ArTesterSection() {
  const [active, setActive] = useState<GalleryId>(artester.gallery[0].id);
  const activeItem = artester.gallery.find((item) => item.id === active) ?? artester.gallery[0];
  const activeIndex = artester.gallery.findIndex((item) => item.id === activeItem.id);

  return (
    <section className="exhibit exhibit-dark artester" id="artester" aria-labelledby="artester-title">
      <div className="container">
        <header className="exhibit-head">
          <div className="exhibit-top" data-reveal>
            <p className="eyebrow">{artester.kicker}</p>
            <p className="exhibit-tag mono">
              {artester.year} · {artester.status}
            </p>
          </div>

          <div className="exhibit-title-row">
            <h2 id="artester-title" className="exhibit-title" data-reveal>
              {artester.titleLead} <em>{artester.titleMark}</em> {artester.titleRest}
              <span className="exhibit-title-sub">{artester.subtitle}</span>
            </h2>
            <p className="exhibit-lede" data-reveal style={revealDelay(90)}>
              {artester.lede}
            </p>
          </div>

          <div className="exhibit-intro" data-reveal style={revealDelay(140)}>
            <p className="exhibit-body">{artester.body}</p>
            <dl className="meta-grid">
              {artester.meta.map((item) => (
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
          {artester.features.map((feature, index) => (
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
          <span className="mono">{artester.gallery.length} tangkapan layar</span>
        </div>

        <div className="showcase" data-reveal>
          <div className="showcase-main">
            <div className="tabs" role="group" aria-label="Pilih halaman AR x VR Sejarah Indonesia">
              {artester.gallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="tab"
                  aria-pressed={item.id === activeItem.id}
                  aria-controls="artester-panel"
                  onClick={() => setActive(item.id)}
                >
                  {item.tab}
                </button>
              ))}
            </div>

            <div className="browser browser-dark">
              <div className="browser-bar">
                <span className="browser-url mono">{activeItem.location}</span>
                <span className="browser-label mono">AR & VR sejarah Indonesia</span>
                <span className="browser-live mono">
                  <i aria-hidden="true" />
                  Live
                </span>
              </div>

              <div className="browser-view" id="artester-panel">
                {artester.gallery.map((item) => (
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
                  {String(activeIndex + 1).padStart(2, "0")} / {String(artester.gallery.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          <aside className="showcase-aside" aria-label="Tampilan ponsel">
            <figure className="phone">
              <div className="phone-screen">
                <Image
                  src={artester.phone.src}
                  alt={artester.phone.alt}
                  width={artester.phone.width}
                  height={artester.phone.height}
                  sizes="210px"
                  loading="lazy"
                />
              </div>
            </figure>
            <p className="phone-label mono">Tampilan ponsel · 390 px</p>
          </aside>
        </div>

        <div className="sub-label" data-reveal>
          <span className="mono">Koleksi marker</span>
          <span className="mono">Barcode 0 — 9</span>
        </div>

        <ol className="marker-ledger" data-reveal>
          {artester.collection.map((item) => (
            <li className="marker-item" key={item.barcode}>
              <span className="marker-barcode mono">
                <span className="sr-only">Barcode </span>
                {item.barcode}
              </span>
              <div className="marker-main">
                <h3>{item.name}</h3>
                <p className="marker-era">{item.era}</p>
              </div>
              <span className="marker-kind mono">{item.kind}</span>
            </li>
          ))}
        </ol>

        <ul className="stat-row" data-reveal>
          {artester.stats.map((stat) => (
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
              {artester.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="outro-actions">
            <a className="btn btn-live" href={artester.url} target="_blank" rel="noreferrer">
              {artester.urlLabel}
              <Icon name="arrow-up-right" size={17} />
            </a>
            <a className="btn btn-outline" href={artester.repoUrl} target="_blank" rel="noreferrer">
              {artester.repoLabel}
              <Icon name="arrow-up-right" size={17} />
            </a>
          </div>
        </div>

        <p className="source-note mono">{artester.note}</p>
      </div>
    </section>
  );
}
