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
  Paintbrush
} from 'lucide-react'

function ServicesSection() {
  const servicesList = [
    { title: "Electrical Installation", icon: Zap },
    { title: "Chandelier Installation", icon: Lamp },
    { title: "Decorative Lighting", icon: Sparkles },
    { title: "Residential Electrical Work", icon: Home },
    { title: "Commercial Electrical Projects", icon: Building2 },
    { title: "Wiring Solutions", icon: Cable },
    { title: "Electrical Maintenance", icon: Wrench },
    { title: "Electrical Repairs", icon: Hammer },
    { title: "Electrical Consultancy", icon: ClipboardCheck },
    { title: "Luxury Lighting Setup", icon: Gem },
    { title: "Custom Lighting Projects", icon: Paintbrush }
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-black to-phaseone-black/95">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-phaseone-blue via-white to-phaseone-gold bg-clip-text text-transparent">
              Our Premium Services
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive electrical solutions delivered with excellence and precision
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {servicesList.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-phaseone-blue/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-phaseone-blue/20 cursor-pointer text-center"
              >
                <div className="mb-4 flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-phaseone-blue/20 to-phaseone-gold/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-phaseone-blue group-hover:text-phaseone-gold transition-colors duration-300" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-phaseone-blue transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Professional {service.title.toLowerCase()} for your property
                </p>
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-r from-phaseone-blue/5 to-phaseone-gold/5 rounded-xl"></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection