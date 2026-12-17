import Link from 'next/link'
import { works as staticWorks } from '../../../data/works'
import { caseStudies } from '../../../data/site'
import { client } from '../../../lib/sanity/client'
import LegacyCaseStudy from '../../../components/LegacyCaseStudy'
import { applyLegacyFixes } from '../../../data/legacyFixes'
import Quotes from '../../../components/Quotes'

export const revalidate = 10

function toEmbed(url) {
  if (!url) return null
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?/)
  if (vm) return `https://player.vimeo.com/video/${vm[1]}?${vm[2] ? `h=${vm[2]}&` : ''}title=1&byline=0&portrait=0`
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/)
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?rel=0&modestbranding=1`
  return null
}

async function getWork(slug) {
  try {
    const { workBySlugQuery } = await import('../../../lib/sanity/queries')
    const data = await client.fetch(workBySlugQuery, { slug })
    if (data) return applyLegacyFixes(slug, data)
  } catch {}
  return applyLegacyFixes(slug, staticWorks.find(w => w.slug === slug) || null)
}

export async function generateMetadata({ params }) {
  const cs = caseStudies[params.slug]
  if (cs) {
    return {
      title: `${cs.title} — Ryan Palmieri`,
      description: cs.intro,
      alternates: { canonical: `/work/${params.slug}` },
    }
  }
  const w = await getWork(params.slug)
  return {
    title: w ? `${w.title} — Ryan Palmieri` : 'Work — Ryan Palmieri',
    ...(w?.summary ? { description: w.summary } : {}),
    alternates: { canonical: `/work/${params.slug}` },
  }
}

function ExternalArrow({ size = 11 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CaseHeader({ cs }) {
  return (
    <section className="ed-container ed-case-head">
      <div className="ed-case-topline">
        <Link href="/work" className="ed-link ed-case-back">← All work</Link>
        <span className="ed-case-category">{cs.category}</span>
      </div>
      <h1 className="ed-case-title">{cs.title}</h1>
      {cs.intro && <p className="ed-case-intro">{cs.intro}</p>}
      <div className="ed-case-meta">
        <div>
          <span className="ed-case-meta-label">Role</span>
          <span className="ed-case-meta-value">{cs.role}</span>
        </div>
        <div>
          <span className="ed-case-meta-label">Scope</span>
          <span className="ed-case-meta-value">{cs.scope}</span>
        </div>
        {cs.period && (
          <div>
            <span className="ed-case-meta-label">When</span>
            <span className="ed-case-meta-value">{cs.period}</span>
          </div>
        )}
      </div>
    </section>
  )
}

function CaseHero({ hero, title, fullBleed }) {
  if (hero.kind === 'field') {
    return (
      <section className="ed-case-hero-bleed" style={{
        background: hero.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
        minHeight: 'clamp(260px, 38vw, 520px)', padding: '48px 0',
      }}>
        <img src={hero.src} alt={hero.alt || title} style={{ maxHeight: 'clamp(200px, 30vw, 420px)', width: 'auto', display: 'block' }} />
      </section>
    )
  }
  if (hero.kind === 'quirq') {
    return (
      <section className="ed-case-hero-bleed" role="img" aria-label="Quirq wordmark beside iridescent brand artwork on black" style={{
        background: '#000', display: 'flex', alignItems: 'center', overflow: 'hidden',
        minHeight: 'clamp(260px, 36vw, 500px)',
      }}>
        <div style={{ flex: '0 0 44%', display: 'flex', justifyContent: 'center' }}>
          <img src="/work/quirq-logo.svg" alt="" style={{ width: '58%', display: 'block' }} />
        </div>
        <div style={{ flex: '1 1 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', maxHeight: '100%' }}>
          <img src="/work/quirq-hero-art.png" alt="" style={{ width: '70%', display: 'block' }} />
        </div>
      </section>
    )
  }
  const embed = hero.kind === 'video' ? toEmbed(hero.videoUrl) : null
  const inner = hero.kind === 'video' ? (
    <>
      <div className="ed-case-video">
        <iframe
          src={embed}
          title={title}
          loading="lazy"
          allow="fullscreen; picture-in-picture"
          allowFullScreen
          style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
        />
      </div>
      <div className="ed-case-watch">
        <a href={hero.videoUrl} target="_blank" rel="noopener noreferrer" className="ed-link" aria-label={`${hero.watchLabel} (opens in a new tab)`}>
          {hero.watchLabel} <ExternalArrow />
        </a>
      </div>
    </>
  ) : (
    <img src={hero.src} alt={hero.alt || title} style={{ width: '100%', display: 'block' }} />
  )

  if (fullBleed) {
    return <section className="ed-case-hero-bleed">{inner}</section>
  }
  return <section className="ed-container" style={{ paddingTop: 8 }}>{inner}</section>
}

function CaseBody({ cs }) {
  return (
    <section className="ed-container ed-case-body">
      {cs.myRole && (
        <div className="ed-case-row">
          <h2 className="ed-case-row-label">My role</h2>
          <p className="ed-case-row-text">{cs.myRole}</p>
        </div>
      )}
      {cs.stats && cs.stats.length > 0 && (
        <ul className="ed-case-stats" role="list" aria-label="By the numbers">
          {cs.stats.map((st) => (
            <li key={st.label} className="ed-case-stat">
              <span className="ed-case-stat-metric">{st.metric}</span>
              <span className="ed-case-stat-label">{st.label}</span>
            </li>
          ))}
        </ul>
      )}
      {(cs.sections || []).map((s) => (
        <div className="ed-case-row" key={s.heading} id={s.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}>
          <h2 className="ed-case-row-label">{s.heading}</h2>
          <div>
            {s.body && <p className="ed-case-row-text">{s.body}</p>}
            {s.items && s.items.length > 0 && (
              <ul className="ed-case-row-list">
                {s.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            )}
          </div>
        </div>
      ))}
      {cs.coverage && cs.coverage.length > 0 && (
        <div className="ed-case-coverage">
          <hr className="ed-rule" />
          <h2 className="ed-case-coverage-label">Coverage &amp; receipts</h2>
          <ul className="ed-case-coverage-list" role="list">
            {cs.coverage.map((c) => (
              <li key={c.url} className="ed-case-coverage-row">
                <div>
                  <p className="ed-case-coverage-headline">{c.label}</p>
                  <p className="ed-case-coverage-note">{c.note}</p>
                </div>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="ed-link ed-case-coverage-link" aria-label={`${c.linkLabel} (opens in a new tab)`}>
                  {c.linkLabel} <ExternalArrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {cs.gallery && cs.gallery.length > 0 && (
        <div className={`ed-case-gallery${cs.galleryLayout === 'natural' ? ' ed-case-gallery--natural' : ''}`}>
          {cs.gallery.map((g) => (
            <figure key={g.src} className="ed-case-gallery-item">
              <img src={g.src} alt={g.alt} loading="lazy" />
              {g.caption && <figcaption>{g.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
      {cs.result && (
        <div className="ed-case-result">
          <hr className="ed-rule" />
          <p className="ed-case-metric">{cs.result.metric}</p>
          <p className="ed-case-metric-label">{cs.result.label}</p>
        </div>
      )}
      <Quotes quotes={cs.quote} heading="Testimonial" bare />
      <div className="ed-case-nav">
        <Link href="/work" className="ed-link">All work ←</Link>
        {cs.nextSlug && (
          <Link href={`/work/${cs.nextSlug}`} className="ed-case-next">
            Next project: {cs.nextTitle} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </section>
  )
}

function CaseStyles() {
  return (
    <style dangerouslySetInnerHTML={{ __html: `
      .ed-case-head { padding-top: 48px; padding-bottom: 36px; }
      .ed-case-topline {
        display: flex; justify-content: space-between; align-items: baseline;
        margin-bottom: 28px; gap: 16px;
      }
      .ed-case-back { font-size: 15px; font-weight: 500; }
      .ed-case-category {
        font-family: var(--font-mono); font-size: 11px; font-weight: 500;
        letter-spacing: 0.08em; text-transform: uppercase;
        color: var(--ink-muted);
      }
      .ed-case-title {
        margin: 0 0 18px;
        font-size: clamp(38px, 5vw, 70px); font-weight: 600;
        letter-spacing: -2px; line-height: 1.04; color: var(--ink-strong);
      }
      .ed-case-intro {
        margin: 0 0 36px; max-width: 760px;
        font-size: clamp(18px, 1.8vw, 23px); line-height: 1.45;
        color: var(--ink); font-weight: 400; letter-spacing: -0.3px;
      }
      .ed-case-meta {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 24px;
        max-width: 960px;
      }
      .ed-case-stats {
        list-style: none; margin: 16px 0 28px; padding: 0;
        display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        border-top: 1px solid var(--rule); border-bottom: 1px solid var(--rule);
      }
      .ed-case-stat {
        display: flex; flex-direction: column; gap: 10px;
        padding: 26px 24px 26px 0;
      }
      .ed-case-stat + .ed-case-stat { padding-left: 24px; border-left: 1px solid var(--rule); }
      .ed-case-stat-metric {
        font-size: clamp(34px, 3.6vw, 52px); font-weight: 500;
        letter-spacing: -1.5px; line-height: 1; color: var(--ink-strong);
      }
      .ed-case-stat-label { font-size: 14.5px; line-height: 1.45; color: var(--ink-muted); max-width: 260px; }
      @media (max-width: 700px) {
        .ed-case-stats { grid-template-columns: 1fr 1fr; }
        .ed-case-stat, .ed-case-stat + .ed-case-stat { padding: 20px 12px 20px 0; border-left: 0; }
      }
      .ed-case-meta-label {
        display: block; font-family: var(--font-mono);
        font-size: 11px; font-weight: 500;
        letter-spacing: 0.08em; text-transform: uppercase;
        color: var(--ink-faint); margin-bottom: 6px;
      }
      .ed-case-meta-value { font-size: 18px; color: var(--ink-strong); }
      .ed-case-hero-bleed { width: 100%; }
      .ed-case-hero-bleed img { width: 100%; height: auto; }
      .ed-case-video {
        width: 100%; aspect-ratio: 16 / 9; background: #111; overflow: hidden;
      }
      .ed-case-watch { display: flex; justify-content: flex-end; padding-top: 12px; font-size: 15px; }
      .ed-case-watch a { display: inline-flex; align-items: center; gap: 5px; font-weight: 500; }
      .ed-case-body { padding-top: 56px; padding-bottom: 48px; }
      .ed-case-row { scroll-margin-top: 110px; }
      .ed-case-row {
        display: grid; grid-template-columns: 280px 1fr; gap: 24px 48px;
        padding: 20px 0;
      }
      .ed-case-row-label {
        margin: 0; font-size: 20px; font-weight: 700;
        letter-spacing: -0.4px; color: var(--ink-strong);
      }
      .ed-case-row-text {
        margin: 0; max-width: 680px;
        font-size: 19px; line-height: 1.55; color: var(--ink);
      }
      .ed-case-row-text + .ed-case-row-list { margin-top: 14px; }
      .ed-case-row-list {
        margin: 0; padding: 0 0 0 1.1em; max-width: 680px;
        font-size: 19px; line-height: 1.55; color: var(--ink);
        display: grid; gap: 8px; list-style: disc outside;
      }
      .ed-case-row-list li { display: list-item; padding-left: 4px; }
      .ed-case-row-list li::marker { color: var(--ink-muted); }
      .ed-case-coverage { padding-top: 28px; margin-top: 10px; }
      .ed-case-coverage-label {
        font-family: var(--font-mono); font-size: 11px; font-weight: 500;
        letter-spacing: 0.08em; text-transform: uppercase;
        color: var(--ink-faint); margin: 26px 0 4px;
      }
      .ed-case-coverage-list { list-style: none; margin: 0; padding: 0; }
      .ed-case-coverage-row {
        display: flex; justify-content: space-between; align-items: baseline;
        gap: 24px; padding: 16px 0; border-bottom: 1px solid var(--rule);
      }
      .ed-case-coverage-row:last-child { border-bottom: 0; }
      .ed-case-coverage-headline { margin: 0 0 3px; font-size: 17px; font-weight: 600; letter-spacing: -0.3px; color: var(--ink-strong); }
      .ed-case-coverage-note { margin: 0; font-size: 14px; color: var(--ink-muted); max-width: 560px; }
      .ed-case-coverage-link { display: inline-flex; align-items: center; gap: 5px; font-size: 14px; font-weight: 500; white-space: nowrap; }
      @media (max-width: 700px) {
        .ed-case-coverage-row { flex-direction: column; gap: 8px; }
      }
      .ed-case-gallery {
        display: grid; grid-template-columns: 1fr 1fr; gap: 2px;
        margin: 36px 0 8px;
      }
      .ed-case-gallery-item { margin: 0; }
      .ed-case-gallery--natural { display: block; columns: 2; column-gap: 12px; }
      .ed-case-gallery--natural .ed-case-gallery-item { break-inside: avoid; margin-bottom: 12px; }
      .ed-case-gallery--natural .ed-case-gallery-item img,
      .ed-case-gallery--natural .ed-case-gallery-item:last-child:nth-child(odd) img { aspect-ratio: auto; height: auto; }
      .ed-case-gallery-item:last-child:nth-child(odd) { grid-column: 1 / -1; }
      .ed-case-gallery-item:last-child:nth-child(odd) img { aspect-ratio: 16 / 7; }
      .ed-case-gallery-item img {
        width: 100%; aspect-ratio: 479 / 300; object-fit: cover; display: block;
        background: #111;
      }
      .ed-case-gallery-item figcaption {
        font-family: var(--font-mono);
        font-size: 10.5px; letter-spacing: 0.06em; text-transform: uppercase;
        color: var(--ink-muted); padding: 10px 2px 0;
      }
      @media (max-width: 700px) {
        .ed-case-gallery { grid-template-columns: 1fr; }
        .ed-case-gallery--natural { columns: 1; }
      }
      .ed-case-result { padding: 28px 0 8px; }
      .ed-case-metric {
        margin: 36px 0 8px;
        font-size: clamp(44px, 5.4vw, 72px); font-weight: 500;
        letter-spacing: -2px; color: var(--ink-strong); line-height: 1;
      }
      .ed-case-metric-label { margin: 0; font-size: 15px; color: var(--ink-muted); }
      .ed-case-nav {
        display: flex; justify-content: space-between; align-items: baseline;
        gap: 16px; margin-top: 72px; padding-top: 28px;
        border-top: 1px solid var(--rule);
        font-size: 16px;
      }
      .ed-case-next { color: var(--ink-strong); text-decoration: none; font-weight: 500; }
      .ed-case-next:hover, .ed-case-next:focus-visible {
        text-decoration: underline; text-underline-offset: 3px;
      }
      @media (max-width: 820px) {
        .ed-case-row { grid-template-columns: 1fr; gap: 10px; padding: 16px 0; }
      }
      @media (max-width: 520px) {
        .ed-case-meta { grid-template-columns: 1fr; gap: 18px; }
      }
    ` }} />
  )
}

export default async function ProjectPage({ params }) {
  const cs = caseStudies[params.slug]

  if (cs) {
    return (
      <main style={{ width: '100%', backgroundColor: 'var(--paper)' }}>
        <CaseHeader cs={cs} />
        <CaseHero hero={cs.hero} title={cs.title} fullBleed={cs.layout === 'brand'} />
        <CaseBody cs={cs} />
        <CaseStyles />
      </main>
    )
  }

  const p = await getWork(params.slug)
  if (!p) {
    return (
      <main style={{ padding: '120px var(--ed-pad)', maxWidth: 'var(--ed-column)', margin: '0 auto' }}>
        <h1>Project not found</h1>
      </main>
    )
  }
  return <LegacyCaseStudy p={p} slug={params.slug} />
}

export function generateStaticParams() {
  const legacy = staticWorks.map(w => ({ slug: w.slug }))
  const featured = Object.keys(caseStudies).map(slug => ({ slug }))
  const seen = new Set()
  return [...featured, ...legacy].filter(({ slug }) => {
    if (seen.has(slug)) return false
    seen.add(slug)
    return true
  })
}
