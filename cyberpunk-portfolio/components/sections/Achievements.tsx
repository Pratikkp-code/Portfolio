'use client'

import { motion } from 'framer-motion'
import { Award, Trophy, Zap } from 'lucide-react'

export default function Achievements() {
  const achievements = [
    {
      title: 'Polkadot AssetHub Hackathon',
      description: 'Ranked Top 18 teams nationally, invited to Goa finale',
      date: 'June 2025',
      icon: Trophy,
      color: 'text-primary',
    },
    {
      title: 'Competitive Programming',
      description: 'Solved 300+ problems and participated in 50+ contests on Codeforces, CodeChef, and LeetCode',
      date: 'Ongoing',
      icon: Zap,
      color: 'text-secondary',
    },
    {
      title: 'FOSS Weekend',
      description: 'Ranked 19th of 112 contributors at IIIT Lucknow',
      date: '2025',
      icon: Award,
      color: 'text-accent',
    },
    {
      title: 'Axios Week',
      description: 'Won 3rd prize in "SuperDeployment" event organized by Web Wing at IIIT Lucknow',
      date: '2025',
      icon: Trophy,
      color: 'text-primary',
    },
    {
      title: 'JEE Main 2024',
      description: 'Secured 98.563 percentile, top 1.5% among 1.4 million candidates',
      date: '2024',
      icon: Award,
      color: 'text-secondary',
    },
  ]

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-8">
      {/* Section title */}
      <h2 className="text-4xl md:text-5xl font-bold font-mono mb-16 neon-glow glitch" data-glitch="ACHIEVEMENTS">
        ACHIEVEMENTS
      </h2>

      {/* Timeline */}
      <div className="space-y-6">
        {achievements.map((achievement, index) => {
          const Icon = achievement.icon
          return (
            <motion.div
              key={index}
              className="glow-box p-6 rounded-lg relative"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Timeline node */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 border-2 border-primary bg-black rounded-full" />

              {/* Content */}
              <div className="ml-8">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className={`text-xl font-bold font-mono ${achievement.color}`}>
                      {achievement.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-mono mt-1">
                      {`> ${achievement.date}`}
                    </p>
                  </div>
                  <Icon className={`w-5 h-5 ${achievement.color}`} style={{ filter: `drop-shadow(0 0 8px ${achievement.color === 'text-primary' ? '#00ff00' : achievement.color === 'text-secondary' ? '#00ffff' : '#ff00ff'})` }} />
                </div>

                <p className="text-foreground text-sm leading-relaxed">
                  {achievement.description}
                </p>
              </div>

              {/* Connecting line to next item */}
              {index !== achievements.length - 1 && (
                <div className="absolute left-0 -bottom-6 w-0.5 h-6 bg-gradient-to-b from-primary/50 to-transparent" />
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
