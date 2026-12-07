import './globals.css'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import ScrollProgress from '../components/ScrollProgress'
import RevealObserver from '../components/RevealObserver'

export const metadata = {
  title: 'Ryan Palmieri — Brand & Marketing Leader',
  description:
    "I'm Ryan Palmieri. I build brands and lead marketing teams. I also produce television and commercials. Los Angeles · Fractional CMO at Quirq.",
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png', sizes: '64x64' },
    ],
  },
  openGraph: {
    title: 'Ryan Palmieri — Brand & Marketing Leader',
    description:
      "I'm Ryan Palmieri. I build brands and lead marketing teams. I also produce television and commercials.",
    type: 'website',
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
        <ScrollProgress />
        <RevealObserver />
        <Nav />
        <div style={{ paddingTop: 'var(--header-h)' }}>
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}
