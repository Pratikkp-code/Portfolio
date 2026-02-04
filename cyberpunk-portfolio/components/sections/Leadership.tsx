'use client'

import { motion } from 'framer-motion'
import { Users, BookOpen } from 'lucide-react'

export default function Leadership() {
  const experiences = [
    {
      title: 'Google Developers Group (GDG) - Web Development Wing',
      organization: 'IIIT Lucknow',
      role: 'Member at Web Development Wing',
      duration: 'September 2025 - Present',
      description:
        'Lead technical workshops on Web Development architecture for 200+ students, promoting industry-standard development practices.',
      icon: Users,
      color: 'text-primary',
    },
  ]

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-8">
      {/* Section title */}
      <h2 className="text-4xl md:text-5xl font-bold font-mono mb-16 neon-glow glitch" data-glitch="LEADERSHIP">
        LEADERSHIP & COLLABORATION
      </h2>

      {/* Experience cards */}
      <div className="space-y-8">
        {experiences.map((exp, index) => {
          const Icon = exp.icon
          return (
            <motion.div
              key={index}
              className="glow-box p-8 rounded-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className={`text-2xl font-bold font-mono ${exp.color} neon-glow mb-2`}>
                    {exp.title}
                  </h3>
                  <p className="text-secondary font-mono neon-cyan text-sm mb-2">
                    {exp.organization}
                  </p>
                  <div className="flex gap-4 text-xs font-mono text-muted-foreground">
                    <span>{`> Role: ${exp.role}`}</span>
                    <span>{`> ${exp.duration}`}</span>
                  </div>
                </div>
                <Icon className={`w-8 h-8 ${exp.color}`} style={{ filter: 'drop-shadow(0 0 10px currentColor)' }} />
              </div>

              {/* Description */}
              <p className="text-foreground leading-relaxed">
                {exp.description}
              </p>

              {/* Stats */}
              <div className="mt-6 p-4 border border-primary/20 rounded bg-primary/5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-secondary font-mono mb-1">Students Impacted</p>
                    <p className="text-2xl font-bold text-primary neon-glow">200+</p>
                  </div>
                  <div>
                    <p className="text-xs text-secondary font-mono mb-1">Focus Area</p>
                    <p className="text-sm text-foreground font-mono">Web Development</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Additional info */}
      <motion.div
        className="mt-12 glow-box p-6 rounded-lg"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h4 className="text-lg font-bold font-mono text-secondary mb-4 neon-cyan">
          {'> CORE VALUES'}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-primary font-mono mb-2">Knowledge Sharing</p>
            <p className="text-sm text-muted-foreground">
              Passionate about teaching and spreading awareness about modern web technologies
            </p>
          </div>
          <div>
            <p className="text-secondary font-mono mb-2">Innovation</p>
            <p className="text-sm text-muted-foreground">
              Constantly experimenting with new technologies and pushing boundaries
            </p>
          </div>
          <div>
            <p className="text-accent font-mono mb-2">Collaboration</p>
            <p className="text-sm text-muted-foreground">
              Building strong communities and fostering industry-standard practices
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
