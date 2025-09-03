'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Globe, Smartphone, Recycle } from 'lucide-react'

const HeroSection = () => {
  const scrollToAnalyze = () => {
    const element = document.querySelector('#analyze')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToAbout = () => {
    const element = document.querySelector('#about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 gradient-bg"></div>
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 text-white/30 animate-float">
        <Recycle className="w-12 h-12" />
      </div>
      <div className="absolute top-40 right-20 text-white/20 animate-float" style={{ animationDelay: '1s' }}>
        <Globe className="w-10 h-10" />
      </div>
      <div className="absolute bottom-20 left-20 text-white/25 animate-float" style={{ animationDelay: '2s' }}>
        <Sparkles className="w-16 h-16" />
      </div>
      <div className="absolute bottom-40 right-10 text-white/30 animate-float" style={{ animationDelay: '0.5s' }}>
        <Smartphone className="w-8 h-8" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="glass-effect rounded-3xl p-8 md:p-12 max-w-4xl mx-auto animate-fade-in">
          <div className="mb-6">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium text-white/90 border border-white/20">
              <Sparkles className="w-4 h-4" />
              <span>Powered by AI</span>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Smart Waste Management for{' '}
            <span className="text-wastesmart-accent bg-gradient-to-r from-green-300 to-blue-300 bg-clip-text text-transparent">
              Nigeria
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-100 leading-relaxed max-w-3xl mx-auto">
            Upload a photo of your waste and get instant AI-powered recommendations for recycling, disposal, and business opportunities across Nigeria.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={scrollToAnalyze}
              size="lg"
              className="bg-wastesmart-accent hover:bg-green-400 text-gray-800 font-semibold px-8 py-4 text-lg transition-all transform hover:scale-105 hover:shadow-lg"
            >
              Start Analyzing
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            
            <Button
              onClick={scrollToAbout}
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-800 font-semibold px-8 py-4 text-lg transition-all backdrop-blur-sm"
            >
              Learn More
            </Button>
          </div>
          
          <div className="mt-12 flex items-center justify-center space-x-8 text-sm text-white/80">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-wastesmart-accent rounded-full"></div>
              <span>AI-Powered</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-wastesmart-accent rounded-full"></div>
              <span>Nigeria-Focused</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-wastesmart-accent rounded-full"></div>
              <span>Free to Use</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection