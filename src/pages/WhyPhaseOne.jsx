import React, { useState, useEffect } from 'react'
import { 
  Users, 
  Star, 
  Clock, 
  Shield, 
  Smile, 
  Gem, 
  Building2, 
  Trophy, 
  MapPin, 
  Award 
} from 'lucide-react'
import Footer from '../components/layout/Footer'

function WhyPhaseOne() {
  const [counters, setCounters] = useState({
    projects: 0,
    clients: 0,
    experience: 0
  })

  useEffect(() => {
    const targets = {
      projects: 1500,
      clients: 1000,
      experience: 20
    }

    const duration = 2000
    const interval = 20
    const steps = duration / interval

    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setCounters({
        projects: Math.min(Math.floor(targets.projects * progress), targets.projects),
        clients: Math.min(Math.floor(targets.clients * progress), targets.clients),
        experience: Math.min(Math.floor(targets.experience * progress), targets.experience)
      })

      if (currentStep >= steps) {
        clearInterval(timer)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [])

  const benefits = [
    {
      title: "Professional Team",
      icon: Users,
      description: "Certified and experienced electricians dedicated to quality work."
    },
    {
      title: "Quality Workmanship",
      icon: Star,
      description: "Premium materials and meticulous attention to every detail."
    },
    {
      title: "Timely Completion",
      icon: Clock,
      description: "Projects delivered on schedule without compromising quality."
    },
    {
      title: "Safety Standards",
      icon: Shield,
      description: "Strict adherence to electrical safety codes and best practices."
    },
    {
      title: "Customer Satisfaction",
      icon: Smile,
      description: "Your happiness is our success - 100% satisfaction guaranteed."
    },
    {
      title: "Premium Chandelier Expertise",
      icon: Gem,
      description: "Specialized skills in luxury chandelier and jhumar installation."
    },
    {
      title: "Residential & Commercial Experience",
      icon: Building2,
      description: "Expertise in both home and business electrical solutions."
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <div className="relative pt-32 pb-16 px-4 bg-gradient-to-b from-phaseone-black to-black">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-phaseone-blue via-white to-phaseone-gold bg-clip-text text-transparent">
              Why Choose PhaseOne?
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            We combine technical expertise with luxury service to deliver exceptional electrical solutions.
          </p>
        </div>
      </div>

      {/* Stats Counter Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-phaseone-blue/10 to-phaseone-gold/10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-black/50 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
              <div className="text-4xl md:text-5xl font-bold text-phaseone-blue mb-2">
                {counters.projects}+
              </div>
              <div className="text-gray-300 font-semibold">Projects Completed</div>
              <div className="text-gray-500 text-sm mt-1">Successfully delivered</div>
            </div>
            <div className="bg-black/50 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
              <div className="text-4xl md:text-5xl font-bold text-phaseone-gold mb-2">
                {counters.clients}+
              </div>
              <div className="text-gray-300 font-semibold">Happy Clients</div>
              <div className="text-gray-500 text-sm mt-1">Trust our services</div>
            </div>
            <div className="bg-black/50 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
              <div className="text-4xl md:text-5xl font-bold text-phaseone-blue mb-2">
                {counters.experience}+
              </div>
              <div className="text-gray-300 font-semibold">Years of Experience</div>
              <div className="text-gray-500 text-sm mt-1">Industry expertise</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 px-4 bg-gradient-to-b from-black to-phaseone-black/95">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-phaseone-blue to-phaseone-gold bg-clip-text text-transparent">
                Our Core Strengths
              </span>
            </h2>
            <p className="text-gray-400 text-lg">
              What makes us the preferred choice for electrical solutions
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <div
                  key={index}
                  className="group bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-phaseone-blue/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-phaseone-blue/20 text-center"
                >
                  <div className="mb-4 flex justify-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-phaseone-blue/20 to-phaseone-gold/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-8 h-8 text-phaseone-blue group-hover:text-phaseone-gold transition-colors duration-300" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-phaseone-blue transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {benefit.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Most Popular in Ahmedabad */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="flex justify-center mb-3">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-phaseone-blue/20 to-phaseone-gold/20 flex items-center justify-center">
                <Trophy className="w-10 h-10 text-phaseone-gold" />
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-phaseone-blue to-phaseone-gold bg-clip-text text-transparent">
                Most Popular in Ahmedabad
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Trusted by hundreds of homeowners and businesses across the city
            </p>
          </div>

          {/* Key Areas We Serve */}
          <div className="bg-gradient-to-r from-phaseone-blue/10 to-phaseone-gold/10 rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white text-center mb-6 flex items-center justify-center gap-2">
              <MapPin className="w-6 h-6 text-phaseone-blue" />
              Most of Our Work Done In
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-5 py-2 bg-phaseone-blue/20 rounded-full text-phaseone-blue font-semibold border border-phaseone-blue/30">
                Sindhu Bhavan
              </span>
              <span className="px-5 py-2 bg-phaseone-blue/20 rounded-full text-phaseone-blue font-semibold border border-phaseone-gold/30">
                Thaltej
              </span>
              <span className="px-5 py-2 bg-phaseone-blue/20 rounded-full text-phaseone-blue font-semibold border border-phaseone-blue/30">
                Bopal
              </span>
              <span className="px-5 py-2 bg-phaseone-blue/20 rounded-full text-phaseone-blue font-semibold border border-phaseone-blue/30">
                Bodakdev
              </span>
              <span className="px-5 py-2 bg-white/10 rounded-full text-gray-300 font-semibold border border-white/20">
                Prahlad Nagar
              </span>
              <span className="px-5 py-2 bg-white/10 rounded-full text-gray-300 font-semibold border border-white/20">
                Satellite
              </span>
              <span className="px-5 py-2 bg-white/10 rounded-full text-gray-300 font-semibold border border-white/20">
                Gota
              </span>
              <span className="px-5 py-2 bg-white/10 rounded-full text-gray-300 font-semibold border border-white/20">
                Science City Road
              </span>
               <span className="px-5 py-2 bg-phaseone-blue/20 rounded-full text-phaseone-blue font-semibold border border-phaseone-blue/30">
                Rajkot
              </span>
               <span className="px-5 py-2 bg-white/10 rounded-full text-gray-300 font-semibold border border-white/20">
                Morbi
              </span>
               <span className="px-5 py-2 bg-white/10 rounded-full text-gray-300 font-semibold border border-white/20">
                Surat
              </span>
            </div>
            <p className="text-center text-gray-400 text-sm mt-6">
              And extending our premium services across all major areas of Ahmedabad
            </p>
          </div>
        </div>
      </section>

      {/* Trust Badge */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-phaseone-blue/10 to-phaseone-gold/10 rounded-2xl p-8 border border-white/10">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-phaseone-blue/20 to-phaseone-gold/20 flex items-center justify-center">
                <Award className="w-10 h-10 text-phaseone-gold" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Ahmedabad's Most Trusted Electrical Partner</h3>
            <p className="text-gray-400">
              Join hundreds of satisfied customers who have experienced the PhaseOne difference.
            </p>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

export default WhyPhaseOne  