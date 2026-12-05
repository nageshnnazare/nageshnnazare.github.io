import { motion, useScroll, useSpring } from 'framer-motion'

// A thin gradient bar pinned to the very top that fills as the page scrolls.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  return (
    <motion.div
      style={{ scaleX }}
      className="scroll-progress fixed top-0 left-0 right-0 z-[60] origin-left"
      aria-hidden="true"
    />
  )
}
