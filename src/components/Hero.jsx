import React from 'react'
import { Link } from 'react-router-dom'
import { Zap } from 'lucide-react'

function Hero() {
  return (
    <div className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background with electric glow effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-phaseone-blue/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-phaseone-gold/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-phaseone-blue/5 rounded-full blur-[80px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
        
        {/* Unique Animated Icon - Main Focus */}
        <div className="mb-6 animate-fade-in-up flex justify-center">
          <div className="relative">
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-phaseone-blue/20 to-phaseone-gold/20 flex items-center justify-center animate-pulse">
              <Zap className="w-14 h-14 md:w-20 md:h-20 text-phaseone-gold animate-bounce" />
            </div>
            {/* Glowing rings */}
            <div className="absolute inset-0 rounded-full border-2 border-phaseone-blue/50 animate-ping"></div>
            <div className="absolute inset-2 rounded-full border border-phaseone-gold/30 animate-pulse"></div>
          </div>
        </div>

        {/* Company Name - Smaller */}
        <div className="mb-2 animate-fade-in-up">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-300 tracking-wide">
            Electrical Solutions
          </h2>
        </div>

        {/* Tagline */}
        <div className="animate-fade-in-up animation-delay-200">
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 mt-4 mb-4">
            Illuminating Ahmedabad with Excellence
          </p>
        </div>

        {/* Short Company Introduction */}
        <div className="animate-fade-in-up animation-delay-400">
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-8 px-4">
            Premium electrical solutions specializing in luxury lighting, 
            chandelier installations, and comprehensive electrical services 
            for residential and commercial projects.
          </p>
        </div>

        {/* Contact Us Button */}
        <div className="animate-fade-in-up animation-delay-600">
          <Link to="/contact">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-phaseone-blue to-phaseone-gold rounded-full font-semibold text-black overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-phaseone-blue/25">
              <span className="relative z-10">Contact Us Today</span>
              <div className="absolute inset-0 bg-gradient-to-r from-phaseone-gold to-phaseone-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Hero