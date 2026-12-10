import { works as staticWorks } from '../data/works'
import { caseStudies } from '../data/site'

const BASE = 'https://www.ryanpalmieri.com'

export default function sitemap() {
  const seen = new Set()
  const workPages = [...Object.keys(caseStudies), ...staticWorks.map((w) => w.slug)]
    .filter((slug) => {
      if (seen.has(slug)) return false
      seen.add(slug)
      return true
    })
    .map((slug) => ({
      url: `${BASE}/work/${slug}`,
      changeFrequency: 'monthly',
      priority: 0.7,
    }))

  return [
    { url: BASE, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE}/work`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE}/about`, changeFrequency: 'monthly', priority: 0.8 },
    ...workPages,
  ]
}
