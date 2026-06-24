import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="hero" id="inicio" aria-label="Sección principal">
      <div className="hero-pattern" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-content" style={{ opacity, willChange: 'opacity' }}>
        <motion.div className="hero-tag"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="hero-tag-line" />
          <span>Centro Autorizado</span>
        </motion.div>

        <motion.h1 className="hero-title"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          Transmisiones que<br />
          <span className="gradient-text">mantienen tu flota en marcha</span>
        </motion.h1>

        <motion.p className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          Diagnóstico computarizado con Allison DOC®, reparación especializada
          y mantenimiento preventivo para transmisiones automáticas de flotas
          comerciales, autobuses y maquinaria industrial.
        </motion.p>

        <motion.div className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <a href="#contacto" className="btn btn-accent">Solicitar cotización</a>
          <a href="#servicios" className="btn btn-secondary" style={{ color: 'white', borderColor: 'oklch(1 1 1 / 0.25)' }}>Ver servicios →</a>
        </motion.div>

        <motion.div className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          <span>Allison Transmission®</span>
        </motion.div>

        <div className="hero-stats">
          {[
            { num: '15+', label: 'Años de experiencia' },
            { num: '2,800+', label: 'Transmisiones reparadas' },
            { num: '150+', label: 'Flotas atendidas' },
            { num: '99%', label: 'Disponibilidad de partes' },
          ].map((s, i) => (
            <motion.div key={s.label} className="hero-stat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
            >
              <span className="hero-stat-num">{s.num}</span>
              <span className="hero-stat-label">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
