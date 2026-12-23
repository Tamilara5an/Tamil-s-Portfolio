import React, { useState, useEffect } from 'react'
import Navbar     from './components/Navbar'
import Hero       from './components/Hero'
import About      from './components/About'
import Skills     from './components/Skills'
import Projects   from './components/Projects'
import FreelancingProjects from './components/FreelancingProjects'
import Experience from './components/Experience'
import Contact    from './components/Contact'
import Footer     from './components/Footer'
import ParticleCursor from './components/ParticleCursor'
import { NAV_ITEMS } from './data/constants'

const App = () => {
  const [activeSection, setActiveSection] = useState('home')

  // Track which section is in view for nav highlight
  useEffect(() => {
    const handleScroll = () => {
      for (const section of NAV_ITEMS) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen overflow-x-hidden w-full bg-[#0f172a] text-[#e2e8f0]">
      <ParticleCursor />
      <Navbar
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />
      <Hero       scrollToSection={scrollToSection} />
      <About />
      <Skills />
      <Projects />
      <FreelancingProjects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
