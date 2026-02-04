'use client'

import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'

const roles = ['Web3 Developer', 'Blockchain Engineer', 'Full-Stack Builder', 'Hacker']

export default function Hero() {
  const [displayedText, setDisplayedText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < currentRole.length) {
        setDisplayedText(currentRole.slice(0, charIndex + 1))
        setCharIndex(charIndex + 1)
      } else if (isDeleting && charIndex > 0) {
        setDisplayedText(currentRole.slice(0, charIndex - 1))
        setCharIndex(charIndex - 1)
      } else if (!isDeleting && charIndex === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1500)
      } else if (isDeleting && charIndex === 0) {
        setRoleIndex((prev) => (prev + 1) % roles.length)
        setIsDeleting(false)
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timer)
  }, [charIndex, isDeleting, roleIndex])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-8 overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent" />
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                opacity="0.3"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Floating code snippets */}
      <div className="absolute top-20 left-10 text-xs font-mono opacity-30 text-secondary hidden md:block animate-pulse">
        {'<Web3 />'}
      </div>
      <div className="absolute bottom-32 right-10 text-xs font-mono opacity-30 text-accent hidden md:block animate-pulse" style={{ animationDelay: '1s' }}>
        {'const chain = "Polkadot"'}
      </div>
      <div className="absolute top-40 right-20 text-xs font-mono opacity-30 text-primary hidden md:block animate-pulse" style={{ animationDelay: '2s' }}>
        {'function deploy() {}'}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl">
        {/* Status pills */}
        <div className="flex gap-2 justify-center mb-8 flex-wrap">
          <div className="px-3 py-1 border border-primary/50 rounded-full text-xs font-mono neon-glow">
            {'> SYSTEM ONLINE'}
          </div>
          <div className="px-3 py-1 border border-secondary/50 rounded-full text-xs font-mono neon-cyan">
            {'> STATUS: READY'}
          </div>
        </div>

        {/* Glitch title */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4 font-mono neon-glow glitch" data-glitch="PRATIK KAPURE">
          PRATIK KAPURE
        </h1>

        {/* Typewriter roles */}
        <div className="text-xl md:text-3xl font-mono text-secondary mb-6 h-12 flex items-center justify-center">
          <span>{'> '}</span>
          <span className="neon-cyan">{displayedText}</span>
          <span className="animate-pulse">|</span>
        </div>

        {/* Description */}
        <p className="text-sm md:text-base text-muted-foreground mb-8 max-w-2xl mx-auto font-mono">
          Full-stack Web3 developer building decentralized applications on blockchain networks.
          Specialized in Solidity, Next.js, and creating innovative solutions with smart contracts.
          Currently building at the intersection of Web3 and DeFi.
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-4 justify-center mb-12 flex-wrap">
          <a
            href="#projects"
            className="px-6 py-3 border border-primary bg-black hover:bg-primary/10 text-primary font-mono text-sm transition-all duration-300 neon-glow hover:shadow-lg"
          >
            {'> VIEW PROJECTS'}
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-secondary bg-black hover:bg-secondary/10 text-secondary font-mono text-sm transition-all duration-300 neon-cyan hover:shadow-lg"
          >
            {'> GET IN TOUCH'}
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="animate-bounce">
          <ChevronDown className="mx-auto w-6 h-6 text-primary" />
        </div>
      </div>
    </section>
  )
}
