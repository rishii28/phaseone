import React from 'react'
import ownerImage from '../assets/parthrathod.jpeg'
import partnerImage from '../assets/sahilparmar.jpeg'

function Team() {
  const teamMembers = [
    {
      name: "Parth Rathod",
      role: "Owner",
      description: "Expert in luxury chandelier and jhumar installations",
      image: ownerImage,
    },
    {
      name: "Sahil Parmar",
      role: "Owner",
      description: "20+ years of experience in luxury electrical solutions",
      image: partnerImage,
    },
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-phaseone-black to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-phaseone-blue to-phaseone-gold bg-clip-text text-transparent">
              Meet Our Leadership
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Passionate experts dedicated to illuminating your world with excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-phaseone-blue/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-phaseone-blue/20"
            >
              <div className="relative flex justify-center items-center bg-black/30 p-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-64 h-64 md:w-72 md:h-72 rounded-full object-cover border-4 border-phaseone-gold/30 group-hover:border-phaseone-blue transition-all duration-300"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-phaseone-blue font-semibold mb-3">{member.role}</p>
                <p className="text-gray-400 text-sm">{member.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team