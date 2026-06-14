import React, { useState } from 'react'
import Footer from '../components/layout/Footer'
// Import all your images
import p1 from '../assets/p1.jpeg'
import p2 from '../assets/p2.jpeg'
import p3 from '../assets/p3.jpeg'
import p4 from '../assets/p4.jpeg'
import p5 from '../assets/p5.jpeg'
import p6 from '../assets/p6.jpeg'
import p8 from '../assets/p8.jpeg'
import p9 from '../assets/p9.jpeg'
import p10 from '../assets/p10.jpeg'
import p11 from '../assets/p11.jpeg'
import p12 from '../assets/p12.jpeg'
import p13 from '../assets/p13.jpeg'
import p14 from '../assets/p14.jpeg'
import p15 from '../assets/p15.jpeg'
import p16 from '../assets/p16.jpeg'
import p17 from '../assets/p17.jpeg'
import p18 from '../assets/p18.jpeg'
import p19 from '../assets/p19.jpeg'
import p20 from '../assets/p20.jpeg'
import p21 from '../assets/p21.jpeg'
import p22 from '../assets/p22.jpeg'
import p23 from '../assets/p23.jpeg'
import p24 from '../assets/p24.jpeg'
import p25 from '../assets/p25.jpeg'

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)

  const galleryImages = [
    { id: 1, image: p1 },
    { id: 2, image: p2 },
    { id: 3, image: p3 },
    { id: 4, image: p4 },
    { id: 5, image: p5 },
    { id: 6, image: p6 },
    { id: 7, image: p8 },
    { id: 8, image: p9 },
    { id: 9, image: p10 },
    { id: 10, image: p11 },
    { id: 11, image: p12 },
    { id: 12, image: p13 },
    { id: 13, image: p14 },
    { id: 14, image: p15 },
    { id: 15, image: p16 },
    { id: 16, image: p17 },
    { id: 17, image: p18 },
    { id: 18, image: p19 },
    { id: 19, image: p20 },
    { id: 20, image: p21 },
    { id: 21, image: p22 },
    { id: 22, image: p23 },
    { id: 23, image: p24 },
    { id: 24, image: p25 },
  ]

  return (
    <div>
      <div className="relative pt-32 pb-12 px-4 bg-gradient-to-b from-phaseone-black to-black">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-phaseone-blue via-white to-phaseone-gold bg-clip-text text-transparent">
              Our Gallery
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Explore our portfolio of premium electrical and lighting projects
          </p>
          
        </div>
      </div>

      <section className="px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {galleryImages.map((image) => (
              <div
                key={image.id}
                onClick={() => setSelectedImage(image)}
                className="group cursor-pointer"
              >
                <div className="bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border-2 border-phaseone-gold/30 hover:border-phaseone-blue transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-phaseone-blue/20">
                  <div className="relative overflow-hidden aspect-square">
                    <img
                      src={image.image}
                      alt="Gallery"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal - No title */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full">
            <button
              className="absolute -top-12 right-0 text-white hover:text-phaseone-gold text-3xl"
              onClick={() => setSelectedImage(null)}
            >
              ✕ Close
            </button>
            <div className="bg-white/5 rounded-2xl p-2 border border-phaseone-gold/30">
              <img
                src={selectedImage.image}
                alt="Gallery"
                className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

export default Gallery