import Link from 'next/link'
import ProjectTile from './ProjectTile'
import HeroName from './HeroName'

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
      <div className="ed-container">
        <HeroName />
      </div>
      <div className="ed-container ed-hero-grid">
        <div className="ed-hero-left">
          <h1 className="ed-hero-tagline">{home.tagline}</h1>
          <ul className="ed-hero-disciplines" role="list">
            {home.disciplines.map((d, i) => (
              <li key={d}>
                <span className="ed-hero-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                {d}
              </li>
            ))}
          </ul>
          <Link href="/about" className="ed-link ed-hero-about">
            About &amp; résumé <ArrowRight />
          </Link>
        </div>

        <div className="ed-hero-right" id="highlights">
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
      <div className="ed-container">
        <a href="mailto:ryanpalmieri@gmail.com" className="ed-talk-rule" aria-label="Let’s talk — email Ryan">
          <span className="ed-talk-label">Let’s talk</span>
          {home.status && <span className="ed-talk-note">{home.status}</span>}
          <span className="ed-talk-line" aria-hidden="true" />
          <span className="ed-talk-arrow" aria-hidden="true">→</span>
        </a>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .ed-hero { padding: 40px 0 56px; }
        .ed-heroname { margin: 0 0 52px; user-select: none; }
        .ed-heroname-line {
          margin: 0;
          font-size: clamp(72px, 14.5vw, 232px);
          font-weight: 700;
          letter-spacing: -0.05em;
          line-height: 0.88;
          color: var(--ink-strong);
          white-space: nowrap;
          position: relative;
          z-index: 1;
        }
        .ed-heroname-line2 { text-align: right; }
        .ed-talk-rule {
          display: flex; align-items: center; gap: 20px;
          margin-top: 52px;
          padding: 14px 0;
          border-top: 1px solid var(--rule);
          text-decoration: none;
          color: var(--ink-strong);
        }
        .ed-talk-label {
          font-family: var(--font-mono);
          font-size: 12px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          white-space: nowrap;
        }
        .ed-talk-note {
          font-size: 14px; color: var(--ink-muted); white-space: nowrap;
        }
        .ed-talk-line {
          flex: 1 1 auto; height: 1px; background: var(--rule-strong);
          transform-origin: left center;
          transition: background 300ms ease;
        }
        .ed-talk-arrow {
          font-size: 20px; line-height: 1;
          transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ed-talk-rule:hover .ed-talk-line,
        .ed-talk-rule:focus-visible .ed-talk-line { background: var(--ink-strong); }
        .ed-talk-rule:hover .ed-talk-arrow,
        .ed-talk-rule:focus-visible .ed-talk-arrow { transform: translateX(8px); }
        .ed-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
          gap: 48px 96px;
          align-items: start;
        }
        .ed-hero-tagline {
          margin: 0 0 28px;
          font-size: clamp(22px, 2.1vw, 30px);
          font-weight: 600;
          line-height: 1.28;
          letter-spacing: -0.6px;
          color: var(--ink-strong);
        }
        .ed-hero-disciplines {
          list-style: none; margin: 0 0 28px; padding: 0;
        }
        .ed-hero-disciplines li {
          font-size: clamp(17px, 1.45vw, 21px);
          font-weight: 500;
          line-height: 1.75;
          letter-spacing: -0.3px;
          color: var(--ink-muted);
        }
        .ed-hero-about {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 15px; font-weight: 600;
        }
        .ed-hero-highlights-heading {
          margin: 0 0 12px;
          font-size: 15px;
          font-weight: 600;
          color: var(--ink-strong);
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
          .ed-hero { padding: 28px 0 40px; }
          .ed-hero-grid { grid-template-columns: 1fr; gap: 40px; }
          .ed-hero-disciplines li { font-size: 18px; }
          .ed-hero-tagline { font-size: clamp(23px, 6vw, 28px); }
          .ed-heroname { margin-bottom: 36px; }
          .ed-heroname-line { font-size: clamp(48px, 15.5vw, 72px); }
          .ed-talk-rule { margin-top: 36px; }
          .ed-talk-note { display: none; }
        }
        @media (max-width: 420px) {
          .ed-hero-highlight { grid-template-columns: 1fr; gap: 3px; padding: 11px 0; }
        }
      ` }} />
    </section>
  )
}

export function ResultsBand({ results }) {
  if (!results || results.length === 0) return null
  return (
    <section className="ed-results" aria-labelledby="results-heading">
      <div className="ed-container">
        <h2 id="results-heading" className="ed-results-heading">Selected results</h2>
        <ul className="ed-results-grid" role="list">
          {results.map((r) => (
            <li key={r.label} className="ed-results-item">
              <span className="ed-results-metric">{r.metric}</span>
              <span className="ed-results-label">{r.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .ed-results { padding: 8px 0 56px; }
        .ed-results-heading {
          margin: 0 0 14px;
          font-size: 15px; font-weight: 600; color: var(--ink-strong);
        }
        .ed-results-grid {
          list-style: none; margin: 0; padding: 0;
          display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
          border-top: 1px solid var(--ink-strong);
          border-bottom: 1px solid var(--rule);
        }
        .ed-results-item {
          display: flex; flex-direction: column; gap: 12px;
          padding: 28px 24px 30px 0;
        }
        .ed-results-item + .ed-results-item { padding-left: 24px; border-left: 1px solid var(--rule); }
        .ed-results-metric {
          font-size: clamp(40px, 4.6vw, 68px); font-weight: 600;
          letter-spacing: -0.04em; line-height: 0.95; color: var(--ink-strong);
        }
        .ed-results-label {
          font-size: 14.5px; line-height: 1.45; color: var(--ink-muted); max-width: 250px;
        }
        @media (max-width: 900px) {
          .ed-results { padding-bottom: 40px; }
          .ed-results-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .ed-results-item, .ed-results-item + .ed-results-item { padding: 22px 14px 24px 0; border-left: 0; }
          .ed-results-item:nth-child(n+3) { border-top: 1px solid var(--rule); }
        }
      ` }} />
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
      <style dangerouslySetInnerHTML={{ __html: `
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
      ` }} />
    </section>
  )
}

export function Gallery({ projects }) {
  return (
    <section aria-labelledby="selected-work-heading">
      <div className="ed-container">
        <h2 id="selected-work-heading" className="ed-selected-heading">Selected work</h2>
      </div>
      <ul className="ed-gallery" role="list">
        {projects.map((p) => (
          <li key={p.key} data-reveal>
            <ProjectTile project={p} />
          </li>
        ))}
      </ul>
      <div className="ed-container ed-allwork-row">
        <Link href="/work" className="ed-link ed-allwork">
          All work <ArrowRight />
        </Link>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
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
        .ed-selected-heading {
          margin: 8px 0 28px;
          font-size: clamp(30px, 3.6vw, 50px);
          font-weight: 600;
          letter-spacing: -1.4px;
          color: var(--ink-strong);
        }
        @media (min-width: 1100px) {
          .ed-gallery > li:last-child:nth-child(3n+1) { grid-column: 1 / -1; }
          .ed-gallery > li:last-child:nth-child(3n+1) .ed-tile-art { aspect-ratio: 4 / 1; }
        }
        @media (max-width: 1099px) {
          .ed-gallery { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 699px) {
          .ed-gallery { grid-template-columns: 1fr; }
        }
      ` }} />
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
      <style dangerouslySetInnerHTML={{ __html: `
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
      ` }} />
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
      <style dangerouslySetInnerHTML={{ __html: `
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
      ` }} />
    </section>
  )
}
