'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

export default function Projects() {
  const projects = [
    {
      name: 'RepuFi: Rent-a-Reputation Platform',
      date: 'June 2025',
      description:
        'Decentralized SBT-powered reputation lending protocol. Verified newcomers via SoulBound Tokens using AI to compute reputation from GitHub data. Built Chrome extension for on-platform SBT validation and incorporated with Polkadot AssetHub for minting with job-matching filters.',
      tech: ['Node.js', 'Next.js', 'IPFS', 'Polkadot', 'Solidity', 'SBT'],
      links: {
        demo: 'https://repufi.vercel.app/',
        github: 'https://github.com/Pratikkp-code/Repu-Fi',
      },
    },
    {
      name: 'CineVault: Blockchain-Powered Film Distribution',
      date: 'July 2025',
      description:
        'Decentralized platform for small production houses to upload films and register IP on Capo Blockchain. Features dual portals for creators and viewers with wallet support, smart contract-based staking, and transparent revenue sharing.',
      tech: ['Solidity', 'Next.js', 'IPFS', 'Wagmi', 'Ethers.js', 'Web3'],
      links: {
        demo: 'https://cine-vault-camp.vercel.app/',
        github: 'https://github.com/Pratikkp-code/CineVault',
      },
    },
    {
      name: 'TaskMaster: Real-Time Collaborative Task Manager',
      date: 'August 2025',
      description:
        'Full-stack real-time application on decoupled microservices architecture. Features animated Kanban board, calendar view, WebSockets for instant collaboration, Redis Pub/Sub messaging, Google Cloud integration, and Gemini AI assistant.',
      tech: ['Next.js', 'Node.js', 'MongoDB', 'Redis', 'Docker', 'Google Cloud', 'WebSockets'],
      links: {
        demo: 'https://client-jni8.onrender.com/',
        github: 'https://github.com/Pratikkp-code/TaskMaster',
      },
    },
  ]

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-8">
      {/* Section title */}
      <h2 className="text-4xl md:text-5xl font-bold font-mono mb-16 neon-glow glitch" data-glitch="PROJECTS">
        PROJECTS
      </h2>

      {/* Projects grid */}
      <div className="grid grid-cols-1 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="glow-box p-8 rounded-lg group hover:glow-cyan transition-all duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-primary font-mono neon-glow mb-1 group-hover:text-secondary transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-muted-foreground font-mono">{`> ${project.date}`}</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-foreground text-sm md:text-base mb-6 leading-relaxed">
              {project.description}
            </p>

            {/* Tech stack */}
            <div className="mb-6">
              <p className="text-xs text-secondary font-mono mb-3 neon-cyan">{'> TECH STACK'}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 border border-primary/30 rounded text-xs font-mono bg-primary/5 text-primary hover:bg-primary/20 transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex gap-4">
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-secondary hover:text-primary transition-colors duration-300 font-mono text-sm neon-cyan hover:neon-glow"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-secondary hover:text-primary transition-colors duration-300 font-mono text-sm neon-cyan hover:neon-glow"
                >
                  <Github className="w-4 h-4" />
                  View Code
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
