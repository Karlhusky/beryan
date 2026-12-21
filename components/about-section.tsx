import { site } from "@/lib/site";
import { revealDelay } from "@/lib/utils";

function CatalogStamp() {
  return (
    <svg className="stamp" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <defs>
        <path
          id="stamp-path"
          d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
        />
      </defs>
      <circle cx="100" cy="100" r="96" />
      <circle cx="100" cy="100" r="55" />
      <text>
        <textPath href="#stamp-path" startOffset="0">
          Portofolio · Media Pembelajaran Sejarah · 2026 ·
        </textPath>
      </text>
      <text x="100" y="116" textAnchor="middle" className="stamp-center">
        RB
      </text>
    </svg>
  );
}

export function AboutSection() {
  const [lead, body] = site.about.paragraphs;

  return (
    <section className="section about" id="tentang" aria-labelledby="tentang-title">
      <div className="container">
        <div className="section-head single" data-reveal>
          <div>
            <p className="eyebrow">{site.about.eyebrow} / 03</p>
            <h2 id="tentang-title" className="section-title">
              {site.about.title}
            </h2>
          </div>
        </div>

        <div className="about-grid">
          <aside className="catalog-card" data-reveal aria-label="Kartu katalog">
            <div className="catalog-card-top">
              <span className="mono">Kartu katalog</span>
              <span className="mono">RB · 2026</span>
            </div>
            <p className="catalog-name">
              R. Beryan
              <br />
              Sya&apos;banna
            </p>
            <p className="catalog-role">{site.role}</p>

            <dl className="catalog-rows">
              {site.about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="mono">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
              <div>
                <dt className="mono">Kontak</dt>
                <dd>
                  <a className="catalog-link" href={`mailto:${site.contact.email}`}>
                    {site.contact.email}
                  </a>
                </dd>
              </div>
            </dl>

            <CatalogStamp />
          </aside>

          <div className="about-main" data-reveal style={revealDelay(100)}>
            <p className="about-lead">{lead}</p>
            <p className="about-copy">{body}</p>

            <ol className="principles">
              {site.about.principles.map((item) => (
                <li key={item.number}>
                  <span className="principle-num mono">{item.number}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
