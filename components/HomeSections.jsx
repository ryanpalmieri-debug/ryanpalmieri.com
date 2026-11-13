import Link from 'next/link'
import ProjectTile from './ProjectTile'

function ArrowRight({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7H13M13 7L8 2M13 7L8 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ExternalArrow({ size = 11 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function HeroSplit({ home, highlights }) {
  return (
    <section className="ed-hero">
      <div className="ed-container ed-hero-grid">
        <div className="ed-hero-left">
          <h1 className="visually-hidden">Ryan Palmieri — Brand &amp; Marketing Leader</h1>
          <ul className="ed-hero-disciplines" role="list">
            {home.disciplines.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <div className="ed-hero-context">
            <p className="ed-hero-meta">
              {home.location} <span aria-hidden="true" className="ed-hero-dot">·</span> {home.currentRole}
            </p>
            <Link href="/about" className="ed-link ed-hero-about">
              About &amp; résumé <ArrowRight />
            </Link>
          </div>
        </div>

        <div className="ed-hero-right" id="highlights">
          <p className="ed-hero-tagline">{home.tagline}</p>
          <h2 className="ed-hero-highlights-heading ed-mono">Recent Highlights</h2>
          <ul className="ed-hero-highlights" role="list">
            {highlights.map((h) => (
              <li key={h.headline} className="ed-hero-highlight">
                <span className="ed-hero-highlight-date">{h.date}</span>
                <a
                  href={h.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-hero-highlight-link"
                  aria-label={`${h.headline} — ${h.linkLabel} (opens in a new tab)`}
                >
                  {h.headline} <ExternalArrow size={10} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <style>{`
        .ed-hero { padding: 64px 0 56px; }
        .ed-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
          gap: 48px 96px;
          align-items: start;
        }
        .ed-hero-disciplines {
          list-style: none; margin: 0 0 40px; padding: 0;
        }
        .ed-hero-disciplines li {
          font-size: clamp(24px, 2.4vw, 34px);
          font-weight: 500;
          line-height: 1.55;
          letter-spacing: -0.6px;
          color: var(--ink-muted);
        }
        .ed-hero-context { display: flex; flex-direction: column; gap: 10px; }
        .ed-hero-meta { margin: 0; font-size: 15px; color: var(--ink-soft); }
        .ed-hero-dot { margin: 0 6px; color: var(--ink-faint); }
        .ed-hero-about {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 15px; font-weight: 600; align-self: flex-start;
        }
        .ed-hero-tagline {
          margin: 0 0 40px;
          font-size: clamp(26px, 2.9vw, 42px);
          font-weight: 600;
          line-height: 1.22;
          letter-spacing: -1px;
          color: var(--ink-strong);
        }
        .ed-hero-highlights-heading {
          margin: 0 0 6px;
          color: var(--ink-faint);
        }
        .ed-hero-highlights { list-style: none; margin: 0; padding: 0; }
        .ed-hero-highlight {
          display: grid;
          grid-template-columns: 118px 1fr;
          gap: 18px;
          align-items: baseline;
          padding: 13px 0;
          border-bottom: 1px solid var(--rule);
        }
        .ed-hero-highlight:last-child { border-bottom: 0; }
        .ed-hero-highlight-date {
          font-family: var(--font-mono);
          font-size: 10.5px; font-weight: 500; letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--ink-muted); white-space: nowrap;
          position: relative; top: -1px;
        }
        .ed-hero-highlight-link {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 16.5px; font-weight: 500; letter-spacing: -0.2px;
          color: var(--ink-strong); text-decoration: none;
        }
        .ed-hero-highlight-link:hover, .ed-hero-highlight-link:focus-visible {
          text-decoration: underline; text-underline-offset: 3px;
        }
        @media (max-width: 900px) {
          .ed-hero { padding: 40px 0 40px; }
          .ed-hero-grid { grid-template-columns: 1fr; gap: 44px; }
          .ed-hero-disciplines { margin-bottom: 28px; }
          .ed-hero-disciplines li { font-size: 26px; }
          .ed-hero-tagline { font-size: clamp(27px, 7vw, 34px); }
        }
        @media (max-width: 420px) {
          .ed-hero-highlight { grid-template-columns: 1fr; gap: 3px; padding: 11px 0; }
        }
      `}</style>
    </section>
  )
}

const MARQUEE_LOGOS = [
  'sony.png', 'nike.png', 'OKX.png', 'ens.png', 'fc.png', 'io.png',
  'evm.png', 'linea.png', 'PL.png', 'DS.png', 'XO.png', 'gen.png',
  'gaia.png', 'intuition.png', 'recall.png', 'kettle.png', 'FXPX.png',
  'syn.png', 'moonpay.png', '9dcc.png',
]

export function LogoMarquee() {
  const logos = [...MARQUEE_LOGOS, ...MARQUEE_LOGOS]
  return (
    <section className="ed-marquee-section" aria-label="Selected brand credits">
      <div className="ed-marquee-mask">
        <div className="kanso-marquee ed-marquee-track">
          {logos.map((file, i) => (
            <div key={i} aria-hidden="true" className="ed-marquee-cell">
              <img src={`/logos/${file}`} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .ed-marquee-section { padding: 10px 0 40px; }
        .ed-marquee-mask {
          width: 100%;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%);
          mask-image: linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%);
        }
        .ed-marquee-track {
          display: flex; align-items: center; gap: 64px;
          white-space: nowrap; width: max-content;
        }
        .ed-marquee-cell {
          height: 34px;
          display: inline-flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .ed-marquee-cell img {
          height: 34px; width: auto; object-fit: contain; display: block;
          filter: grayscale(100%); opacity: 0.7;
        }
      `}</style>
    </section>
  )
}

export function Gallery({ projects }) {
  return (
    <section aria-labelledby="selected-work-heading">
      <h2 id="selected-work-heading" className="visually-hidden">Selected work</h2>
      <ul className="ed-gallery" role="list">
        {projects.map((p) => (
          <li key={p.key}>
            <ProjectTile project={p} />
          </li>
        ))}
      </ul>
      <div className="ed-container ed-allwork-row">
        <Link href="/work" className="ed-link ed-allwork">
          All work <ArrowRight />
        </Link>
      </div>
      <style>{`
        .ed-gallery {
          list-style: none; margin: 0; padding: 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
          width: 100%;
          background: var(--paper);
        }
        .ed-allwork-row {
          display: flex; justify-content: flex-end;
          padding-top: 28px; padding-bottom: 8px;
        }
        .ed-allwork {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 16px; font-weight: 600;
        }
        @media (max-width: 1099px) {
          .ed-gallery { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 699px) {
          .ed-gallery { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}

export function BrandCredits({ logos }) {
  return (
    <section className="ed-credits" aria-labelledby="brand-credits-heading">
      <div className="ed-container">
        <h2 id="brand-credits-heading" className="ed-credits-heading">Selected brand credits</h2>
        <ul className="ed-credits-grid" role="list">
          {logos.map((l) => (
            <li key={l.name} className="ed-credits-cell">
              <img src={l.src} alt={l.alt} loading="lazy" />
            </li>
          ))}
        </ul>
        <hr className="ed-rule" />
      </div>
      <style>{`
        .ed-credits { padding: 56px 0 0; background: var(--paper); }
        .ed-credits-heading {
          margin: 0 0 34px;
          font-size: 17px; font-weight: 700; letter-spacing: -0.2px;
          color: var(--ink-strong);
        }
        .ed-credits-grid {
          list-style: none; margin: 0 0 52px; padding: 0;
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 40px 32px;
          align-items: center;
        }
        .ed-credits-cell {
          display: flex; align-items: center; justify-content: center;
          height: 54px;
        }
        .ed-credits-cell img {
          max-width: 100%; max-height: 100%;
          width: auto; height: auto;
          object-fit: contain; display: block;
        }
        @media (max-width: 900px) {
          .ed-credits-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 480px) {
          .ed-credits-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </section>
  )
}

export function RecentHighlights({ highlights }) {
  return (
    <section id="highlights" className="ed-highlights" aria-labelledby="highlights-heading">
      <div className="ed-container">
        <h2 id="highlights-heading" className="ed-highlights-heading">Recent Highlights</h2>
        <ul className="ed-highlights-list" role="list">
          {highlights.map((h) => (
            <li key={h.headline} className="ed-highlight-row">
              <span className="ed-highlight-date">{h.date}</span>
              <div className="ed-highlight-main">
                <h3 className="ed-highlight-headline">
                  <a href={h.url} target="_blank" rel="noopener noreferrer" className="ed-highlight-link">
                    {h.headline}
                  </a>
                </h3>
                <p className="ed-highlight-blurb">{h.blurb}</p>
              </div>
              <a
                href={h.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-link ed-highlight-source"
                aria-label={`${h.linkLabel} (opens in a new tab)`}
              >
                <span className="ed-highlight-source-label">{h.linkLabel}</span> <ExternalArrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <style>{`
        .ed-highlights { padding: 56px 0 24px; }
        .ed-highlights-heading {
          margin: 0 0 8px;
          font-size: clamp(26px, 2.4vw, 34px); font-weight: 700;
          letter-spacing: -0.8px; color: var(--ink-strong);
        }
        .ed-highlights-list { list-style: none; margin: 0; padding: 0; }
        .ed-highlight-row {
          display: grid;
          grid-template-columns: 130px 1fr auto;
          gap: 10px 28px;
          align-items: baseline;
          padding: 22px 0;
          border-bottom: 1px solid var(--rule);
        }
        .ed-highlight-date {
          font-family: var(--font-mono);
          font-size: 11px; font-weight: 500; letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--ink-muted); white-space: nowrap;
          position: relative; top: -1px;
        }
        .ed-highlight-headline { margin: 0 0 6px; font-size: 19px; font-weight: 500; letter-spacing: -0.3px; }
        .ed-highlight-link { color: var(--ink-strong); text-decoration: none; }
        .ed-highlight-link:hover, .ed-highlight-link:focus-visible {
          text-decoration: underline; text-underline-offset: 3px;
        }
        .ed-highlight-blurb { margin: 0; font-size: 14.5px; line-height: 1.55; color: var(--ink-muted); max-width: 640px; }
        .ed-highlight-source {
          display: inline-flex; align-items: center; gap: 5px;
          font-size: 14px; font-weight: 500; white-space: nowrap;
        }
        @media (max-width: 700px) {
          .ed-highlight-row { grid-template-columns: 1fr; gap: 4px; }
          .ed-highlight-date { order: -1; }
          .ed-highlight-source { margin-top: 6px; }
        }
      `}</style>
    </section>
  )
}
