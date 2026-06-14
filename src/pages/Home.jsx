import React from 'react'
import Hero from '../components/Hero'
import Team from '../components/Team'
import ServicesSection from '../components/ServicesSection'
import Footer from '../components/layout/Footer'

function Home() {
  return (
    <div>
      <Hero />
      <Team />
      <ServicesSection />
      
      {/* Explore Message */}
      <div className="text-center py-8 px-4">
        <p className="text-gray-400 text-sm animate-pulse">
          ✨ Explore our navigation bar to discover more about PhaseOne Electrical Solutions ✨
        </p>
      </div>
      
      <Footer />
    </div>
  )
}

export default Home