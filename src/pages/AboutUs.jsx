import React from 'react'
import { Line, Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js'
import Footer from '../components/layout/Footer'
import { Target, Eye, Wrench, Clock, Handshake, Lightbulb } from 'lucide-react'

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

function AboutUs() {
  // Line Chart Data - Growth Over Years (1500+ projects in 20 years)
  const growthData = {
    labels: ['2006', '2008', '2010', '2012', '2014', '2016', '2018', '2020', '2022', '2024', '2025'],
    datasets: [
      {
        label: 'Projects Completed',
        data: [8, 20, 45, 85, 150, 250, 400, 650, 950, 1300, 1550],
        borderColor: '#00D4FF',
        backgroundColor: 'rgba(0, 212, 255, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#FFD700',
        pointBorderColor: '#00D4FF',
        pointRadius: 5,
        pointHoverRadius: 8,
      },
    ],
  }

  const growthOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#FFFFFF',
          font: { size: 12 },
        },
      },
      title: {
        display: true,
        text: '📈 Our Growth Journey (2006 - 2025)',
        color: '#00D4FF',
        font: { size: 16, weight: 'bold' },
      },
      tooltip: {
        backgroundColor: '#0A0A0A',
        titleColor: '#FFD700',
        bodyColor: '#FFFFFF',
      },
    },
    scales: {
      y: {
        grid: { color: 'rgba(255,255,255,0.1)' },
        title: {
          display: true,
          text: 'Number of Projects',
          color: '#9CA3AF',
        },
        ticks: { color: '#FFFFFF' },
      },
      x: {
        grid: { color: 'rgba(255,255,255,0.1)' },
        title: {
          display: true,
          text: 'Year',
          color: '#9CA3AF',
        },
        ticks: { color: '#FFFFFF' },
      },
    },
  }

  // Pie Chart 1 - Project Distribution by Category (Chandelier is highest)
  const categoryData = {
    labels: ['Chandelier Installation', 'Residential Electrical', 'Commercial Projects', 'Decorative Lighting', 'Maintenance & Repairs'],
    datasets: [
      {
        data: [50, 10, 20, 12, 8],
        backgroundColor: ['#FFD700', '#00D4FF', '#0EA5E9', '#3B82F6', '#6366F1'],
        borderColor: '#0A0A0A',
        borderWidth: 2,
      },
    ],
  }

  const categoryOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#FFFFFF',
          font: { size: 10 },
        },
      },
      title: {
        display: true,
        text: '📊 Projects by Service Category',
        color: '#00D4FF',
        font: { size: 16, weight: 'bold' },
      },
      tooltip: {
        backgroundColor: '#0A0A0A',
        titleColor: '#FFD700',
        bodyColor: '#FFFFFF',
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.raw}%`
          }
        }
      },
    },
  }

  // Pie Chart 2 - Project Distribution by Area (Sindhu Bhavan & Bopal top)
  const areaData = {
    labels: ['Sindhu Bhavan', 'Bopal', 'Thaltej', 'Bodakdev', 'Satellite', 'Other Areas'],
    datasets: [
      {
        data: [28, 25, 18, 12, 10, 7],
        backgroundColor: ['#FFD700', '#00D4FF', '#0EA5E9', '#3B82F6', '#8B5CF6', '#6366F1'],
        borderColor: '#0A0A0A',
        borderWidth: 2,
      },
    ],
  }

  const areaOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#FFFFFF',
          font: { size: 10 },
        },
      },
      title: {
        display: true,
        text: '📍 Projects by Area (Ahmedabad)',
        color: '#00D4FF',
        font: { size: 16, weight: 'bold' },
      },
      tooltip: {
        backgroundColor: '#0A0A0A',
        titleColor: '#FFD700',
        bodyColor: '#FFFFFF',
        callbacks: {
          label: function(context) {
            return `${context.label}: ${context.raw}%`
          }
        }
      },
    },
  }

  const values = [
    { title: "Quality First", icon: Wrench, description: "Never compromise on quality" },
    { title: "Punctuality", icon: Clock, description: "Respecting your time" },
    { title: "Transparency", icon: Handshake, description: "Honest communication" },
    { title: "Innovation", icon: Lightbulb, description: "Modern solutions" }
  ]

  return (
    <div>
      {/* Hero Section */}
      <div className="relative pt-32 pb-12 px-4 bg-gradient-to-b from-phaseone-black to-black">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-phaseone-blue via-white to-phaseone-gold bg-clip-text text-transparent">
              About PhaseOne
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Our journey of illuminating Ahmedabad with excellence and precision
          </p>
        </div>
      </div>

      {/* Company Story - JUSTIFIED TEXT */}
      <section className="px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center">
            Our Story
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed text-justify">
            PhaseOne Electrical Solutions was born from a passion for excellence in electrical and lighting services. 
            What started as a small team of dedicated professionals has grown into Ahmedabad's most trusted name 
            in premium electrical solutions.
          </p>
          <p className="text-gray-400 leading-relaxed mt-4 text-justify">
            Today, we take pride in delivering world-class electrical installations, luxury lighting setups, 
            and chandelier expertise to hundreds of satisfied homeowners and businesses across the city. 
            Our commitment to quality, punctuality, and customer satisfaction has made us the preferred choice 
            for premium electrical solutions in Ahmedabad.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-4 py-12 bg-gradient-to-r from-phaseone-blue/5 to-phaseone-gold/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center p-6 bg-white/5 rounded-2xl border border-white/10 group hover:border-phaseone-blue/50 transition-all duration-300 hover:scale-105">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-phaseone-blue/20 to-phaseone-gold/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Target className="w-10 h-10 text-phaseone-blue group-hover:text-phaseone-gold" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Our Mission</h3>
              <p className="text-gray-400 text-justify">
                To provide premium electrical and lighting solutions that combine safety, 
                aesthetics, and reliability, exceeding customer expectations every time.
              </p>
            </div>
            <div className="text-center p-6 bg-white/5 rounded-2xl border border-white/10 group hover:border-phaseone-blue/50 transition-all duration-300 hover:scale-105">
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-phaseone-blue/20 to-phaseone-gold/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Eye className="w-10 h-10 text-phaseone-blue group-hover:text-phaseone-gold" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Our Vision</h3>
              <p className="text-gray-400 text-justify">
                To be Ahmedabad's most trusted and preferred premium electrical solutions 
                provider, known for excellence and innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Growth Chart Section */}
      <section className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Line Graph - Growth */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="h-80">
                <Line data={growthData} options={growthOptions} />
              </div>
              <div className="text-center mt-4">
                <p className="text-gray-500 text-sm">Projects completed from 2006 to 2025</p>
                <p className="text-phaseone-gold font-bold text-2xl mt-2">1500+ Projects</p>
              </div>
            </div>

            {/* Pie Chart - Category Distribution (Chandelier Highest) */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="h-80">
                <Pie data={categoryData} options={categoryOptions} />
              </div>
              <div className="text-center mt-4">
                <p className="text-gray-500 text-sm">Chandelier installation is our most demanded service</p>
                <p className="text-phaseone-gold text-sm mt-1">⭐ 35% of all projects</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Second Row - Area Distribution (Sindhu Bhavan & Bopal Top) */}
      <section className="px-4 py-8 bg-gradient-to-r from-phaseone-blue/5 to-phaseone-gold/5">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <div className="h-80">
              <Pie data={areaData} options={areaOptions} />
            </div>
            <div className="text-center mt-4">
              <p className="text-gray-500 text-sm">Most of our work is concentrated in Sindhu Bhavan and Bopal</p>
              <div className="flex flex-wrap justify-center gap-3 mt-3">
                <span className="text-xs bg-phaseone-gold/20 text-phaseone-gold px-2 py-1 rounded">Sindhu Bhavan: 28%</span>
                <span className="text-xs bg-phaseone-blue/20 text-phaseone-blue px-2 py-1 rounded">Bopal: 25%</span>
                <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded">Thaltej: 18%</span>
                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">Bodakdev: 12%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-4 py-12">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
            Our Core Values
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <div key={index} className="p-6 bg-white/5 rounded-2xl border border-white/10 group hover:border-phaseone-blue/50 transition-all duration-300 hover:scale-105">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-phaseone-blue/20 to-phaseone-gold/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <IconComponent className="w-8 h-8 text-phaseone-blue group-hover:text-phaseone-gold" />
                    </div>
                  </div>
                  <h4 className="text-white font-semibold mb-2">{value.title}</h4>
                  <p className="text-gray-500 text-sm">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default AboutUs