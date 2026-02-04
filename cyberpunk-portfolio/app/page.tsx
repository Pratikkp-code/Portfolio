'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Terminal, Github, Linkedin, Mail } from 'lucide-react'
import Hero from '@/components/sections/Hero'
import Navbar from '@/components/sections/Navbar'
import Education from '@/components/sections/Education'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Achievements from '@/components/sections/Achievements'
import Leadership from '@/components/sections/Leadership'
import Contact from '@/components/sections/Contact'

export default function Home() {
  const [showNav, setShowNav] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Smooth scroll behavior is handled by CSS
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-black text-primary overflow-x-hidden">
      {/* Scanlines overlay */}
      <div className="fixed inset-0 scanlines pointer-events-none z-50" />
      
      {/* Navigation */}
      <Navbar showNav={showNav} setShowNav={setShowNav} />

      {/* Hero Section */}
      <Hero />

      {/* Sections */}
      <section id="education" className="min-h-screen flex items-center py-20">
        <Education />
      </section>

      <section id="skills" className="min-h-screen flex items-center py-20">
        <Skills />
      </section>

      <section id="projects" className="min-h-screen flex items-center py-20">
        <Projects />
      </section>

      <section id="achievements" className="min-h-screen flex items-center py-20">
        <Achievements />
      </section>

      <section id="leadership" className="min-h-screen flex items-center py-20">
        <Leadership />
      </section>

      <section id="contact" className="min-h-screen flex items-center py-20">
        <Contact />
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-primary/30 py-8 px-4 text-center">
        <p className="text-muted-foreground">
          © 2025 Pratik Kapure. Built with cyberpunk aesthetics.
        </p>
      </footer>
    </main>
  )
}
