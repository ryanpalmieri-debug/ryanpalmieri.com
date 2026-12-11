'use client'

import { useEffect, useRef, useState } from 'react'

// Splits "700K+" → { prefix: '', value: 700, suffix: 'K+', commas: false, decimals: 0 }
function parse(text) {
  const m = String(text).match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/)
  if (!m) return null
  const raw = m[2]
  const decimals = raw.includes('.') ? raw.split('.')[1].length : 0
  return { prefix: m[1], value: parseFloat(raw.replace(/,/g, '')), suffix: m[3], commas: raw.includes(','), decimals }
}

function format(n, p) {
  const fixed = n.toFixed(p.decimals)
  if (!p.commas) return fixed
  const [i, d] = fixed.split('.')
  return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d : '')
}

const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

/**
 * Renders the final figure on the server (readable without JS and by crawlers),
 * then counts up from zero the first time it scrolls into view.
 * Skipped entirely for people who prefer reduced motion.
 */
export default function CountUp({ value, className, delay = 0, duration = 1600 }) {
  const parsed = parse(value)
  const ref = useRef(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (!parsed || !el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let timer = 0
    setDisplay(parsed.prefix + format(0, parsed) + parsed.suffix)

    const run = () => {
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration)
        const n = parsed.value * easeOutExpo(t)
        setDisplay(parsed.prefix + format(t >= 1 ? parsed.value : (parsed.decimals ? n : Math.floor(n)), parsed) + parsed.suffix)
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          timer = window.setTimeout(run, delay)
        }
      },
      { threshold: 0.6 }
    )
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(timer) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return (
    <span ref={ref} className={className} aria-label={value} role="text">
      <span aria-hidden="true">{display}</span>
    </span>
  )
}
