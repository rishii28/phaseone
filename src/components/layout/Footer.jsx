import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-black/80 backdrop-blur-sm border-t border-white/10 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Logo Column */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2">
              <span className="bg-gradient-to-r from-phaseone-blue via-white to-phaseone-gold bg-clip-text text-transparent">
                PhaseOne Electrical
              </span>
            </h3>
            <p className="text-gray-400 text-sm">
              Premium electrical solutions for residential and commercial spaces.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-right">
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <div className="flex flex-wrap justify-center md:justify-end gap-4 text-sm">
              <Link to="/" className="text-gray-400 hover:text-phaseone-blue transition-colors">Home</Link>
              <Link to="/services" className="text-gray-400 hover:text-phaseone-blue transition-colors">Services</Link>
              <Link to="/why-phaseone" className="text-gray-400 hover:text-phaseone-blue transition-colors">Why PhaseOne</Link>
              <Link to="/gallery" className="text-gray-400 hover:text-phaseone-blue transition-colors">Gallery</Link>
              
              <Link to="/about-us" className="text-gray-400 hover:text-phaseone-blue transition-colors">About Us</Link>
              <Link to="/contact" className="text-gray-400 hover:text-phaseone-blue transition-colors">Contact Us</Link>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8 border-t border-white/10">
          <p className="text-gray-500 text-sm">
            © 2026 PhaseOne Electrical Solutions. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer