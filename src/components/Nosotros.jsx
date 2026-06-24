import { motion } from 'framer-motion'

const highlights = [
  { label: 'Misión', value: 'Brindar soluciones integrales en transmisiones automáticas Allison con la más alta calidad técnica y el respaldo directo de fábrica.' },
  { label: 'Visión', value: 'Ser el centro de servicio Allison de referencia en la región, reconocido por nuestra excelencia técnica y compromiso incondicional con el cliente.' },
]

const values = ['Calidad', 'Compromiso', 'Integridad', 'Innovación', 'Excelencia', 'Trabajo en Equipo']

const allisonData = [
  { num: '1915', label: 'Fundación Allison Transmission' },
  { num: '150+', label: 'Países con presencia' },
  { num: '1,600+', label: 'Distribuidores autorizados' },
  { num: '900+', label: 'Patentes activas' },
]

const meta = [
  { label: 'Certificaciones', value: 'Técnicos certificados Allison · Diagnóstico DOC® · FuelSense® 2.0' },
  { label: 'Series', value: '1000 · 2000 · 3000 · 4000 · 9-Speed · Student Driver' },
  { label: 'Partes', value: 'Allison Genuine Parts™ · Allison Genuine Reman™ · Convertidores de par' },
  { label: 'Cobertura', value: 'Flotas comerciales · Autobuses · Urbanos · Maquinaria industrial' },
]

export default function Nosotros() {
  return (
    <section className="section section-nosotros" id="nosotros" aria-label="Sobre nosotros">
      <div className="section-content">
        <motion.div className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ willChange: 'transform, opacity' }}
        >
          <div className="section-tag">
            <span className="section-tag-line" />
            <span>Quiénes somos</span>
          </div>
          <h2 className="section-title">Autorizados por <span>Allison Transmission</span></h2>
          <p className="section-desc">Expertos certificados con más de 15 años de experiencia y respaldo global del fabricante líder en transmisiones automáticas.</p>
        </motion.div>

        <div className="about-content">
          <motion.div className="about-text"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p>
              Somos un centro de servicio autorizado por{' '}
              <strong>Allison Transmission</strong>, el fabricante líder mundial
              de transmisiones automáticas para vehículos comerciales, militares
              y de defensa desde 1915.
            </p>
            <br />
            <p>
              Accedemos directamente a <strong>Allison Genuine Parts™</strong>,
              contamos con la herramienta de diagnóstico oficial{' '}
              <strong>Allison DOC®</strong> y recibimos capacitación técnica
              continua directamente de fábrica.
            </p>
          </motion.div>

          <div className="about-cards">
            {highlights.map((h, i) => (
              <motion.div key={h.label} className="about-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                <div className="about-card-label">{h.label}</div>
                <p className="about-card-text">{h.value}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div className="about-meta"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {meta.map(m => (
            <div key={m.label} className="about-meta-item">
              <span className="about-meta-label">{m.label}</span>
              <span className="about-meta-value">{m.value}</span>
            </div>
          ))}
        </motion.div>

        <motion.div className="values-row"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {values.map(v => (
            <span key={v} className="value-tag">{v}</span>
          ))}
        </motion.div>

        <motion.div className="allison-data"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="allison-data-header">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 6v6l4 2"/>
            </svg>
            <span>Allison Transmission en cifras</span>
          </div>
          <div className="allison-data-grid">
            {allisonData.map(d => (
              <div key={d.label} className="allison-data-item">
                <span className="allison-data-num">{d.num}</span>
                <span className="allison-data-label">{d.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
