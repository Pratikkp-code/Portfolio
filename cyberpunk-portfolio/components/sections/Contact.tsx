'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react'

export default function Contact() {
  const contactInfo = [
    {
      label: 'Email',
      value: 'pratikkapure20@gmail.com',
      href: 'mailto:pratikkapure20@gmail.com',
      icon: Mail,
    },
    {
      label: 'Phone',
      value: '+91-876-7536-423',
      href: 'tel:+91-876-7536-423',
      icon: Phone,
    },
    {
      label: 'Location',
      value: 'Lucknow, India',
      icon: MapPin,
    },
  ]

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/Pratikkp-code',
      icon: Github,
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/pratik-kapure-919639313/',
      icon: Linkedin,
    },
  ]

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-8">
      {/* Section title */}
      <h2 className="text-4xl md:text-5xl font-bold font-mono mb-16 neon-glow glitch" data-glitch="CONTACT">
        GET IN TOUCH
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold font-mono text-secondary mb-8 neon-cyan">
            {'> CONTACT INFORMATION'}
          </h3>

          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <motion.div
                  key={index}
                  className="glow-box p-4 rounded-lg"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-start gap-4">
                    <Icon className="w-5 h-5 text-primary mt-1" style={{ filter: 'drop-shadow(0 0 8px #00ff00)' }} />
                    <div>
                      <p className="text-xs text-muted-foreground font-mono mb-1">
                        {`> ${info.label.toUpperCase()}`}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-primary font-mono hover:text-secondary transition-colors duration-300 neon-glow hover:neon-cyan break-all"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-primary font-mono neon-glow">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Message form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold font-mono text-secondary mb-8 neon-cyan">
            {'> SEND MESSAGE'}
          </h3>

          <form className="space-y-4" onSubmit={(e) => {
            e.preventDefault()
            // Handle form submission
            alert('Thank you for your message! I will get back to you soon.')
          }}>
            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-black border border-primary/50 rounded px-4 py-2 text-primary font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all duration-300"
                required
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-black border border-primary/50 rounded px-4 py-2 text-primary font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all duration-300"
                required
              />
            </div>

            <div>
              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full bg-black border border-primary/50 rounded px-4 py-2 text-primary font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all duration-300 resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 border border-primary bg-black hover:bg-primary/10 text-primary font-mono text-sm transition-all duration-300 neon-glow hover:shadow-lg rounded"
            >
              {'> SEND MESSAGE'}
            </button>
          </form>
        </motion.div>
      </div>

      {/* Social links */}
      <motion.div
        className="mt-16 glow-box p-8 rounded-lg text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h4 className="text-lg font-bold font-mono text-secondary mb-6 neon-cyan">
          {'> CONNECT ON SOCIAL MEDIA'}
        </h4>

        <div className="flex gap-8 justify-center">
          {socialLinks.map((link) => {
            const Icon = link.icon
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary hover:text-secondary transition-all duration-300 font-mono neon-glow hover:neon-cyan group"
              >
                <Icon className="w-6 h-6 group-hover:drop-shadow-lg" />
                <span className="text-sm">{link.name}</span>
              </a>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}
