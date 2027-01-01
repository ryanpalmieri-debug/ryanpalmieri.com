import './globals.css'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import ScrollProgress from '../components/ScrollProgress'
import RevealObserver from '../components/RevealObserver'
import GoogleAnalytics from '../components/GoogleAnalytics'
import { site, home } from '../data/site'

// Tells search engines who the site is about (name, title, location, profiles).
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: 'https://www.ryanpalmieri.com',
  image: 'https://www.ryanpalmieri.com/about-ryan-headshot.webp',
  jobTitle: 'Head of Marketing',
  description: home.positioning,
  knowsAbout: home.disciplines,
  address: { '@type': 'PostalAddress', addressLocality: 'Los Angeles', addressRegion: 'CA', addressCountry: 'US' },
  sameAs: [site.linkedin],
}

export const metadata = {
  metadataBase: new URL('https://www.ryanpalmieri.com'),
  title: 'Ryan Palmieri — Head of Marketing, Brand Strategy & Growth',
  description:
    "I'm Ryan Palmieri. I build brands and lead marketing teams. I also produce television and commercials. Los Angeles · Former Global Head of Marketing at Gaia.",
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/icon.png', type: 'image/png', sizes: '64x64' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    title: 'Ryan Palmieri — Head of Marketing, Brand Strategy & Growth',
    description:
      "I'm Ryan Palmieri. I build brands and lead marketing teams. I also produce television and commercials.",
    type: 'website',
    url: 'https://www.ryanpalmieri.com',
    siteName: 'Ryan Palmieri',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Ryan Palmieri — storyteller building brands and marketing engines for the machine age',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ryan Palmieri — Head of Marketing, Brand Strategy & Growth',
    description:
      'Storyteller building brands and marketing engines for the machine age.',
    images: ['/og.png'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Martian+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ScrollProgress />
        <RevealObserver />
        <Nav />
        <div style={{ paddingTop: 'var(--header-h)' }}>
          {children}
        </div>
        <Footer />
        <GoogleAnalytics />
      </body>
    </html>
  )
}
