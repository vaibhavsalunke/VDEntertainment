"use client"

import { useState } from 'react'
import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import Events from '@/components/events'
import Celebrities from '@/components/celebrities'
import Concerts from '@/components/concerts'
import Gallery from '@/components/gallery'
import About from '@/components/about'
import Contact from '@/components/contact'
import Footer from '@/components/footer'
import Services from '@/components/services'

export default function Home() {
  const [activeSection, setActiveSection] = useState('home')

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
      {activeSection === 'home' && (
        <>
          <Hero setActiveSection={setActiveSection} />
          <Gallery />
          <Contact />
        </>
      )}
      {activeSection === 'service' && (
        <>
          <Services />
          <Contact />
        </>
      )}
      {activeSection === 'gallery' && <Gallery />}
      {activeSection === 'about' && <About />}
      {activeSection === 'contact' && <Contact />}
      
      <Footer />
    </div>
  )
}
