import { Icon } from "@/components/icons";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="eyebrow footer-eyebrow">Portofolio 2026</p>

        <h2 className="footer-title" data-reveal>
          {site.footer.title}
        </h2>

        <div className="footer-actions" data-reveal>
          <p>{site.footer.lede}</p>
          <div className="footer-buttons">
            <a className="btn btn-light btn-mail" href={`mailto:${site.contact.email}`}>
              {site.contact.email}
              <Icon name="mail" size={17} />
            </a>
            <a className="footer-top-link" href={site.contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
              <Icon name="arrow-up-right" size={16} />
            </a>
            <a className="footer-top-link" href={site.contact.github} target="_blank" rel="noreferrer">
              GitHub
              <Icon name="arrow-up-right" size={16} />
            </a>
            <a
              className="footer-top-link"
              href="https://histoar.com"
              target="_blank"
              rel="noreferrer"
            >
              Buka histoar.com
              <Icon name="arrow-up-right" size={16} />
            </a>
            <a className="footer-top-link" href="#top">
              Kembali ke atas
              <Icon name="arrow-up" size={16} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{site.footer.credit}</p>
          <nav className="footer-nav" aria-label="Navigasi footer">
            {site.nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <span className="footer-ghost" aria-hidden="true">
        RB
      </span>
    </footer>
  );
}
