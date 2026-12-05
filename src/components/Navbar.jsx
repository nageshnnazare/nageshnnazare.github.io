import { useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const navLinks = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Awards', href: '#awards', id: 'awards' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Certifications', href: '#certifications', id: 'certifications' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Git Repos', href: '#repos', id: 'repos' },
  { name: 'Publications', href: '#publications', id: 'publications' },
  { name: 'Contact', href: '#contact', id: 'contact', cta: true },
]

export default function Navbar({ scrollY, activeId }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`site-header${scrollY > 50 ? ' site-header--scrolled' : ''}`}
    >
      <nav className="wrap bar" aria-label="Primary navigation">
        <a href="#top" aria-label="Nagesh N Nazare, home" className="brand">
          <span className="brand-mark">
            <img src="/brand-mascot.png" alt="" aria-hidden="true" />
          </span>
          <span>Nagesh N Nazare</span>
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="primary-links"
          className="nav-toggle"
        >
          {mobileOpen ? <X className="i-close" size={22} /> : <Menu className="i-menu" size={22} />}
          <span>{mobileOpen ? 'Close' : 'Menu'}</span>
        </button>

        <div id="primary-links" className={`nav-list${mobileOpen ? ' nav-list--open' : ''}`}>
          {navLinks.map((link) => {
            const active = activeId === link.id
            return (
              <a
                key={link.name}
                href={link.href}
                aria-current={active ? 'location' : undefined}
                onClick={() => setMobileOpen(false)}
                className={`nav-link${active ? ' is-active' : ''}${link.cta ? ' nav-cta' : ''}`}
              >
                {link.name}
              </a>
            )
          })}
          <div className="nav-theme"><ThemeToggle /></div>
        </div>
      </nav>
    </motion.header>
  )
}
