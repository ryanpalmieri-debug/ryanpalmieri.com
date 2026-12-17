import ProjectTile from '../../components/ProjectTile'
import { featuredProjects, featuredSlugs, caseStudies } from '../../data/site'
import { works as staticWorks } from '../../data/works'
import { applyLegacyFixes } from '../../data/legacyFixes'
import { client } from '../../lib/sanity/client'
import { worksQuery } from '../../lib/sanity/queries'

export const revalidate = 10
export const metadata = {
  title: 'Work — Ryan Palmieri',
  description: 'Brand, marketing, television, and commercial work by Ryan Palmieri.',
  alternates: { canonical: '/work' },
}

async function getArchiveWorks() {
  try {
    const data = await client.fetch(worksQuery)
    if (data?.length > 0) return data
  } catch {}
  return staticWorks
}

export default async function WorkPage() {
  const all = await getArchiveWorks()
  const archive = all.filter((w) => !featuredSlugs.includes(w.slug)).map((w) => applyLegacyFixes(w.slug, w))

  const archiveTiles = archive.map((w) => ({
    key: w.slug,
    title: caseStudies[w.slug]?.title || w.title,
    caption: caseStudies[w.slug]?.role || w.role || w.category || w.client || '',
    destinationMode: 'internal',
    slug: w.slug,
    art: caseStudies[w.slug]?.tile || { kind: 'image', src: w.thumbnail, alt: w.title },
  }))

  return (
    <main style={{ width: '100%', backgroundColor: 'var(--paper)' }}>
      <section className="ed-container" style={{ paddingTop: 56, paddingBottom: 36 }}>
        <h1 style={{
          margin: '0 0 14px',
          fontSize: 'clamp(36px, 4.6vw, 68px)', fontWeight: 600,
          letterSpacing: '-2px', lineHeight: 1.05, color: 'var(--ink-strong)',
        }}>Work</h1>
        <p style={{ margin: 0, fontSize: 18, color: 'var(--ink-soft)' }}>
          Brand, marketing, television, and commercial work.
        </p>
      </section>

      <section aria-labelledby="work-grid-heading">
        <h2 id="work-grid-heading" className="visually-hidden">All projects</h2>
        <ul className="ed-gallery ed-work-grid" role="list">
          {featuredProjects.filter((p, i, arr) => !p.slug || arr.findIndex((q) => q.slug === p.slug) === i).map((p) => (
            <li key={p.key}><ProjectTile project={p} /></li>
          ))}
          {archiveTiles.map((p) => (
            <li key={p.key}><ProjectTile project={p} /></li>
          ))}
        </ul>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .ed-work-grid {
          list-style: none; margin: 0; padding: 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
        }
        @media (max-width: 1099px) {
          .ed-work-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 699px) {
          .ed-work-grid { grid-template-columns: 1fr; }
        }
      ` }} />
    </main>
  )
}
