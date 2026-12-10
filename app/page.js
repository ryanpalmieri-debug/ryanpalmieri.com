import { HeroSplit, ResultsBand, Gallery, LogoMarquee } from '../components/HomeSections'
import { getHomeContent } from '../lib/content'

export const revalidate = 10

export const metadata = {
  title: 'Ryan Palmieri — Brand & Marketing Leader',
  description:
    'Storyteller building brands and marketing engines for the machine age. Marketing leadership, brand strategy, go-to-market, and creative direction. Los Angeles · Former Global Head of Marketing at Gaia.',
}

export default async function HomePage() {
  const { home, projects, highlights } = await getHomeContent()
  return (
    <main style={{ width: '100%', backgroundColor: 'var(--paper)' }}>
      <HeroSplit home={home} highlights={highlights} />
      <ResultsBand results={home.results} />
      <LogoMarquee />
      <Gallery projects={projects} />
    </main>
  )
}
