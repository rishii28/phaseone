import React from 'react'
import { 
  Zap, 
  Lamp, 
  Sparkles, 
  Home, 
  Building2, 
  Cable, 
  Wrench, 
  Hammer, 
  ClipboardCheck, 
  Gem, 
  Palette 
} from 'lucide-react'
import Footer from '../components/layout/Footer'

function Services() {
  const servicesList = [
    {
      title: "Electrical Installation",
      icon: Zap,
      description: "Complete electrical wiring and installation for residential and commercial spaces. We ensure safety, efficiency, and compliance with all electrical codes.",
      features: ["24/7 Support", "Licensed Electricians", "Safety Certified"]
    },
    {
      title: "Chandelier Installation",
      icon: Lamp,
      description: "Expert installation of luxury chandeliers and jhumar lighting fixtures. Perfect handling of delicate and heavy chandeliers.",
      features: ["Safe Handling", "Precision Mounting", "Leveling & Alignment"]
    },
    {
      title: "Decorative Lighting",
      icon: Sparkles,
      description: "Stylish decorative lighting solutions to enhance your space's aesthetics. Create the perfect ambiance for any room.",
      features: ["Custom Designs", "Energy Efficient", "Modern Styles"]
    },
    {
      title: "Residential Electrical Work",
      icon: Home,
      description: "Complete home electrical solutions from wiring to fixture installation. Making your home safe and beautifully lit.",
      features: ["Home Wiring", "Lighting Setup", "Safety Inspections"]
    },
    {
      title: "Commercial Electrical Projects",
      icon: Building2,
      description: "Large-scale electrical solutions for offices, malls, and commercial buildings. Minimal disruption to your business.",
      features: ["Project Management", "Code Compliance", "Timely Delivery"]
    },
    {
      title: "Wiring Solutions",
      icon: Cable,
      description: "Safe and efficient wiring solutions for new constructions and renovations. High-quality materials and professional installation.",
      features: ["Copper Wiring", "Conduit Installation", "Panel Upgrades"]
    },
    {
      title: "Electrical Maintenance",
      icon: Wrench,
      description: "Regular maintenance to ensure safety and optimal performance. Prevent issues before they become problems.",
      features: ["Scheduled Inspections", "Preventive Care", "Emergency Ready"]
    },
    {
      title: "Electrical Repairs",
      icon: Hammer,
      description: "Quick and reliable repair services for all electrical issues. Same-day service available for urgent problems.",
      features: ["Fast Response", "Quality Parts", "Warranty on Repairs"]
    },
    {
      title: "Electrical Consultancy",
      icon: ClipboardCheck,
      description: "Professional consultation for your electrical project planning. Expert advice from planning to execution.",
      features: ["Project Planning", "Budget Estimation", "Technical Guidance"]
    },
    {
      title: "Luxury Lighting Setup",
      icon: Gem,
      description: "Premium lighting design and setup for luxury spaces. Create stunning visual experiences with high-end fixtures.",
      features: ["Designer Fixtures", "Smart Controls", "Ambient Lighting"]
    },
    {
      title: "Custom Lighting Projects",
      icon: Palette,
      description: "Bespoke lighting solutions tailored to your specific needs. Unique designs for unique spaces.",
      features: ["Custom Fabrication", "Unique Designs", "Personalized Service"]
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <div className="relative pt-32 pb-16 px-4 bg-gradient-to-b from-phaseone-black to-black">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-phaseone-blue via-white to-phaseone-gold bg-clip-text text-transparent">
              Our Premium Services
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            We offer a complete range of electrical and lighting solutions, 
            delivered with professionalism, expertise, and attention to detail.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-16 px-4 bg-gradient-to-b from-black to-phaseone-black/95">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {servicesList.map((service, index) => {
              const IconComponent = service.icon
              return (
                <div
                  key={index}
                  className="group relative bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-phaseone-blue/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-phaseone-blue/20 cursor-pointer"
                >
                  {/* Premium SVG Icon */}
                  <div className="mb-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-phaseone-blue/20 to-phaseone-gold/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-7 h-7 text-phaseone-blue group-hover:text-phaseone-gold transition-colors duration-300" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-phaseone-blue transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, idx) => (
                      <span key={idx} className="text-xs text-phaseone-blue/70 bg-phaseone-blue/10 px-2 py-1 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-phaseone-blue/5 to-phaseone-gold/5 rounded-xl"></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-phaseone-blue/10 to-phaseone-gold/10 rounded-2xl p-8 border border-white/10">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-gray-400 mb-6">
            Contact us today for a free consultation and quote.
          </p>
          <a 
            href="/contact" 
            className="inline-block px-8 py-3 bg-gradient-to-r from-phaseone-blue to-phaseone-gold rounded-full font-semibold text-black hover:scale-105 transition-transform duration-300"
          >
            Get a Free Quote
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Services