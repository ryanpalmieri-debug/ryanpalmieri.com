import { site } from '../data/site'

function ExternalArrow({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer id="contact" className="ed-footer">
      <div className="ed-container">
        <hr className="ed-rule" />
        <div className="ed-footer-row">
          <div>
            <h2 className="ed-footer-heading">Let’s talk.</h2>
            <p className="ed-footer-availability">{site.availability}</p>
          </div>
          <div className="ed-footer-links">
            <a href={`mailto:${site.email}`} className="ed-link ed-footer-email">
              {site.email} <ExternalArrow />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="ed-link ed-footer-li">
              LinkedIn <ExternalArrow size={10} />
            </a>
          </div>
        </div>
        <p className="ed-footer-wordmark" aria-hidden="true">Ryan Palmieri</p>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .ed-footer { padding: 24px 0 72px; background: var(--paper); }
        .ed-footer-row {
          display: flex; justify-content: space-between; align-items: flex-start;
          gap: 32px; padding-top: 48px; flex-wrap: wrap;
        }
        .ed-footer-heading {
          margin: 0 0 14px;
          font-size: clamp(30px, 3vw, 40px); font-weight: 600;
          letter-spacing: -1px; color: var(--ink-strong);
        }
        .ed-footer-availability {
          margin: 0; max-width: 560px;
          font-size: 16px; line-height: 1.6; color: var(--ink-soft);
        }
        .ed-footer-links {
          display: flex; flex-direction: column; align-items: flex-end; gap: 12px;
          padding-top: 10px;
        }
        .ed-footer-email {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: clamp(17px, 1.6vw, 20px); font-weight: 500;
        }
        .ed-footer-li {
          display: inline-flex; align-items: center; gap: 5px;
          font-size: 15px;
        }
        .ed-footer-wordmark {
          margin: 72px 0 0;
          font-size: clamp(56px, 11.5vw, 168px);
          font-weight: 700;
          letter-spacing: -0.04em;
          line-height: 0.95;
          color: var(--ink-strong);
          white-space: nowrap;
          user-select: none;
        }
        @media (max-width: 700px) {
          .ed-footer-row { flex-direction: column; }
          .ed-footer-links { align-items: flex-start; padding-top: 0; }
          .ed-footer-wordmark { margin-top: 48px; white-space: normal; }
        }
      ` }} />
    </footer>
  )
}
