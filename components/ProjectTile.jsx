import Link from 'next/link'

function ExternalArrow({ size = 11 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function TileArt({ art, title }) {
  if (art.kind === 'image') {
    return (
      <img
        src={art.src}
        alt={art.alt || title}
        loading="lazy"
        style={{
          width: '100%', height: '100%', objectFit: 'cover', display: 'block',
          objectPosition: art.position || 'center',
        }}
      />
    )
  }
  if (art.kind === 'field') {
    return (
      <div role="img" aria-label={art.alt || title} style={{
        width: '100%', height: '100%', background: art.bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <img src={art.src} alt="" loading="lazy" style={{
          width: art.logoWidth !== 'auto' ? art.logoWidth : 'auto',
          height: art.logoHeight || 'auto',
          maxWidth: '70%', maxHeight: '90%', objectFit: 'contain', display: 'block',
        }} />
      </div>
    )
  }
  if (art.kind === 'quirq') {
    return (
      <div role="img" aria-label="Quirq wordmark beside iridescent brand artwork on black" style={{
        width: '100%', height: '100%', background: '#000',
        display: 'flex', alignItems: 'center',
      }}>
        <div style={{ flex: '0 0 44%', display: 'flex', justifyContent: 'center' }}>
          <img src="/work/quirq-logo.svg" alt="" loading="lazy" style={{ width: '68%', display: 'block' }} />
        </div>
        <div style={{ flex: '1 1 auto', height: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img src="/work/quirq-hero-art.png" alt="" loading="lazy" style={{ height: '140%', width: 'auto', display: 'block' }} />
        </div>
      </div>
    )
  }
  if (art.kind === 'title') {
    return (
      <div role="img" aria-label={`${art.brand} — ${art.titleText} title treatment`} style={{
        width: '100%', height: '100%', background: art.bg,
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '0 12%', gap: 14,
      }}>
        <span style={{
          fontSize: 13, fontWeight: 600, letterSpacing: '0.18em',
          textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)',
          position: 'absolute', top: '14%', left: '12%',
        }}>{art.brand}</span>
        <span style={{
          fontSize: 'clamp(26px, 2.6vw, 40px)', fontWeight: 400,
          letterSpacing: '-0.5px', color: '#fff', lineHeight: 1.1,
        }}>{art.titleText}</span>
        <span aria-hidden="true" style={{ width: '76%', height: 1, background: 'rgba(255,255,255,0.28)' }} />
      </div>
    )
  }
  return null
}

/**
 * One gallery tile: artwork + white caption area (name over credit).
 * Internal projects link to their case page, external ones open in a
 * new tab with a visible cue, static ones render without a link.
 */
export default function ProjectTile({ project, headingLevel = 'h3' }) {
  const H = headingLevel
  const isExternal = project.destinationMode === 'external'
  const isInternal = project.destinationMode === 'internal'

  const body = (
    <>
      <div className="ed-tile-art" style={{ position: 'relative' }}>
        <TileArt art={project.art} title={project.title} />
      </div>
      <div className="ed-tile-caption">
        <div className="ed-tile-text">
          <H className="ed-tile-name">
            {project.title}
            {isExternal && <span className="ed-tile-ext" aria-hidden="true"><ExternalArrow /></span>}
          </H>
          <p className="ed-tile-credit">{project.caption}</p>
        </div>
        {isExternal && project.externalCue && (
          <span className="ed-tile-cue" aria-hidden="true">{project.externalCue}</span>
        )}
      </div>
    </>
  )

  if (isInternal) {
    return (
      <Link href={`/work/${project.slug}`} className="ed-tile" aria-label={`${project.title} — ${project.caption}`}>
        {body}
      </Link>
    )
  }
  if (isExternal) {
    return (
      <a
        href={project.externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ed-tile"
        aria-label={project.externalLabel || `${project.title} — ${project.caption} (opens in a new tab)`}
      >
        {body}
      </a>
    )
  }
  return <div className="ed-tile ed-tile-static">{body}</div>
}
