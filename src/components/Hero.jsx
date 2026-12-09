import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, ChevronDown } from 'lucide-react'
import { DiscordIcon, GithubIcon, LinkedinIcon } from './Icons'

const BUBBLE_QUOTES = [
  'Not a bug, a feature!',
  "Friday deploys build character.",
  "It's a simple change.",
  "Segmentation fault (core dumped).", 
  "Memory leak? More like surprise RAM caching.",
  "1 missing semicolon. 4,000 template errors.",
  "Code never lies, comments sometimes do.",
  "It compiled on the first try. Now I'm scared.",
  "void* — because types are optional.",
  "Stack overflow? Just allocate on the heap.",
  "Pointer to a pointer to a headache.",
  "Out of bounds, out of luck.",
  'Works on my machine!',
  'Just one more commit.',
  "Manual memory management builds character.",
  "Delete code, delete bugs.",
  'It works locally.',
  'Try clearing the cache.',
  "Let's refactor later.",
  "I turn coffee into code.",
  "It works, don't touch!",
  "Ship it and pray.",
  "Fast code, slow compile.",
  "Real programmers manage their own heap.",
  "printf debugging > actual debugger.",
  "reinterpret_cast: trust me, bro.",
  "Works with -O0, crashes with -O2.",
  "Zero-cost abstractions, high-cost sanity.",
  "No bounds checking, pure adrenaline."
]

export default function Hero() {
  const [bubbleText, setBubbleText] = useState(BUBBLE_QUOTES[0])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let quoteIndex = 0
    let charIndex = BUBBLE_QUOTES[0].length
    let deleting = true
    let timer

    const tick = () => {
      const quote = BUBBLE_QUOTES[quoteIndex]

      if (deleting) {
        charIndex -= 1
        setBubbleText(quote.slice(0, charIndex))

        if (charIndex === 0) {
          quoteIndex = (quoteIndex + 1) % BUBBLE_QUOTES.length
          deleting = false
          timer = window.setTimeout(tick, 250)
        } else {
          timer = window.setTimeout(tick, 28)
        }
        return
      }

      const nextQuote = BUBBLE_QUOTES[quoteIndex]
      charIndex += 1
      setBubbleText(nextQuote.slice(0, charIndex))

      if (charIndex === nextQuote.length) {
        deleting = true
        timer = window.setTimeout(tick, 1600)
      } else {
        timer = window.setTimeout(tick, 48)
      }
    }

    timer = window.setTimeout(tick, 1800)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <svg className="waves" aria-hidden="true" viewBox="0 0 1440 760" preserveAspectRatio="none">
        <path fill="var(--hero-wave-1)" d="M0 0H1440V575C1210 620 1010 530 760 566S280 626 0 580Z" />
        <path fill="var(--hero-wave-2)" d="M0 0H1440V405C1210 450 1010 372 760 408S280 466 0 420Z" />
        <path fill="var(--hero-wave-3)" d="M0 0H1440V238C1210 280 1010 208 760 240S280 296 0 252Z" />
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
            <span className="hero-name">Nagesh<span className="hero-title-mark">!</span></span>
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
              { icon: LinkedinIcon, href: 'https://linkedin.com/in/nagesh-n-nazare/', label: 'LinkedIn' },
              { icon: GithubIcon, href: 'https://github.com/nageshnnazare', label: 'GitHub' },
              { icon: GraduationCap, href: 'https://scholar.google.com/citations?user=KDOJ2IAAAAAJ&hl=en', label: 'Scholar' },
              { icon: DiscordIcon, href: 'https://discord.com/users/876502292604518480', label: 'Discord' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="social"
                aria-label={label}
              >
                <Icon size={20} aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.15, duration: 0.9, ease: 'easeOut' }}
          className="hero-art"
        >
          <p className="bubble">
            <span>{bubbleText}</span>
            <span className="bubble-caret" aria-hidden="true" />
          </p>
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
