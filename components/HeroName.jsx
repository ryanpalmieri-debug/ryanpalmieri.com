'use client'
import { useEffect, useRef } from 'react'

const LINES = [
  { text: 'Ryan', img: '/work/quirq-hero-art.png', cls: '' },
  { text: 'Palmieri', img: '/work/gaia-token2049.png', cls: 'ed-heroname-line2' },
]

/**
 * Viewport-scale name. Solid ink by default; under the cursor, work imagery
 * shows through the letterforms. Lines drift slightly toward each other on
 * scroll. Touch devices and reduced-motion users get the static version.
 */
export default function HeroName() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const overlays = Array.from(root.querySelectorAll('.ed-heroname-ink'))
    const lines = Array.from(root.querySelectorAll('.ed-heroname-line'))

    let raf = 0
    let cx = 0
    let cy = 0
    const apply = () => {
      raf = 0
      for (const el of overlays) {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', `${cx - r.left}px`)
        el.style.setProperty('--my', `${cy - r.top}px`)
      }
    }
    const onMove = (e) => {
      cx = e.clientX
      cy = e.clientY
      root.classList.add('is-inked')
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const onLeave = () => root.classList.remove('is-inked')
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let sraf = 0
    const onScroll = () => {
      if (sraf) return
      sraf = requestAnimationFrame(() => {
        sraf = 0
        const y = Math.min(window.scrollY, 520)
        lines.forEach((el, i) => {
          el.style.transform = `translateX(${(i === 0 ? 1 : -1) * y * 0.07}px)`
        })
      })
    }
    if (!reduced) window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      if (!reduced) window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
      if (sraf) cancelAnimationFrame(sraf)
    }
  }, [])

  return (
    <div className="ed-heroname" ref={rootRef} aria-hidden="true">
      {LINES.map((l) => (
        <p key={l.text} className={`ed-heroname-line ${l.cls}`}>
          {l.text}
          <span className="ed-heroname-ink" style={{ backgroundImage: `url(${l.img})` }}>
            {l.text}
          </span>
        </p>
      ))}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .ed-heroname-ink {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
          -webkit-mask-image: radial-gradient(circle 190px at var(--mx, -999px) var(--my, -999px), #000 0%, #000 42%, transparent 100%);
          mask-image: radial-gradient(circle 190px at var(--mx, -999px) var(--my, -999px), #000 0%, #000 42%, transparent 100%);
        }
        .ed-heroname.is-inked .ed-heroname-ink { opacity: 1; }
        @media (hover: none) {
          .ed-heroname-ink { display: none; }
        }
      `,
        }}
      />
    </div>
  )
}
