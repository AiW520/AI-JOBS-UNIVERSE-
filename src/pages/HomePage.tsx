import { lazy, Suspense } from 'react'
import HeroSection from '../sections/HeroSection'
import JobsSection from '../sections/JobsSection'
import TechRankingsSection from '../sections/TechRankingsSection'
import SkillsSection from '../sections/SkillsSection'
import TrendsSection from '../sections/TrendsSection'
import FooterSection from '../sections/FooterSection'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <JobsSection />
      <TechRankingsSection />
      <SkillsSection />
      <TrendsSection />
      <FooterSection />
    </main>
  )
}
