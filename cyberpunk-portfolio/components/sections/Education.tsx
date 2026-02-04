'use client'

import { motion } from 'framer-motion'

export default function Education() {
  const education = {
    school: 'Indian Institute of Information Technology Lucknow',
    degree: 'Bachelor of Technology in Information Technology',
    duration: 'August 2024 - June 2028',
    cgpa: '8.3/10.0',
    location: 'Lucknow, India',
    coursework: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Full-Stack Web Development',
      'Software Engineering',
      'Data Communications',
      'Computer Networks',
    ],
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-8">
      {/* Section title */}
      <h2 className="text-4xl md:text-5xl font-bold font-mono mb-16 neon-glow glitch" data-glitch="EDUCATION">
        EDUCATION
      </h2>

      {/* Education card */}
      <motion.div
        className="glow-box p-8 rounded-lg"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {/* Header */}
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-primary font-mono neon-glow mb-2">
            {education.degree}
          </h3>
          <p className="text-secondary text-lg font-mono neon-cyan">{education.school}</p>
          <div className="flex gap-4 mt-3 text-sm font-mono">
            <span className="text-muted-foreground">
              {'> '}
              {education.location}
            </span>
            <span className="text-muted-foreground">
              {'> '}
              {education.duration}
            </span>
          </div>
        </div>

        {/* CGPA */}
        <div className="mb-8 p-4 border border-primary/30 rounded bg-primary/5">
          <p className="font-mono">
            <span className="text-secondary">CGPA:</span>
            <span className="ml-2 text-primary neon-glow">{education.cgpa}</span>
          </p>
        </div>

        {/* Coursework */}
        <div>
          <h4 className="text-secondary font-mono text-sm mb-4 neon-cyan">
            {'> RELEVANT COURSEWORK'}
          </h4>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {education.coursework.map((course, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-2 text-sm"
                variants={cardVariants}
              >
                <span className="text-accent">{'>'}</span>
                <span className="text-foreground font-mono">{course}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
