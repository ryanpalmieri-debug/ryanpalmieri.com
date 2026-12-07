import { site } from '../../data/site'

export const metadata = { title: 'Contact — Ryan Palmieri' }

export default function ContactPage() {
  return (
    <main style={{ width: '100%', backgroundColor: 'var(--paper)' }}>
      <section className="ed-container" style={{ paddingTop: 72, paddingBottom: 40 }}>
        <h1 style={{
          margin: '0 0 18px',
          fontSize: 'clamp(36px, 4.6vw, 64px)', fontWeight: 600,
          letterSpacing: '-2px', lineHeight: 1.06, color: 'var(--ink-strong)',
        }}>Let’s talk.</h1>
        <p style={{ margin: '0 0 28px', maxWidth: 640, fontSize: 19, lineHeight: 1.6, color: 'var(--ink)' }}>
          {site.availability}
        </p>
        <a href={`mailto:${site.email}`} className="ed-link" style={{ fontSize: 20, fontWeight: 500 }}>
          {site.email}
        </a>
      </section>
    </main>
  )
}
