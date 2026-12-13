'use client'

import Script from 'next/script'
import { useEffect } from 'react'

// GA4 Measurement ID (looks like G-XXXXXXXXXX). Not a secret: it ships in every page.
// Set NEXT_PUBLIC_GA_ID in Vercel, or paste the ID here. Tracking stays off until one is set.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || ''

/**
 * Loads GA4 and records the actions that matter for a hiring/consulting site:
 *  - contact_click   (any mailto link: Let's talk, Contact, status pill)
 *  - resume_download (the résumé PDF)
 *  - linkedin_click  (LinkedIn profile)
 *  - book_call_click (Calendly booking link)
 * Page views, scroll depth and other outbound clicks come from GA4's enhanced measurement.
 */
export default function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_ID) return
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href]')
      if (!a || typeof window.gtag !== 'function') return
      const href = a.getAttribute('href') || ''
      const where = a.closest('section, header, footer')
      const location = where?.id || where?.className?.split(' ')[0] || 'page'
      if (href.startsWith('mailto:')) {
        window.gtag('event', 'contact_click', { link_location: location })
      } else if (href.endsWith('.pdf')) {
        window.gtag('event', 'resume_download', { link_location: location })
      } else if (href.includes('calendly.com')) {
        window.gtag('event', 'book_call_click', { link_location: location })
      } else if (href.includes('linkedin.com')) {
        window.gtag('event', 'linkedin_click', { link_location: location })
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  if (!GA_ID) return null
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script
        id="ga4-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`,
        }}
      />
    </>
  )
}
