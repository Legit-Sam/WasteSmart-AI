import { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import AnalysisSection from '@/components/sections/AnalysisSection';

export const metadata: Metadata = {
  title: 'WasteSmart AI - Smart Waste Management for Nigeria',
  description: 'Analyze your waste with AI and get instant recommendations for recycling, disposal, and business opportunities in Nigeria.',
}

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navigation />
      <HeroSection />
      <AnalysisSection />
      <AboutSection />
      <Footer />
    </main>
  )
}