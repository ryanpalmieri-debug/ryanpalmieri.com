'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

function ArrowRight({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7H13M13 7L8 2M13 7L8 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function RowInner({ p }) {
  return (
    <>
      <span className="ed-wl-text">
        <span className="ed-wl-title">{p.title}</span>
        <span className="ed-wl-role">{p.caption}</span>
      </span>
      {p.art?.src && (
        <img
          className="ed-wl-thumb"
          src={p.art.src}
          alt=""
          loading="lazy"
          decoding="async"
          style={p.art.position ? { objectPosition: p.art.position } : undefined}
        />
      )}
      <span className="ed-wl-arrow" aria-hidden="true">
        {p.destinationMode === 'static' ? null : <ArrowRight />}
      </span>
    </>
  )
}

function Row({ p, idx, onEnter, onLeave }) {
  const handlers = {
    onPointerEnter: () => onEnter(idx, null),
    onPointerLeave: onLeave,
    onFocus: (e) => onEnter(idx, e.currentTarget),
    onBlur: onLeave,
  }
  if (p.destinationMode === 'internal') {
    return (
      <Link href={`/work/${p.slug}${p.anchor ? `#${p.anchor}` : ''}`} className="ed-wl-row" aria-label={`${p.title} — ${p.caption}`} {...handlers}>
        <RowInner p={p} />
      </Link>
    )
  }
  if (p.destinationMode === 'external') {
    return (
      <a href={p.externalUrl} target="_blank" rel="noopener noreferrer" className="ed-wl-row"
        aria-label={p.externalLabel || `${p.title} — ${p.caption} (opens in a new tab)`} {...handlers}>
        <RowInner p={p} />
      </a>
    )
  }
  return (
    <div className="ed-wl-row ed-wl-row-static" {...handlers}>
      <RowInner p={p} />
    </div>
  )
}

export default function WorkList({ projects, columns }) {
  const byKey = Object.fromEntries(projects.map((p) => [p.key, p]))
  const groups = columns.map((c) => ({ ...c, rows: c.items.map((k) => byKey[k]).filter(Boolean) }))
  const flat = groups.flatMap((g) => g.rows)

  const rootRef = useRef(null)
  const cardRef = useRef(null)
  const target = useRef({ x: 0, y: 0 })
  const pos = useRef({ x: 0, y: 0 })
  const raf = useRef(0)
  const hideTimer = useRef(0)
  const fine = useRef(false)
  const reduced = useRef(false)
  const [active, setActive] = useState(-1)
  const [armed, setArmed] = useState(false)

  // Only fine pointers with hover get the floating preview; load its images when the list nears the viewport.
  useEffect(() => {
    const mqFine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => { fine.current = mqFine.matches; reduced.current = mqReduce.matches }
    sync()
    mqFine.addEventListener('change', sync)
    mqReduce.addEventListener('change', sync)
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting) && fine.current) { setArmed(true); io.disconnect() }
    }, { rootMargin: '600px 0px' })
    if (rootRef.current) io.observe(rootRef.current)
    return () => {
      mqFine.removeEventListener('change', sync)
      mqReduce.removeEventListener('change', sync)
      io.disconnect()
      cancelAnimationFrame(raf.current)
      clearTimeout(hideTimer.current)
    }
  }, [])

  const paint = () => {
    const el = cardRef.current
    if (el) el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`
  }

  const tick = () => {
    const k = reduced.current ? 1 : 0.16
    pos.current.x += (target.current.x - pos.current.x) * k
    pos.current.y += (target.current.y - pos.current.y) * k
    paint()
    const settled = Math.abs(target.current.x - pos.current.x) < 0.3 && Math.abs(target.current.y - pos.current.y) < 0.3
    raf.current = settled ? 0 : requestAnimationFrame(tick)
  }

  const kick = () => { if (!raf.current) raf.current = requestAnimationFrame(tick) }

  const onMove = (e) => {
    if (!fine.current || e.pointerType !== 'mouse') return
    target.current = { x: e.clientX, y: e.clientY }
    kick()
  }

  const onEnter = (idx, focusEl) => {
    clearTimeout(hideTimer.current)
    if (focusEl) {
      // Keyboard focus: anchor the preview beside the focused row instead of the cursor.
      const r = focusEl.getBoundingClientRect()
      target.current = { x: r.left + r.width * 0.56, y: r.top + r.height / 2 }
      pos.current = { ...target.current }
      paint()
    } else if (active === -1) {
      pos.current = { ...target.current }
      paint()
    }
    setActive(idx)
  }

  const onLeave = () => {
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setActive(-1), 120)
  }

  useEffect(() => {
    if (active === -1) return
    const onKey = (e) => { if (e.key === 'Escape') setActive(-1) }
    const onScroll = () => setActive(-1)
    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('scroll', onScroll) }
  }, [active])

  let idx = -1
  return (
    <section className="ed-work" aria-labelledby="selected-work-heading">
      <div className="ed-container">
        <h2 id="selected-work-heading" className="ed-selected-heading">Selected work</h2>
        <div ref={rootRef} className={`ed-wl${active > -1 ? ' is-hovering' : ''}`} onPointerMove={onMove}>
          {groups.map((g, gi) => (
            <div key={g.key} className="ed-wl-group">
              <h3 className="ed-wl-group-heading">
                <span className="ed-wl-group-num" aria-hidden="true">{String(gi + 1).padStart(2, '0')}</span>
                <span className="ed-wl-group-name">{g.heading}</span>
                <span className="ed-wl-group-count" aria-hidden="true">({g.rows.length})</span>
              </h3>
              <ul className="ed-wl-list" role="list">
                {g.rows.map((p) => {
                  idx += 1
                  const i = idx
                  return (
                    <li key={p.key} className={active === i ? 'is-active' : undefined}>
                      <Row p={p} idx={i} onEnter={onEnter} onLeave={onLeave} />
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}

          <div ref={cardRef} className={`ed-wl-card${active > -1 ? ' is-visible' : ''}`} aria-hidden="true">
            <div className="ed-wl-card-frame">
              {armed && flat.map((p, i) => (
                <img
                  key={p.key}
                  src={p.art?.src}
                  alt=""
                  decoding="async"
                  className={i === active ? 'is-on' : undefined}
                  style={p.art?.position ? { objectPosition: p.art.position } : undefined}
                />
              ))}
            </div>
            <span className="ed-wl-view">{active > -1 && flat[active]?.destinationMode === 'static' ? 'Still' : 'View'}</span>
          </div>
        </div>

        <div className="ed-allwork-row">
          <Link href="/work" className="ed-allwork-btn">
            All work <ArrowRight />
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
        .ed-wl { position: relative; }
        .ed-wl-group + .ed-wl-group { margin-top: 44px; }
        .ed-wl-group-heading {
          display: flex; align-items: baseline; gap: 14px;
          margin: 0; padding: 0 0 12px;
          border-bottom: 1px solid var(--ink-strong);
          font-family: var(--font-mono); font-size: 12px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-strong);
        }
        .ed-wl-group-num, .ed-wl-group-count { color: var(--ink-muted); }
        .ed-wl-group-count { margin-left: auto; }
        .ed-wl-list { list-style: none; margin: 0; padding: 0; }
        .ed-wl-list > li { border-bottom: 1px solid var(--rule); }
        .ed-wl-row {
          display: grid; grid-template-columns: 1fr auto 28px; align-items: center; gap: 24px;
          padding: 18px 0;
          color: var(--ink-strong); text-decoration: none;
          transition: opacity 300ms ease;
        }
        .ed-wl-text {
          display: flex; align-items: baseline; justify-content: space-between; gap: 24px;
          min-width: 0;
        }
        .ed-wl-title {
          font-size: clamp(28px, 3.4vw, 50px); font-weight: 600;
          letter-spacing: -0.035em; line-height: 1.04;
          transition: transform 450ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ed-wl-role {
          flex: 0 0 auto; text-align: right;
          font-size: 16px; color: var(--ink-muted);
        }
        .ed-wl-thumb { display: none; }
        .ed-wl-arrow {
          display: inline-flex; justify-content: flex-end;
          transition: transform 450ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ed-wl-row:focus-visible { outline: 2px solid var(--ink-strong); outline-offset: 4px; }

        .ed-wl-card {
          position: fixed; left: 0; top: 0; z-index: 40;
          width: clamp(240px, 24vw, 380px);
          pointer-events: none;
          opacity: 0;
          transition: opacity 220ms ease;
          will-change: transform, opacity;
        }
        .ed-wl-card.is-visible { opacity: 1; }
        .ed-wl-card-frame {
          position: relative; width: 100%; aspect-ratio: 4 / 3; overflow: hidden;
          background: #111;
          transform: scale(0.82);
          transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.18);
        }
        .ed-wl-card.is-visible .ed-wl-card-frame { transform: scale(1); }
        .ed-wl-card-frame img {
          position: absolute; inset: 0; width: 100%; height: 100%;
          object-fit: cover; display: block;
          opacity: 0; transition: opacity 260ms ease;
        }
        .ed-wl-card-frame img.is-on { opacity: 1; }
        .ed-wl-view {
          position: absolute; left: 50%; top: 50%;
          width: 76px; height: 76px; margin: -38px 0 0 -38px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background: var(--ink-strong); color: var(--paper);
          font-size: 15px; font-weight: 500; letter-spacing: -0.1px;
          transform: scale(0); transition: transform 380ms cubic-bezier(0.22, 1, 0.36, 1) 60ms;
        }
        .ed-wl-card.is-visible .ed-wl-view { transform: scale(1); }

        @media (hover: hover) and (pointer: fine) {
          .ed-wl.is-hovering .ed-wl-row { opacity: 0.32; }
          .ed-wl.is-hovering li.is-active .ed-wl-row { opacity: 1; }
          li.is-active .ed-wl-title { transform: translateX(14px); }
          li.is-active .ed-wl-arrow { transform: translateX(6px); }
        }
        @media (hover: none), (pointer: coarse) {
          .ed-wl-card { display: none; }
          .ed-wl-row { grid-template-columns: 1fr 104px; gap: 16px; padding: 14px 0; }
          .ed-wl-text { flex-direction: column; align-items: flex-start; gap: 4px; }
          .ed-wl-title { font-size: clamp(22px, 6vw, 30px); }
          .ed-wl-role { text-align: left; font-size: 14px; }
          .ed-wl-thumb {
            display: block; width: 104px; aspect-ratio: 4 / 3; object-fit: cover; background: #111;
          }
          .ed-wl-arrow { display: none; }
        }
        @media (max-width: 700px) {
          .ed-wl-text { flex-direction: column; align-items: flex-start; gap: 4px; }
          .ed-wl-role { text-align: left; font-size: 14px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ed-wl-card, .ed-wl-card-frame, .ed-wl-card-frame img, .ed-wl-view, .ed-wl-title, .ed-wl-arrow { transition: none; }
          .ed-wl-card-frame { transform: none; }
        }

        .ed-allwork-row { display: flex; justify-content: center; padding: 48px 0 16px; }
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
      ` }} />
    </section>
  )
}
