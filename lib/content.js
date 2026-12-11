/**
 * Content resolution for the editorial redesign.
 * Reads the new CMS documents (home, highlight, logo) when they exist
 * and falls back to the seed data in data/site.js, so the site renders
 * fully before the Sanity dataset is populated.
 */
import { client } from './sanity/client'
import {
  home as seedHome,
  highlights as seedHighlights,
  brandCredits as seedLogos,
  featuredProjects as seedProjects,
} from '../data/site'

const homeQuery = `*[_type == "home"][0]{
  intro,
  location,
  currentRole,
  "highlights": highlights[]->{
    "date": displayDate,
    headline,
    "blurb": contribution,
    "url": sourceUrl,
    linkLabel
  },
  "logos": logos[]->{
    "name": brand,
    "src": image.asset->url,
    "alt": alt
  }
}`

export async function getHomeContent() {
  let cms = null
  try {
    cms = await client.fetch(homeQuery)
  } catch {
    cms = null
  }
  return {
    home: {
      intro: cms?.intro || seedHome.intro,
      tagline: seedHome.tagline,
      disciplines: seedHome.disciplines,
      location: cms?.location || seedHome.location,
      currentRole: cms?.currentRole || seedHome.currentRole,
      status: seedHome.status,
      positioning: seedHome.positioning,
      results: seedHome.results,
    },
    projects: seedProjects,
    highlights: cms?.highlights?.length === 4 ? cms.highlights : seedHighlights,
    logos: cms?.logos?.length ? cms.logos : seedLogos,
  }
}
