import { motion } from 'framer-motion'

export default function SectionWrapper({ id, title, children, className = '', titleId, titleClassName = '' }) {
  const tone = id === 'about' ? 'section--accent' : id === 'contact' ? 'section--blue' : 'section--paper'
  const resolvedTitleId = titleId || `${id}-heading`

  return (
    <section id={id} aria-labelledby={resolvedTitleId} className={`site-section ${tone} ${className}`}>
      {id === 'contact' && (
        <svg className="waves contact-waves" aria-hidden="true" viewBox="0 0 1440 600" preserveAspectRatio="none">
          <path fill="var(--hero-wave-1)" d="M0 0H1440V470C1210 510 1010 430 760 460S280 510 0 470Z" />
          <path fill="var(--hero-wave-2)" d="M0 0H1440V330C1210 368 1010 300 760 330S280 376 0 340Z" />
          <path fill="var(--hero-wave-3)" d="M0 0H1440V190C1210 226 1010 164 760 190S280 232 0 200Z" />
        </svg>
      )}
      <div className="wrap section-inner">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.2, 0.9, 0.3, 1.25] }}
          className="section-head"
        >
          <div className="flex items-center gap-4">
            <h2
              id={resolvedTitleId}
              className={['title', 'title--section', 'section-title', titleClassName].filter(Boolean).join(' ')}
            >
              <span className="section-title-text">
                {title}
              </span>
            </h2>
            <div className="section-title-rule" />
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="section-title-underline"
          />
        </motion.div>
        {children}
      </div>
    </section>
  )
}
