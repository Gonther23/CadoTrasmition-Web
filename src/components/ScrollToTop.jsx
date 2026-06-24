import { motion, useScroll, useTransform } from 'framer-motion'

export default function ScrollToTop() {
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [300, 600], [0, 1])
  const pointerEvents = useTransform(scrollY, [300, 600], ['none', 'auto'])

  return (
    <motion.button
      className="scroll-to-top"
      style={{ opacity, pointerEvents }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Volver arriba"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 15l-6-6-6 6"/>
      </svg>
    </motion.button>
  )
}
