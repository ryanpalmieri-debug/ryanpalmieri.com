import { HeroSplit, MetricsBand, LetsTalk, LogoMarquee } from '../components/HomeSections'
import WorkList from '../components/WorkList'
import AboutSection from '../components/AboutSection'
import Quotes from '../components/Quotes'
import { workColumns, site, proofCards, quotes } from '../data/site'
import { getHomeContent } from '../lib/content'

export const revalidate = 10

export const metadata = {
  title: 'Ryan Palmieri — Head of Marketing, Brand Strategy & Growth',
  description:
    'Storyteller building brands and marketing engines for the machine age. Marketing leadership, brand strategy, go-to-market, and creative direction. Los Angeles · Former Global Head of Marketing at Gaia.',
  alternates: { canonical: '/' },
}

export default async function HomePage() {
  const { home, projects, highlights } = await getHomeContent()
  return (
    <main style={{ width: '100%', backgroundColor: 'var(--paper)' }}>
      <HeroSplit home={home} highlights={highlights} cards={proofCards} />
      <MetricsBand results={home.results} />
      <LogoMarquee />
      <WorkList projects={projects} columns={workColumns} />
      <Quotes quotes={quotes} />
      <AboutSection />
      <LetsTalk status={home.status} email={site.email} calendly={site.calendly} />
    </main>
  )
}
