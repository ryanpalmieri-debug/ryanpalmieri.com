/**
 * Testimonials. Renders nothing until real quotes are added to `quotes` in
 * data/site.js (home page) or a case study's `quote` field. Never paraphrase:
 * use each person's exact words, with their approval.
 *
 * Quote shape: { text, name, title, company, href? }
 */
export default function Quotes({ quotes, heading = 'What people say', bare = false }) {
  const list = (Array.isArray(quotes) ? quotes : quotes ? [quotes] : []).filter((q) => q?.text && q?.name)
  if (list.length === 0) return null
  return (
    <section className="ed-quotes" aria-labelledby="quotes-heading">
      <div className={bare ? undefined : 'ed-container'}>
        <h2 id="quotes-heading" className="ed-quotes-heading">{heading}</h2>
        <ul className={`ed-quotes-grid ed-quotes-n${Math.min(list.length, 3)}`} role="list">
          {list.map((q) => (
            <li key={q.name} className="ed-quote">
              <blockquote className="ed-quote-text">“{q.text}”</blockquote>
              <p className="ed-quote-who">
                {q.href ? (
                  <a href={q.href} target="_blank" rel="noopener noreferrer" className="ed-link">{q.name}</a>
                ) : q.name}
                <span className="ed-quote-role">{[q.title, q.company].filter(Boolean).join(', ')}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .ed-quotes { padding: 24px 0 40px; }
        .ed-quotes-heading {
          margin: 0 0 14px;
          font-family: var(--font-mono); font-size: 11px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-muted);
        }
        .ed-quotes-grid {
          list-style: none; margin: 0; padding: 0;
          display: grid; gap: 32px; border-top: 1px solid var(--ink-strong); padding-top: 24px;
        }
        .ed-quotes-n2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .ed-quotes-n3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .ed-quote { display: flex; flex-direction: column; gap: 16px; }
        .ed-quote-text {
          margin: 0; font-size: clamp(19px, 1.7vw, 24px); font-weight: 500;
          letter-spacing: -0.02em; line-height: 1.35; color: var(--ink-strong);
        }
        .ed-quote-who { margin: 0; display: flex; flex-direction: column; gap: 2px; font-size: 15px; font-weight: 600; color: var(--ink-strong); }
        .ed-quote-role { font-weight: 400; color: var(--ink-muted); }
        @media (max-width: 800px) {
          .ed-quotes-n2, .ed-quotes-n3 { grid-template-columns: 1fr; }
        }
      ` }} />
    </section>
  )
}
