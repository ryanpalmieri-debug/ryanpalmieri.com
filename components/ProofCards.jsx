import Link from 'next/link'

function Arrow() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Play() {
  return (
    <span className="pc-play" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 16 16"><path d="M5 3.5v9l7.5-4.5z" fill="currentColor" /></svg>
    </span>
  )
}

function CardBody({ c }) {
  return (
    <>
      {c.image && <img className="pc-bg" src={c.image} alt="" loading="eager" decoding="async" />}
      <span className="pc-shade" aria-hidden="true" />
      <span className="pc-inner">
        <span className="pc-kicker">{c.kicker}</span>
        {c.metric ? (
          <span className="pc-metric">{c.metric}</span>
        ) : (
          <span className="pc-title">{c.title}</span>
        )}
        <span className="pc-foot">
          <span>{c.foot}</span>
          {c.kind === 'video' ? <Play /> : <Arrow />}
        </span>
      </span>
    </>
  )
}

/**
 * Hero proof cards: each card is dressed in its client's brand, so the cluster
 * shows range across brand voices. Cards "develop in" like prints on load.
 */
export default function ProofCards({ cards }) {
  return (
    <div className="pc-wrap" id="highlights">
      <h2 className="pc-heading">Recent highlights</h2>
      <ul className="pc-grid" role="list">
        {cards.map((c, i) => (
          <li key={c.key} className={`pc-cell pc-cell-${i + 1}`} style={{ '--i': i }}>
            {c.internal ? (
              <Link href={c.href} className={`pc pc--${c.key}`} aria-label={c.label}>
                <CardBody c={c} />
              </Link>
            ) : (
              <a href={c.href} target="_blank" rel="noopener noreferrer" className={`pc pc--${c.key}`} aria-label={`${c.label} (opens in a new tab)`}>
                <CardBody c={c} />
              </a>
            )}
          </li>
        ))}
      </ul>

      <style dangerouslySetInnerHTML={{ __html: `
        .pc-heading {
          margin: 0 0 12px;
          font-family: var(--font-mono); font-size: 11px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-muted);
        }
        .pc-grid {
          list-style: none; margin: 0; padding: 0;
          display: grid; gap: 12px;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          grid-template-rows: 268px 214px;
        }
        .pc-cell-1 { grid-column: 1 / 5; grid-row: 1; }
        .pc-cell-2 { grid-column: 5 / 7; grid-row: 1; }
        .pc-cell-3 { grid-column: 1 / 3; grid-row: 2; }
        .pc-cell-4 { grid-column: 3 / 5; grid-row: 2; }
        .pc-cell-5 { grid-column: 5 / 7; grid-row: 2; }

        .pc-cell { animation: pc-develop 1400ms cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(var(--i) * 140ms + 150ms); }
        @keyframes pc-develop {
          0%   { opacity: 0; filter: brightness(2.2) contrast(0.45) saturate(0) blur(6px); transform: translateY(10px); }
          45%  { opacity: 1; }
          100% { opacity: 1; filter: none; transform: none; }
        }

        .pc {
          position: relative; display: flex; height: 100%; overflow: hidden;
          border-radius: 4px; text-decoration: none; color: #fff;
          background: #111; isolation: isolate;
          transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 500ms ease;
        }
        .pc-bg {
          position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -2;
          transition: transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .pc-shade { position: absolute; inset: 0; z-index: -1; }
        .pc-inner {
          display: flex; flex-direction: column; justify-content: flex-start;
          width: 100%; padding: 16px 18px 15px; gap: 10px;
        }
        .pc-kicker, .pc-foot {
          font-family: var(--font-mono); font-size: 10.5px; font-weight: 500;
          letter-spacing: 0.08em; text-transform: uppercase;
        }
        .pc-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
        .pc-title {
          font-size: clamp(19px, 1.7vw, 26px); font-weight: 700;
          line-height: 1.04; letter-spacing: -0.03em; max-width: 15ch;
          margin-top: auto;
        }
        .pc-metric {
          font-size: clamp(26px, 2.3vw, 36px); font-weight: 700;
          line-height: 1; letter-spacing: -0.045em; margin-top: auto;
        }
        .pc-play {
          display: inline-flex; align-items: center; justify-content: center;
          width: 34px; height: 34px; border-radius: 50%;
          background: #fff; color: #111;
        }
        @media (hover: hover) {
          .pc:hover { transform: translateY(-4px); box-shadow: 0 18px 40px rgba(0,0,0,0.18); }
          .pc:hover .pc-bg { transform: scale(1.05); }
        }
        .pc:focus-visible { outline: 2px solid var(--ink-strong); outline-offset: 3px; }

        /* Tesoro — black flag, gold type */
        .pc--tesoro { color: #d4b05a; }
        .pc--tesoro .pc-shade { background: linear-gradient(90deg, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.55) 55%, rgba(5,5,5,0.2) 100%); }
        .pc--tesoro .pc-title { text-transform: uppercase; letter-spacing: 0.01em; font-size: clamp(20px, 1.9vw, 30px); max-width: 17ch; }
        .pc--tesoro .pc-kicker, .pc--tesoro .pc-foot { color: #e6d3a1; }

        /* Quirq — prism art, lowercase voice */
        .pc--quirq .pc-bg { object-position: 96% 50%; }
        .pc--quirq .pc-shade { background: linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.85) 100%); }
        .pc--quirq .pc-title { text-transform: lowercase; font-weight: 600; letter-spacing: -0.04em; }

        /* Gaia — warm aerial, big number */
        .pc--gaia .pc-bg { inset: auto; top: 0; left: 0; width: 280%; height: 280%; }
        .pc--gaia .pc-shade { background: linear-gradient(180deg, rgba(20,8,0,0.5) 0%, rgba(20,8,0,0.2) 45%, rgba(20,8,0,0.75) 100%); }

        /* Money Talks — video frame */
        .pc--money .pc-bg { object-position: 70% 30%; }
        .pc--money .pc-shade { background: linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.88) 100%); }

        /* PL_Genesis — space */
        .pc--plg .pc-bg { filter: blur(3px) saturate(0.9); transform: scale(1.12); }
        .pc--plg .pc-shade { background: linear-gradient(180deg, rgba(0,0,12,0.7) 0%, rgba(0,0,12,0.45) 50%, rgba(0,0,12,0.88) 100%); }

        @media (max-width: 900px) {
          .pc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: none; grid-auto-rows: auto; gap: 10px; }
          .pc-cell-1, .pc-cell-2, .pc-cell-5 { grid-column: 1 / -1; grid-row: auto; }
          .pc-cell-3, .pc-cell-4 { grid-column: auto; grid-row: auto; }
          .pc-cell-1 { height: 220px; }
          .pc-cell-2 { height: 200px; }
          .pc-cell-3, .pc-cell-4 { height: 170px; }
          .pc-cell-5 { height: 150px; }
          .pc-title { font-size: 21px; max-width: 20ch; }
          .pc-metric { font-size: 26px; }
          .pc--quirq .pc-bg { left: auto; right: 0; width: 58%; object-position: 100% 50%; }
          .pc--quirq .pc-shade { background: linear-gradient(90deg, rgba(0,0,0,1) 40%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0.5) 100%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .pc-cell { animation: none; }
          .pc, .pc-bg { transition: none; }
        }
      ` }} />
    </div>
  )
}
