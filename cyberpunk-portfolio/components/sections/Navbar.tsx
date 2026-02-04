'use client'

import { useState } from 'react'
import { Terminal, X } from 'lucide-react'

interface NavbarProps {
  showNav: boolean
  setShowNav: (show: boolean) => void
}

export default function Navbar({ showNav, setShowNav }: NavbarProps) {
  const links = [
    { label: 'Education', href: '#education' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Leadership', href: '#leadership' },
    { label: 'Contact', href: '#contact' },
  ]

  const handleLinkClick = () => {
    setShowNav(false)
  }

  return (
    <>
      {/* Terminal button */}
      <button
        onClick={() => setShowNav(!showNav)}
        className="fixed top-6 right-6 z-40 p-3 border border-primary/50 bg-black hover:bg-primary/10 text-primary transition-all duration-300 neon-glow"
        aria-label="Toggle navigation"
      >
        {showNav ? <X className="w-6 h-6" /> : <Terminal className="w-6 h-6" />}
      </button>

      {/* Navigation panel */}
      {showNav && (
        <div className="fixed inset-0 z-30 pointer-events-none">
          {/* Background overlay */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm pointer-events-auto"
            onClick={() => setShowNav(false)}
          />

          {/* Side panel */}
          <div className="absolute top-0 right-0 h-full w-64 bg-black border-l border-primary/30 pointer-events-auto glassmorphism animate-in slide-in-from-right duration-300">
            {/* Boot animation text */}
            <div className="p-6 font-mono text-xs text-muted-foreground mb-8">
              <div className="neon-glow mb-2">{'> SYSTEM BOOT...'}</div>
              <div className="neon-glow mb-2">{'> INITIALIZING NAVIGATION'}</div>
              <div className="neon-glow">{'> READY'}</div>
            </div>

            {/* Navigation links */}
            <nav className="space-y-4 px-6">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="block font-mono text-sm text-primary hover:text-secondary transition-all duration-300 hover:translate-x-2 neon-glow hover:neon-cyan"
                >
                  {`> ${link.label}`}
                </a>
              ))}
            </nav>

            {/* Social links */}
            <div className="absolute bottom-6 left-6 right-6 border-t border-primary/20 pt-6">
              <div className="flex gap-4">
                <a
                  href="https://github.com/Pratikkp-code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-secondary transition-colors duration-300 neon-glow hover:neon-cyan"
                  aria-label="GitHub"
                >
                  <span className="font-mono text-xs">GITHUB</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/pratik-kapure-919639313/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-secondary transition-colors duration-300 neon-glow hover:neon-cyan"
                  aria-label="LinkedIn"
                >
                  <span className="font-mono text-xs">LINKEDIN</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
