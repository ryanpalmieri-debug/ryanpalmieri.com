import Link from 'next/link'
import ProofCards from './ProofCards'
import ProjectTile from './ProjectTile'
import HeroName from './HeroName'
import CountUp from './CountUp'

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

export function HeroSplit({ home, highlights, cards }) {
  return (
    <section className="ed-hero">
      <div className="ed-container">
        <HeroName />
      </div>
      <div className="ed-container ed-hero-grid">
        <div className="ed-hero-left">
          <h1 className="ed-hero-tagline">{home.tagline}</h1>
          {home.positioning && <p className="ed-hero-positioning">{home.positioning}</p>}
          <ul className="ed-hero-disciplines" role="list">
            {home.disciplines.map((d, i) => (
              <li key={d}>
                <span className="ed-hero-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                {d}
              </li>
            ))}
          </ul>
          <Link href="/#about" className="ed-link ed-hero-about">
            About &amp; résumé <ArrowRight />
          </Link>
        </div>

        {cards ? (
          <div className="ed-hero-right"><ProofCards cards={cards} /></div>
        ) : (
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
        )}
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
        .ed-hero-positioning {
          margin: -12px 0 28px; max-width: 520px;
          font-size: clamp(17px, 1.3vw, 19px); line-height: 1.5;
          color: var(--ink); letter-spacing: -0.2px;
          padding-left: 14px; border-left: 2px solid var(--ink-strong);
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
          font-size: 17px;
          font-weight: 600;
          color: var(--ink-strong);
        }
        .ed-hero-highlights { list-style: none; margin: 0; padding: 0; }
        .ed-hero-highlight {
          display: grid;
          grid-template-columns: 136px 1fr;
          gap: 18px;
          align-items: baseline;
          padding: 13px 0;
          border-bottom: 1px solid var(--rule);
        }
        .ed-hero-highlight:last-child { border-bottom: 0; }
        .ed-hero-highlight-date {
          font-family: var(--font-mono);
          font-size: 12px; font-weight: 500; letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--ink-muted); white-space: nowrap;
          position: relative; top: -1px;
        }
        .ed-hero-highlight-link {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 19px; font-weight: 500; letter-spacing: -0.3px;
          color: var(--ink-strong); text-decoration: none;
        }
        .ed-hero-highlight-link:hover, .ed-hero-highlight-link:focus-visible {
          text-decoration: underline; text-underline-offset: 3px;
        }
        @media (max-width: 900px) {
          .ed-hero { padding: 28px 0 40px; }
          .ed-hero-grid { grid-template-columns: minmax(0, 1fr); gap: 40px; }
          .ed-hero-right { min-width: 0; }
          .ed-hero-disciplines li { font-size: 18px; }
          .ed-hero-tagline { font-size: clamp(23px, 6vw, 28px); }
          .ed-heroname { margin-bottom: 36px; }
          .ed-heroname-line { font-size: clamp(48px, 15.5vw, 72px); }
        }
        @media (max-width: 420px) {
          .ed-hero-highlight { grid-template-columns: 1fr; gap: 3px; padding: 11px 0; }
        }
      ` }} />
    </section>
  )
}

export function MetricsBand({ results }) {
  if (!results || results.length === 0) return null
  return (
    <section className="ed-results" aria-labelledby="results-heading">
      <div className="ed-container">
        <h2 id="results-heading" className="ed-results-heading">Results</h2>
        <ul className="ed-results-grid" role="list">
          {results.map((r, i) => (
            <li key={r.label} className="ed-results-item">
              {r.href ? (
                <Link href={r.href} className="ed-results-link">
                  <CountUp value={r.metric} className="ed-results-metric" delay={(i % 5) * 90} />
                  <span className="ed-results-label">{r.label} <span className="ed-results-arrow" aria-hidden="true">→</span></span>
                </Link>
              ) : (
                <>
                  <CountUp value={r.metric} className="ed-results-metric" delay={(i % 5) * 90} />
                  <span className="ed-results-label">{r.label}</span>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .ed-results { padding: 8px 0 24px; }
        .ed-results-heading {
          margin: 0 0 14px;
          font-size: 15px; font-weight: 600; color: var(--ink-strong);
        }
        .ed-results-grid {
          list-style: none; margin: 0; padding: 0;
          display: grid; grid-template-columns: repeat(5, minmax(0, 1fr));
          border-top: 1px solid var(--ink-strong);
        }
        .ed-results-link { display: flex; flex-direction: column; gap: 8px; color: inherit; text-decoration: none; height: 100%; }
        .ed-results-arrow { display: inline-block; transition: transform 300ms ease; }
        .ed-results-link:hover .ed-results-label, .ed-results-link:focus-visible .ed-results-label { color: var(--ink-strong); }
        .ed-results-link:hover .ed-results-arrow, .ed-results-link:focus-visible .ed-results-arrow { transform: translateX(4px); }
        .ed-results-item {
          display: flex; flex-direction: column; gap: 8px;
          padding: 20px 20px 22px;
          border-bottom: 1px solid var(--rule);
          border-left: 1px solid var(--rule);
        }
        .ed-results-item:nth-child(5n+1) { border-left: 0; padding-left: 0; }
        .ed-results-metric {
          font-size: clamp(28px, 2.7vw, 40px); font-weight: 600;
          letter-spacing: -0.035em; line-height: 1; color: var(--ink-strong);
          font-variant-numeric: tabular-nums;
        }
        .ed-results-label {
          font-size: 13.5px; line-height: 1.4; color: var(--ink-muted); max-width: 240px;
        }
        @media (max-width: 900px) {
          .ed-results { padding-bottom: 40px; }
          .ed-results-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .ed-results-item { padding: 18px 14px 20px; border-left: 1px solid var(--rule); }
          .ed-results-item:nth-child(5n+1) { padding-left: 14px; border-left: 1px solid var(--rule); }
          .ed-results-item:nth-child(odd) { border-left: 0; padding-left: 0; }
          .ed-results-item:last-child:nth-child(odd) { grid-column: 1 / -1; }
        }
      ` }} />
    </section>
  )
}

const MARQUEE_LOGOS = [
  'nike.png', 'sony.png', 'dc.png', 'wb.png', 'adidas.png', 'samsung.png',
  'openai.png', 'apcia.png', 'OKX.png', 'base.png', 'PL.png', 'fc.png',
  'storacha.png', 'DS.png', 'lit.png', 'gaia.png', 'gen.png', 'tesoro.png',
  'XO.png', 'magicpath.png', 'nirvana.png', 'vana.png', 'collabland.png', 'ens.png',
  'io.png', 'evm.png', 'linea.png', 'moonpay.png', 'intuition.png', 'recall.png',
  'kettle.png', 'FXPX.png', 'syn.png', '9dcc.png',
]

export function LogoMarquee() {
  const logos = [...MARQUEE_LOGOS, ...MARQUEE_LOGOS]
  return (
    <section className="ed-marquee-section" aria-labelledby="marquee-heading">
      <div className="ed-container">
        <h2 id="marquee-heading" className="ed-marquee-heading">Brands and partners I’ve worked with</h2>
      </div>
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
        .ed-marquee-heading {
          margin: 0 0 18px;
          font-family: var(--font-mono); font-size: 11px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-muted);
        }
        .ed-marquee-mask {
          width: 100%;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%);
          mask-image: linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%);
        }
        .ed-marquee-track {
          animation-duration: 54s;
          display: flex; align-items: center; gap: 64px;
          white-space: nowrap; width: max-content;
        }
        .ed-marquee-cell {
          height: 37px;
          display: inline-flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .ed-marquee-cell img {
          height: 37px; width: auto; object-fit: contain; display: block;
          filter: grayscale(100%); opacity: 0.7;
        }
      ` }} />
    </section>
  )
}

export function LetsTalk({ status, email, calendly }) {
  return (
    <section className="ed-talk" id="lets-talk" aria-labelledby="talk-heading">
      <div className="ed-container">
        <a href={`mailto:${email}`} className="ed-talk-link" aria-label="Let’s talk — email Ryan">
          <h2 id="talk-heading" className="ed-talk-big">Let’s talk</h2>
          <span className="ed-talk-arrow" aria-hidden="true">
            <svg viewBox="0 0 14 14" fill="none"><path d="M1 7H13M13 7L8 2M13 7L8 12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </a>
        <div className="ed-talk-meta">
          {status && (
            <p className="ed-talk-status"><span className="ed-talk-dot" aria-hidden="true" />{status}</p>
          )}
          <p className="ed-talk-actions">
            {calendly && (
              <a href={calendly} target="_blank" rel="noopener noreferrer" className="ed-link ed-talk-book">Book a 30-minute call ↗</a>
            )}
            <a href={`mailto:${email}`} className="ed-link ed-talk-email">{email}</a>
          </p>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .ed-talk { padding: 32px 0 8px; }
        .ed-talk-link {
          display: flex; align-items: center; justify-content: space-between; gap: 24px;
          padding: 18px 0 22px;
          border-top: 1px solid var(--ink-strong);
          border-bottom: 1px solid var(--rule);
          color: var(--ink-strong); text-decoration: none;
          position: relative;
        }
        .ed-talk-link::after {
          content: ''; position: absolute; left: 0; bottom: -1px; height: 1px; width: 100%;
          background: var(--ink-strong); transform: scaleX(0); transform-origin: left center;
          transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ed-talk-link:hover::after, .ed-talk-link:focus-visible::after { transform: scaleX(1); }
        .ed-talk-big {
          margin: 0;
          font-size: clamp(42px, 7.1vw, 117px); font-weight: 700;
          letter-spacing: -0.055em; line-height: 0.92;
        }
        .ed-talk-arrow {
          flex: 0 0 auto; width: clamp(40px, 6vw, 96px); height: clamp(40px, 6vw, 96px);
          transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ed-talk-arrow svg { width: 100%; height: 100%; display: block; }
        .ed-talk-link:hover .ed-talk-arrow, .ed-talk-link:focus-visible .ed-talk-arrow { transform: translateX(14px) rotate(-45deg); }
        .ed-talk-meta {
          display: flex; justify-content: space-between; align-items: baseline;
          gap: 16px 32px; flex-wrap: wrap; padding-top: 16px;
        }
        .ed-talk-status {
          margin: 0; display: inline-flex; align-items: center; gap: 10px;
          font-size: 17px; color: var(--ink-strong);
        }
        .ed-talk-dot {
          width: 9px; height: 9px; border-radius: 50%; background: var(--ink-strong);
          animation: ed-talk-pulse 2.4s ease-in-out infinite;
        }
        @keyframes ed-talk-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
        .ed-talk-actions { margin: 0; display: flex; gap: 12px 28px; flex-wrap: wrap; align-items: baseline; }
        .ed-talk-book, .ed-talk-email { font-size: 17px; font-weight: 500; }
        @media (prefers-reduced-motion: reduce) {
          .ed-talk-dot { animation: none; }
          .ed-talk-arrow, .ed-talk-link::after { transition: none; }
        }
      ` }} />
    </section>
  )
}

export function WorkColumns({ projects, columns }) {
  const byKey = Object.fromEntries(projects.map((p) => [p.key, p]))
  return (
    <section className="ed-work" aria-labelledby="selected-work-heading">
      <div className="ed-container">
        <h2 id="selected-work-heading" className="ed-selected-heading">Selected work</h2>
        <div className="ed-work-cols">
          {columns.map((col, ci) => (
            <section key={col.key} className="ed-work-col" aria-labelledby={`work-col-${col.key}`}>
              <h3 id={`work-col-${col.key}`} className="ed-work-col-heading">
                <span className="ed-work-col-num" aria-hidden="true">{String(ci + 1).padStart(2, '0')}</span>
                {col.heading}
              </h3>
              <ul className="ed-work-col-list" role="list">
                {col.items.map((k) => byKey[k] && (
                  <li key={k} data-reveal>
                    <ProjectTile project={byKey[k]} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="ed-allwork-row">
          <Link href="/work" className="ed-allwork-btn">
            All work <ArrowRight size={16} />
          </Link>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .ed-work { padding: 24px 0 8px; }
        .ed-selected-heading {
          margin: 8px 0 40px; text-align: center;
          font-size: clamp(36px, 4.4vw, 64px);
          font-weight: 600; letter-spacing: -1.8px;
          color: var(--ink-strong);
        }
        .ed-work-cols {
          display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0 28px; align-items: start;
        }
        .ed-work-col-heading {
          display: flex; align-items: baseline; gap: 12px;
          margin: 0 0 16px; padding: 0 0 12px;
          border-bottom: 1px solid var(--ink-strong);
          font-size: clamp(22px, 2vw, 28px); font-weight: 600; letter-spacing: -0.6px;
          color: var(--ink-strong);
        }
        .ed-work-col-num {
          font-family: var(--font-mono); font-size: 11px; font-weight: 500;
          letter-spacing: 0.08em; color: var(--ink-muted);
        }
        .ed-work-col-list {
          list-style: none; margin: 0; padding: 0;
          display: grid; gap: 22px;
        }
        .ed-allwork-row {
          display: flex; justify-content: center;
          padding: 48px 0 16px;
        }
        .ed-allwork-btn {
          display: inline-flex; align-items: center; gap: 12px;
          padding: 18px 34px;
          border: 1px solid var(--ink-strong);
          color: var(--ink-strong); text-decoration: none;
          font-size: 19px; font-weight: 600; letter-spacing: -0.2px;
          transition: background 250ms ease, color 250ms ease;
        }
        .ed-allwork-btn svg { transition: transform 350ms cubic-bezier(0.22, 1, 0.36, 1); }
        .ed-allwork-btn:hover, .ed-allwork-btn:focus-visible { background: var(--ink-strong); color: var(--paper); }
        .ed-allwork-btn:hover svg, .ed-allwork-btn:focus-visible svg { transform: translateX(5px); }
        @media (max-width: 900px) {
          .ed-work-cols { grid-template-columns: 1fr; gap: 48px; }
          .ed-selected-heading { margin-bottom: 28px; }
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
