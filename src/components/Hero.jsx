import { motion } from 'framer-motion'
import { GraduationCap, ChevronDown } from 'lucide-react'
import { GithubIcon } from './Icons'

export default function Hero() {
  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <svg className="waves" aria-hidden="true" viewBox="0 0 1440 760" preserveAspectRatio="none">
        <path fill="#e99a68" d="M0 0H1440V575C1210 620 1010 530 760 566S280 626 0 580Z" />
        <path fill="#df895d" d="M0 0H1440V405C1210 450 1010 372 760 408S280 466 0 420Z" />
        <path fill="#d77b55" d="M0 0H1440V238C1210 280 1010 208 760 240S280 296 0 252Z" />
      </svg>

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="title title--hero hero-title"
            id="hero-title"
          >
            <span className="hero-greeting">Hi, I&rsquo;m</span>
            <span className="hero-name">Nagesh N<br />Nazare<span className="hero-title-mark">!</span></span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="lead hero-lead"
          >
            I make software run <span className="text-primary-light font-medium">faster</span>, scale <span className="text-accent font-medium">harder</span>, and crash <span className="hero-never">never</span>.
          </motion.p>

          <div className="cta-row">
            <a className="btn btn--lg" href="#projects">Explore projects <ChevronDown aria-hidden="true" /></a>
            <a className="btn btn--lg btn--white" href="#contact">Get in touch</a>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
            className="hero-socials"
            aria-label="Social profiles"
          >
            {[
              { mascot: '/linkedin-mascot.png', href: 'https://linkedin.com/in/nagesh-n-nazare/', label: 'LinkedIn' },
              { icon: GithubIcon, href: 'https://github.com/nageshnnazare', label: 'GitHub' },
              { icon: GraduationCap, href: 'https://scholar.google.com/citations?user=KDOJ2IAAAAAJ&hl=en', label: 'Scholar' },
              { mascot: '/discord-mascot.png', href: 'https://discord.com/users/876502292604518480', label: 'Discord · ncubed.' },
            ].map(({ icon: Icon, mascot, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="social"
                whileHover={{ y: -2 }}
                whileTap={{ y: 2 }}
                aria-label={label}
              >
                {mascot ? (
                  <img className="social-mascot" src={mascot} alt="" width="32" height="32" />
                ) : (
                  <Icon size={20} />
                )}
                <span>{label}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.15, duration: 0.9, ease: 'easeOut' }}
          className="hero-art"
        >
          <p className="bubble">Works on my machine!</p>
          <div className="mascot">
            <img
              src="/hero-mascot.png"
              alt="Nagesh wearing headphones and programming at his laptop"
              width="480"
              height="480"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
