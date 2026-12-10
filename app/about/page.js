import { about, site } from '../../data/site'

export const metadata = {
  title: 'About — Ryan Palmieri',
  description: about.intro,
}

function ExternalArrow({ size = 11 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function AboutPage() {
  return (
    <main style={{ width: '100%', backgroundColor: 'var(--paper)' }}>
      <section className="ed-container ed-about">
        <p className="ed-about-kicker">About</p>
        <h1 className="ed-about-heading">{about.heading}</h1>
        <p className="ed-about-intro">{about.intro}</p>

        <hr className="ed-rule" />

        {about.sections.map((s) => (
          <div className="ed-about-row" key={s.label}>
            <h2 className="ed-about-label">{s.label}</h2>
            <p className="ed-about-text">{s.body}</p>
          </div>
        ))}

        <hr className="ed-rule" />

        <div className="ed-about-row">
          <h2 className="ed-about-label">Selected roles</h2>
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
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .ed-about { padding-top: 56px; padding-bottom: 32px; }
        .ed-about-kicker {
          margin: 0 0 32px;
          font-family: var(--font-mono); font-size: 11px; font-weight: 500;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--ink-strong);
        }
        .ed-about-heading {
          margin: 0 0 28px; max-width: 900px;
          font-size: clamp(36px, 4.6vw, 68px); font-weight: 600;
          letter-spacing: -2px; line-height: 1.08; color: var(--ink-strong);
        }
        .ed-about-intro {
          margin: 0 0 52px; max-width: 820px;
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
          .ed-about-row { grid-template-columns: 1fr; gap: 12px; padding: 26px 0; }
        }
      ` }} />
    </main>
  )
}
