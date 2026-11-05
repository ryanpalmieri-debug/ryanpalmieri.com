import { Intro, Gallery, BrandCredits, RecentHighlights } from '../components/HomeSections'
import { getHomeContent } from '../lib/content'

export const revalidate = 10

export const metadata = {
  title: 'Ryan Palmieri — Brand & Marketing Leader',
  description:
    "I'm Ryan Palmieri. I build brands and lead marketing teams. I also produce television and commercials. Los Angeles · Fractional CMO at Quirq.",
}

export default async function HomePage() {
  const { home, projects, highlights, logos } = await getHomeContent()
  return (
    <main style={{ width: '100%', backgroundColor: 'var(--paper)' }}>
      <Intro home={home} />
      <Gallery projects={projects} />
      <BrandCredits logos={logos} />
      <RecentHighlights highlights={highlights} />
    </main>
  )
}
