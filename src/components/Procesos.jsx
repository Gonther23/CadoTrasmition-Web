import { motion } from 'framer-motion'

const steps = [
  { num: 1, title: 'Recepción', text: 'Ingreso del vehículo y documentación completa del historial de servicio y operación.' },
  { num: 2, title: 'Diagnóstico', text: 'Conexión con Allison DOC® para leer códigos de falla y monitorear parámetros en tiempo real.' },
  { num: 3, title: 'Cotización', text: 'Reporte detallado con diagnóstico, repuestos requeridos, tiempo estimado y costo.' },
  { num: 4, title: 'Intervención', text: 'Trabajo realizado por técnicos certificados Allison con herramientas especializadas.' },
  { num: 5, title: 'Validación', text: 'Pruebas en banco dinámico y ruta de validación de 30 km con ajuste de parámetros.' },
  { num: 6, title: 'Entrega', text: 'Vehículo entregado con reporte completo, garantía respaldada por Allison.' },
]

export default function Procesos() {
  return (
    <section className="section section-procesos" id="procesos" aria-label="Nuestro proceso de trabajo">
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
            <span>Metodología</span>
          </div>
          <h2 className="section-title">Proceso de <span>Trabajo</span></h2>
          <p className="section-desc">Seis pasos con un solo estándar de calidad: el de Allison Transmission.</p>
        </motion.div>

        <div className="process-grid">
          {steps.map((s, i) => (
            <motion.div key={s.num} className="process-step"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="process-step-num">{s.num}</div>
              <h3 className="process-step-title">{s.title}</h3>
              <p className="process-step-text">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
