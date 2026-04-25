import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import HowItWorks from './components/HowItWorks'
import Benefits from './components/Benefits'
import Dashboard from './components/Dashboard'
import TechStack from './components/TechStack'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import Chatbot from './components/Chatbot'
import ScrollProgress from './components/ScrollProgress'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <div className={`min-h-screen bg-brand-dark transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <HowItWorks />
        <Benefits />
        <Dashboard />
        <TechStack />
        <Testimonials />
        <Pricing />
        <CTASection />
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}
