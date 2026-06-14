import React, { useState } from 'react'
import emailjs from '@emailjs/browser'
import Footer from '../components/layout/Footer'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '' })

  // REPLACE THESE WITH YOUR ACTUAL KEYS FROM EMAILJS
  const EMAILJS_PUBLIC_KEY = "wFCyJ78RIO_acGQVr"
  const EMAILJS_SERVICE_ID = "phaseone_service"
  const EMAILJS_TEMPLATE_ID = "template_63cnb8q"

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    setIsLoading(true)
    setStatus({ type: '', message: '' })

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        },
        EMAILJS_PUBLIC_KEY
      )

      setStatus({ type: 'success', message: 'Message sent successfully! We will contact you soon.' })
      setFormData({ name: '', email: '', phone: '', message: '' })
    } catch (error) {
      console.error('EmailJS error:', error)
      setStatus({ type: 'error', message: 'Failed to send message. Please try again or call us directly.' })
    } finally {
      setIsLoading(false)
    }
  }

  const phoneNumber = "+919998870373"
  const whatsappMessage = "Hello PhaseOne, I'm interested in your electrical services."

  return (
    <div>
      {/* Hero Section */}
      <div className="relative pt-32 pb-12 px-4 bg-gradient-to-b from-phaseone-black to-black">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-phaseone-blue via-white to-phaseone-gold bg-clip-text text-transparent">
              Contact Us
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Get in touch with us for a free consultation and quote
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <section className="px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
                Send Us a Message
              </h2>
              
              {/* Status Messages */}
              {status.message && (
                <div className={`mb-4 p-3 rounded-lg text-center ${
                  status.type === 'success' 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}>
                  {status.message}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="block text-gray-300 mb-2">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white focus:border-phaseone-blue outline-none transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-300 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white focus:border-phaseone-blue outline-none transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-gray-300 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white focus:border-phaseone-blue outline-none transition-colors"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-gray-300 mb-2">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white focus:border-phaseone-blue outline-none transition-colors"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-phaseone-blue to-phaseone-gold rounded-full text-black font-semibold hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Contact Details */}
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-phaseone-blue/20 flex items-center justify-center">
                      <span className="text-phaseone-blue text-xl">📞</span>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Phone</p>
                      <a href={`tel:${phoneNumber}`} className="text-white hover:text-phaseone-blue">
                        {phoneNumber}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-phaseone-blue/20 flex items-center justify-center">
                      <span className="text-phaseone-blue text-xl">✉️</span>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Email</p>
                      <a href="mailto:info@phaseoneelectrical.com" className="text-white hover:text-phaseone-blue">
                        phaseone3007@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-phaseone-blue/20 flex items-center justify-center">
                      <span className="text-phaseone-blue text-xl">📍</span>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Address</p>
                      <p className="text-white">Ahmedabad, Gujarat, India</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl mb-2">💬</div>
                  <h3 className="text-xl font-bold text-white mb-1">Chat on WhatsApp</h3>
                  <p className="text-green-200 text-sm">Click here to start a conversation</p>
                </div>
              </a>

              {/* Instagram Link */}
              <a
                href="https://www.instagram.com/phase_one188"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl mb-2">📷</div>
                  <h3 className="text-xl font-bold text-white mb-1">Follow Us on Instagram</h3>
                  <p className="text-pink-200 text-sm">@phaseone188</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Contact