import { ArrowUp } from 'lucide-react'

const contactLinks = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/nagesh-n-nazare/',
    image: '/linkedin-mascot.png',
    external: true,
  },
  {
    label: 'Discord: ncubed.',
    href: 'https://discord.com/users/876502292604518480',
    image: '/discord-mascot.png',
    external: true,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/nageshnnazare',
    image: '/github-mascot.png',
    external: true,
  },
  {
    label: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=KDOJ2IAAAAAJ&hl=en',
    image: '/google-scholar-mascot.png',
    external: true,
  },
  {
    label: 'Email nageshnnazare.official@gmail.com',
    href: 'mailto:nageshnnazare.official@gmail.com',
    image: '/gmail-mascot.png',
    external: false,
  },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <p className="footer-copy">
          Nagesh N Nazare &copy; {new Date().getFullYear()}
        </p>
        <div className="contact-socials" role="group" aria-label="Contact and social links">
          {contactLinks.map(({ label, href, image, external }) => (
            <a
              key={label}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="contact-social-link"
              aria-label={label}
              title={label}
            >
              <img src={image} alt="" width="68" height="68" loading="lazy" decoding="async" />
            </a>
          ))}
        </div>
        <a className="btn footer-top-button" href="#top">
          <ArrowUp aria-hidden="true" />
          <span>Back to top</span>
        </a>
      </div>
    </footer>
  )
}
