import { about, site } from '../data/site'

function ExternalArrow({ size = 11 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function AboutSection() {
  return (
    <section id="about" className="ed-about" aria-labelledby="about-heading">
      <div className="ed-container">
        <hr className="ed-rule" />
        <div className="ed-about-top">
          <figure className="ed-about-photo">
            <img src="/about-ryan.webp" alt="Ryan Palmieri speaking on a panel" loading="lazy" />
          </figure>
          <div>
            <p className="ed-about-kicker">About</p>
            <h2 id="about-heading" className="ed-about-heading">{about.heading}</h2>
            <p className="ed-about-intro">{about.intro}</p>
          </div>
        </div>

        <hr className="ed-rule" />

        {about.sections.map((s) => (
          <div className="ed-about-row" key={s.label}>
            <h3 className="ed-about-label">{s.label}</h3>
            <p className="ed-about-text">{s.body}</p>
          </div>
        ))}

        <hr className="ed-rule" />

        <div className="ed-about-row">
          <h3 className="ed-about-label">Recent roles</h3>
          <ul className="ed-about-roles" role="list">
            {about.roles.map((r) => (
              <li key={r.org} className="ed-about-role">
                <span className="ed-about-role-org">{r.org}</span>
                <span className="ed-about-role-title">{r.role}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="ed-about-actions">
          <a href={about.resumeUrl} target="_blank" rel="noopener noreferrer" className="ed-about-resume">
            Download résumé
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="ed-link ed-about-linkedin">
            LinkedIn <ExternalArrow />
          </a>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .ed-about { padding: 72px 0 16px; scroll-margin-top: 72px; }
        .ed-about-top {
          display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
          gap: 56px; align-items: end; padding: 48px 0 52px;
        }
        .ed-about-photo { margin: 0; overflow: hidden; background: #e9e9e9; }
        .ed-about-photo img {
          width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 30%; display: block;
          filter: grayscale(100%) contrast(1.05);
          transition: filter 600ms ease, transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ed-about-photo:hover img { filter: grayscale(0%); transform: scale(1.02); }
        .ed-about-kicker {
          margin: 0 0 24px;
          font-family: var(--font-mono); font-size: 11px; font-weight: 500;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--ink-strong);
        }
        .ed-about-heading {
          margin: 0 0 24px; max-width: 900px;
          font-size: clamp(36px, 4.6vw, 68px); font-weight: 600;
          letter-spacing: -2px; line-height: 1.04; color: var(--ink-strong);
        }
        .ed-about-intro {
          margin: 0; max-width: 760px;
          font-size: clamp(19px, 1.9vw, 24px); line-height: 1.5;
          color: var(--ink); letter-spacing: -0.3px;
        }
        .ed-about-row {
          display: grid; grid-template-columns: 280px 1fr; gap: 16px 48px;
          padding: 34px 0;
        }
        .ed-about-label {
          margin: 0; font-size: 20px; font-weight: 700;
          letter-spacing: -0.4px; color: var(--ink-strong);
        }
        .ed-about-text {
          margin: 0; max-width: 680px;
          font-size: 19px; line-height: 1.6; color: var(--ink);
        }
        .ed-about-roles { list-style: none; margin: 0; padding: 0; max-width: 680px; }
        .ed-about-role {
          display: flex; justify-content: space-between; align-items: baseline;
          gap: 24px; padding: 10px 0;
        }
        .ed-about-role-org { font-size: 18px; font-weight: 700; color: var(--ink-strong); }
        .ed-about-role-title { font-size: 16px; color: var(--ink-muted); text-align: right; }
        .ed-about-actions {
          display: flex; align-items: center; gap: 28px;
          padding: 16px 0 24px; flex-wrap: wrap;
        }
        .ed-about-resume {
          display: inline-flex; align-items: center;
          background: var(--ink-strong); color: #fff;
          font-size: 15px; font-weight: 600; letter-spacing: -0.1px;
          padding: 13px 22px; text-decoration: none;
        }
        .ed-about-resume:hover, .ed-about-resume:focus-visible { background: var(--ink-soft); }
        .ed-about-linkedin { display: inline-flex; align-items: center; gap: 5px; font-size: 16px; font-weight: 500; }
        @media (max-width: 820px) {
          .ed-about { padding-top: 48px; }
          .ed-about-top { grid-template-columns: 1fr; gap: 28px; padding: 32px 0 36px; }
          .ed-about-photo { max-width: 320px; }
          .ed-about-row { grid-template-columns: 1fr; gap: 12px; padding: 26px 0; }
        }
        @media (hover: none) { .ed-about-photo img { filter: none; } }
        @media (prefers-reduced-motion: reduce) { .ed-about-photo img { transition: none; } }
      ` }} />
    </section>
  )
}
