"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/icons";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24);

      let current = "";
      const marker = window.scrollY + window.innerHeight * 0.42;
      for (const item of site.nav) {
        const section = document.getElementById(item.href.slice(1));
        if (section && section.offsetTop <= marker) current = item.href;
      }
      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={cn("site-header", scrolled && "is-scrolled", open && "menu-open")}>
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label={`${site.name} — kembali ke atas`}>
          <span className="brand-mark" aria-hidden="true">
            {site.initials}
          </span>
          <span className="brand-name">
            <strong>{site.name}</strong>
            <span>Portofolio 2026</span>
          </span>
        </a>

        <nav className="nav" aria-label="Navigasi utama">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href} aria-current={active === item.href ? "true" : undefined}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            className="btn btn-mini header-cta"
            href="https://histoar.com"
            target="_blank"
            rel="noreferrer"
          >
            HistoAR
            <Icon name="arrow-up-right" size={14} />
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      <div className="mobile-nav" id="mobile-nav" hidden={!open}>
        <nav className="container" aria-label="Navigasi ponsel">
          {site.nav.map((item, index) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <span>{item.label}</span>
              <span className="mono mobile-nav-index">{String(index + 1).padStart(2, "0")}</span>
            </a>
          ))}
          <a
            className="mobile-nav-live"
            href="https://histoar.com"
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            <span>Kunjungi HistoAR</span>
            <Icon name="arrow-up-right" size={18} />
          </a>
        </nav>
      </div>
    </header>
  );
}
