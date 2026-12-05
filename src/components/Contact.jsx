import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import TiltCard from './TiltCard'
import { Send, CheckCircle, AlertCircle, GraduationCap } from 'lucide-react'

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
    icon: GraduationCap,
    external: true,
  },
  {
    label: 'Email nageshnnazare.official@gmail.com',
    href: 'mailto:nageshnnazare.official@gmail.com',
    image: '/gmail-mascot.png',
    external: false,
  },
]

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    const form = e.target
    const data = new FormData(form)

    try {
      const res = await fetch('https://formspree.io/f/mwvzjkkv', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })

      if (res.ok) {
        setStatus('sent')
        form.reset()
        setTimeout(() => setStatus('idle'), 4000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 3000)
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <SectionWrapper
      id="contact"
      title="Get in Touch"
      titleId="contact-title"
      titleClassName="title--hero"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <p className="text-gray-300 leading-relaxed">
            Have a question, an opportunity, or just want to say hi? Fill out the form and I'll get back to you.
          </p>
          <p className="text-sm text-gray-500">
            Your message will be delivered directly to me. I typically respond within 24 hours.
          </p>
          <div className="contact-socials" role="group" aria-label="Contact and social links">
            {contactLinks.map(({ label, href, image, icon: Icon, external }) => (
              <motion.a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="contact-social-link"
                aria-label={label}
                title={label}
                whileHover={{ y: -3 }}
                whileTap={{ y: 1 }}
              >
                {image ? (
                  <img src={image} alt="" width="68" height="68" loading="lazy" decoding="async" />
                ) : (
                  <Icon size={34} aria-hidden="true" />
                )}
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <TiltCard className="rounded-3xl" tiltIntensity={6} glare>
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-3xl card-strong space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="text-xs text-gray-500 uppercase tracking-wider">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="mt-1 w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-gray-200 text-sm placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-xs text-gray-500 uppercase tracking-wider">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="mt-1 w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-gray-200 text-sm placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="phone" className="text-xs text-gray-500 uppercase tracking-wider">Phone (optional)</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="mt-1 w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-gray-200 text-sm placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-xs text-gray-500 uppercase tracking-wider">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="mt-1 w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-gray-200 text-sm placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all resize-none"
                  placeholder="Your message..."
                />
              </div>
              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-[#fff] font-medium text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/25 transition-shadow disabled:opacity-60"
              >
                {status === 'sent' && <><CheckCircle size={16} /> Sent! I'll get back to you.</>}
                {status === 'error' && <><AlertCircle size={16} /> Something went wrong. Try again.</>}
                {status === 'sending' && <>Sending...</>}
                {status === 'idle' && <><Send size={16} /> Send Message</>}
              </motion.button>
            </form>
          </TiltCard>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
