'use client'
import { useEffect, useRef } from 'react'

/** Thin progress bar across the top of the viewport that fills as you scroll. */
export default function ScrollProgress() {
  const ref = useRef(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const p = max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0
      if (ref.current) ref.current.style.transform = `scaleX(${p})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div aria-hidden="true" style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 300,
      height: 2, pointerEvents: 'none',
    }}>
      <div ref={ref} style={{
        width: '100%', height: '100%',
        background: 'var(--ink-strong)',
        transform: 'scaleX(0)',
        transformOrigin: 'left center',
        willChange: 'transform',
      }} />
    </div>
  )
}
