import { motion } from 'framer-motion'
import { GraduationCap, ChevronDown } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import ParticleBackground from './ParticleBackground'

export default function Hero() {
  return (
    <section className="hero-section relative min-h-screen flex items-center px-4 sm:px-6 overflow-hidden">
      <ParticleBackground />

      <div className="hero-layout relative z-10 w-full max-w-6xl mx-auto">
        <div className="hero-copy">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-kicker"
          >
            <span className="hero-kicker-dot" />
            Staff Engineer, R&amp;D
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8, ease: 'easeOut' }}
            className="hero-title"
          >
            Nagesh N<br className="hidden sm:block" /> Nazare<span className="hero-title-mark">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="hero-lead"
          >
            I make software run <span className="text-primary-light font-medium">faster</span>, scale <span className="text-accent font-medium">harder</span>, and crash <span className="hero-never">never</span>.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="hero-experience"
          >
            8+ yrs deep in C/C++ &middot; performance &middot; compilers &middot; embedded systems
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="hero-topics"
            aria-label="Areas of expertise"
          >
            {['C/C++', 'Compilers', 'Performance', 'Embedded'].map((topic) => (
              <span className="hero-topic" key={topic}>{topic}</span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="hero-socials"
          >
            {[
              { icon: LinkedinIcon, href: 'https://linkedin.com/in/nagesh-n-nazare/', label: 'LinkedIn' },
              { icon: GithubIcon, href: 'https://github.com/nageshnnazare', label: 'GitHub' },
              { icon: GraduationCap, href: 'https://scholar.google.com/citations?user=KDOJ2IAAAAAJ&hl=en', label: 'Scholar' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full glass-button transition-colors duration-300"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                aria-label={label}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.25, duration: 0.9, ease: 'easeOut' }}
          className="hero-art"
        >
          <div className="hero-art-frame">
            <span className="hero-art-label">SYSTEMS · PERFORMANCE · R&amp;D</span>
            <img
              className="hero-mascot"
              src="/nagesh-mascot.png"
              alt="Nagesh's mascot working at a laptop"
              fetchPriority="high"
              decoding="async"
            />
            <span className="hero-art-index" aria-hidden="true">NN / 01</span>
          </div>
          <span className="hero-art-spark hero-art-spark--one" aria-hidden="true">✳</span>
          <span className="hero-art-spark hero-art-spark--two" aria-hidden="true">✳</span>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 hover:text-primary transition-colors z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.a>
    </section>
  )
}
