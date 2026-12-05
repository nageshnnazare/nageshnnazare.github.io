import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { GithubIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <p className="footer-copy">
          Nagesh N Nazare &copy; {new Date().getFullYear()}
        </p>
        <ul className="footer-links" aria-label="Elsewhere">
            {[
              { mascot: '/linkedin-mascot.png', href: 'https://linkedin.com/in/nagesh-n-nazare/', label: 'LinkedIn' },
              { icon: GithubIcon, href: 'https://github.com/nageshnnazare', label: 'GitHub' },
              { icon: GraduationCap, href: 'https://scholar.google.com/citations?user=KDOJ2IAAAAAJ&hl=en', label: 'Google Scholar' },
              { mascot: '/discord-mascot.png', href: 'https://discord.com/users/876502292604518480', label: 'Discord · ncubed.' },
            ].map(({ icon: Icon, mascot, href, label }) => (
              <li key={label}>
                <motion.a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 2 }}
                  className="footer-link"
                >
                  {mascot ? (
                    <img className="social-mascot" src={mascot} alt="" width="28" height="28" />
                  ) : (
                    <Icon size={18} />
                  )}
                  {label}
                </motion.a>
              </li>
            ))}
        </ul>
      </div>
    </footer>
  )
}
