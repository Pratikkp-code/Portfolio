'use client'

import { motion } from 'framer-motion'

export default function Skills() {
  const skillsData = [
    {
      category: 'Languages',
      skills: ['C', 'C++', 'Python', 'JavaScript', 'Solidity', 'Java', 'Bash'],
      color: 'text-primary',
    },
    {
      category: 'Frontend',
      skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'HTML5', 'CSS3'],
      color: 'text-secondary',
    },
    {
      category: 'Backend',
      skills: [
        'Node.js',
        'Express.js',
        'REST APIs',
        'MongoDB',
        'PostgreSQL',
        'MySQL',
        'Google Cloud',
        'Web Sockets',
        'Docker',
      ],
      color: 'text-accent',
    },
    {
      category: 'Web3 & Blockchain',
      skills: ['Solidity Smart Contracts', 'Hardhat', 'Ethers.js', 'Wagmi', 'Chainlink VRF', 'IPFS', 'Pinata'],
      color: 'text-primary',
    },
    {
      category: 'Developer Tools',
      skills: ['Git', 'GitHub', 'Postman', 'NPM', 'Redis', 'Vercel', 'Render', 'FastAPI'],
      color: 'text-secondary',
    },
    {
      category: 'DSA',
      skills: ['Data Structures', 'Algorithms', 'Intermediate Level'],
      color: 'text-accent',
    },
  ]

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-8">
      {/* Section title */}
      <h2 className="text-4xl md:text-5xl font-bold font-mono mb-16 neon-glow glitch" data-glitch="SKILLS">
        SKILLS
      </h2>

      {/* Skills grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillsData.map((skillGroup, groupIndex) => (
          <motion.div
            key={groupIndex}
            className="glow-box p-6 rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
            viewport={{ once: true }}
          >
            {/* Category title */}
            <h3 className={`text-lg font-bold font-mono mb-4 ${skillGroup.color}`}>
              {`> ${skillGroup.category.toUpperCase()}`}
            </h3>

            {/* Skills chips */}
            <div className="flex flex-wrap gap-2">
              {skillGroup.skills.map((skill, index) => (
                <motion.span
                  key={index}
                  className="px-3 py-1 border border-current/50 rounded-full text-xs font-mono bg-black/40 hover:bg-current/10 transition-all duration-300 cursor-default hover:shadow-lg"
                  style={{
                    color: skillGroup.color === 'text-primary' ? '#00ff00' : skillGroup.color === 'text-secondary' ? '#00ffff' : '#ff00ff',
                    textShadow: `0 0 10px ${skillGroup.color === 'text-primary' ? '#00ff00' : skillGroup.color === 'text-secondary' ? '#00ffff' : '#ff00ff'}`,
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* DSA section */}
      <motion.div
        className="mt-8 glow-box p-6 rounded-lg"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h3 className="text-lg font-bold font-mono mb-4 text-primary neon-glow">
          {'> COMPETITIVE PROGRAMMING'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-secondary font-mono text-sm neon-cyan mb-2">Problems Solved</p>
            <p className="text-2xl font-bold text-primary neon-glow">300+</p>
          </div>
          <div>
            <p className="text-secondary font-mono text-sm neon-cyan mb-2">Contests</p>
            <p className="text-2xl font-bold text-primary neon-glow">50+</p>
          </div>
          <div>
  <p className="text-secondary font-mono text-sm neon-cyan mb-2">
    Platforms
  </p>

  <p className="text-sm text-foreground font-mono space-x-2">
    <a
      href="https://codeforces.com/profile/Pratik28_coder"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-cyan-400 transition"
    >
      Codeforces
    </a>

    <span>, </span>

    <a
      href="https://www.codechef.com/users/pratikkp28"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-cyan-400 transition"
    >
      CodeChef
    </a>

    <span>, </span>

    <a
      href="https://leetcode.com/u/pratik_coder20/"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-cyan-400 transition"
    >
      LeetCode
    </a>
  </p>
</div>

        </div>
      </motion.div>
    </div>
  )
}
