import { works as staticWorks } from '../data/works'
import { caseStudies, featuredProjects, featuredSlugs } from '../data/site'
import { client } from '../lib/sanity/client'
import { worksQuery } from '../lib/sanity/queries'

const BASE = 'https://www.ryanpalmieri.com'

// Old pages that stay reachable but shouldn't be offered to search engines.
const NOT_INDEXED = new Set(['4k-protocol'])

// Same archive source the Work page uses, so the sitemap lists exactly what it links to.
async function getArchiveWorks() {
  try {
    const data = await client.fetch(worksQuery)
    if (data?.length > 0) return data
  } catch {}
  return staticWorks
}

export const revalidate = 3600

export default async function sitemap() {
  const featured = featuredProjects
    .filter((p) => p.slug && caseStudies[p.slug] && !caseStudies[p.slug].placeholder)
    .map((p) => p.slug)
  const archive = (await getArchiveWorks())
    .map((w) => w.slug)
    .filter((slug) => slug && !featuredSlugs.includes(slug))

  const workPages = [...new Set([...featured, ...archive])]
    .filter((slug) => !NOT_INDEXED.has(slug))
    .map((slug) => ({
      url: `${BASE}/work/${slug}`,
      changeFrequency: 'monthly',
      priority: featured.includes(slug) ? 0.8 : 0.5,
    }))

  return [
    { url: BASE, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/work`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/contact`, changeFrequency: 'yearly', priority: 0.6 },
    ...workPages,
  ]
}
