'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Fades elements marked with [data-reveal] up into view the first time
 * they enter the viewport. No-op when the user prefers reduced motion.
 */
export default function RevealObserver() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-revealed')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    )
    document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  return null
}
