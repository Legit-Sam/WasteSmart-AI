import { Card, CardContent } from '@/components/ui/card'
import { Brain, MapPin, DollarSign, Leaf, Users, Target } from 'lucide-react'

const AboutSection = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning algorithms accurately identify and classify waste items with high precision using Google\'s Gemini AI.',
    },
    {
      icon: MapPin,
      title: 'Local Solutions',
      description: 'Get location-specific recommendations for disposal centers and recycling facilities across all Nigerian states and LGAs.',
    },
    {
      icon: DollarSign,
      title: 'Business Opportunities',
      description: 'Discover potential income streams from recyclable materials and connect with local buyers and recycling vendors.',
    },
  ]

  const stats = [
    { number: '36', label: 'States Covered', icon: MapPin },
    { number: '774', label: 'LGAs Supported', icon: Target },
    { number: '8', label: 'Waste Categories', icon: Leaf },
    { number: '100%', label: 'Free to Use', icon: Users },
  ]

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-wastesmart-primary/10 rounded-full px-4 py-2 text-sm font-medium text-wastesmart-primary mb-4">
            <Leaf className="w-4 h-4" />
            <span>About WasteSmart AI</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Making Waste Management Smarter
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Empowering Nigerians with AI-driven waste management solutions for a cleaner, more sustainable future across all 36 states and the Federal Capital Territory.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-wastesmart-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <stat.icon className="w-6 h-6 text-wastesmart-primary" />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.number}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-wastesmart-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-wastesmart-primary to-wastesmart-secondary rounded-3xl p-8 md:p-12 text-white text-center">
          <h3 className="text-2xl md:text-4xl font-bold mb-6">Our Mission</h3>
          <p className="text-lg md:text-xl leading-relaxed max-w-4xl mx-auto">
            To revolutionize waste management in Nigeria by providing accessible, AI-powered solutions that help individuals and communities make informed decisions about waste disposal, recycling, and environmental sustainability while creating economic opportunities.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutSection