"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import {
  cycles,
  histosky,
  stageAlt,
  stageImage,
  stages,
  type CycleId,
} from "@/lib/histosky";
import { cn, revealDelay } from "@/lib/utils";

export function HisToSkySection() {
  const [cycleId, setCycleId] = useState<CycleId>(cycles[0].id);
  const [stageN, setStageN] = useState(1);
  const stageListRef = useRef<HTMLOListElement>(null);
  const interacted = useRef(false);

  const cycle = cycles.find((item) => item.id === cycleId) ?? cycles[0];
  const stage = stages.find((item) => item.n === stageN) ?? stages[0];

  const pickCycle = (id: CycleId) => {
    interacted.current = true;
    setCycleId(id);
  };

  const pickStage = (n: number) => {
    interacted.current = true;
    setStageN(Math.min(stages.length, Math.max(1, n)));
  };

  useEffect(() => {
    // Only follow the active chip after a real interaction, never on first load.
    if (!interacted.current) return;
    if (!window.matchMedia("(max-width: 900px)").matches) return;
    const activeButton = stageListRef.current?.querySelector<HTMLButtonElement>(
      'button[aria-pressed="true"]',
    );
    if (!activeButton) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    activeButton.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [stageN, cycleId]);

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

        <div className="sub-label" data-reveal>
          <span className="mono">Ruang kelas · tiga siklus</span>
          <span className="mono">08 tahap CIRC</span>
        </div>

        <div className="classroom" data-reveal>
          <div className="cycles" role="group" aria-label="Pilih siklus penelitian">
            {cycles.map((item) => (
              <button
                key={item.id}
                type="button"
                className="cycle"
                aria-pressed={item.id === cycle.id}
                onClick={() => pickCycle(item.id)}
              >
                <span className="cycle-num mono">{item.label}</span>
                <span className="cycle-topic">{item.topic}</span>
              </button>
            ))}
          </div>

          <div className="classroom-body">
            <div className="stage-panel">
              <p className="stage-legend mono">Alur CIRC</p>
              <ol className="stage-list" ref={stageListRef}>
                {stages.map((item) => (
                  <li key={item.n}>
                    <button
                      type="button"
                      className="stage-btn"
                      aria-pressed={item.n === stage.n}
                      onClick={() => pickStage(item.n)}
                    >
                      <span className="stage-num mono">{String(item.n).padStart(2, "0")}</span>
                      <span className="stage-label">{item.label}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            <div className="stage-view">
              <div className="browser browser-light">
                <div className="browser-bar">
                  <span className="browser-url mono">histosky · panel guru</span>
                  <span className="browser-label mono">
                    {cycle.label} — {cycle.topic}
                  </span>
                  <span className="browser-chip mono">Mode preview</span>
                </div>

                <div className="browser-view" id="histosky-panel">
                  {cycles.map((item) =>
                    stages.map((step) => {
                      const isActive = item.id === cycle.id && step.n === stage.n;
                      return (
                        <Image
                          key={`${item.id}-${step.n}`}
                          src={stageImage(item.id, step.n)}
                          alt={stageAlt(item, step)}
                          width={1600}
                          height={608}
                          sizes="(min-width: 1100px) 900px, (min-width: 901px) 64vw, 94vw"
                          className={cn(isActive && "is-active")}
                          aria-hidden={isActive ? undefined : true}
                          loading={item.id === "s1" && step.n === 1 ? "eager" : "lazy"}
                        />
                      );
                    }),
                  )}
                </div>

                <div className="browser-foot browser-foot-stage">
                  <div>
                    <p className="stage-caption-title" aria-live="polite">
                      Tahap {String(stage.n).padStart(2, "0")} — {stage.label}
                    </p>
                    <p className="stage-caption-body">{stage.description}</p>
                  </div>

                  <div className="stage-nav">
                    <span className="mono stage-count" aria-hidden="true">
                      {String(stage.n).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      className="step-btn"
                      aria-label="Tahap sebelumnya"
                      disabled={stage.n === 1}
                      onClick={() => pickStage(stage.n - 1)}
                    >
                      <Icon name="chevron-left" size={18} />
                    </button>
                    <button
                      type="button"
                      className="step-btn"
                      aria-label="Tahap berikutnya"
                      disabled={stage.n === stages.length}
                      onClick={() => pickStage(stage.n + 1)}
                    >
                      <Icon name="chevron-right" size={18} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="progress" aria-hidden="true">
                <span style={{ width: `${(stage.n / stages.length) * 100}%` }} />
              </div>

              <p className="privacy-note">
                <Icon name="lock" size={15} />
                {histosky.note}
              </p>
            </div>
          </div>
        </div>

        <ul className="stat-row" data-reveal>
          {histosky.stats.map((stat) => (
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
              {histosky.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p className="outro-mark mono">Dokumentasi penelitian · 3 siklus</p>
        </div>
      </div>
    </section>
  );
}
