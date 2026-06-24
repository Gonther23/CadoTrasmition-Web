import { motion } from 'framer-motion'

const SearchIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
  </svg>
)
const WrenchIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
)
const RefreshIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
  </svg>
)
const CogIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
)
const TruckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
)
const BookIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
  </svg>
)

const services = [
  {
    icon: <SearchIcon />,
    title: 'Diagnóstico',
    desc: 'Escaneo computarizado con Allison DOC® y controles electrónicos 6.ª generación.',
    items: ['Lectura de códigos de falla', 'Parámetros en tiempo real', 'Pruebas de presión hidráulica', 'Reporte en 60 minutos'],
  },
  {
    icon: <WrenchIcon />,
    title: 'Mantenimiento',
    desc: 'Preventivo según intervalos oficiales Allison. Prolonga la vida útil de la transmisión.',
    items: ['Cambio de aceite y filtros', 'Análisis TES 295', 'Calibración FuelSense® 2.0', 'Ajuste de bandas y embragues'],
  },
  {
    icon: <RefreshIcon />,
    title: 'Overhaul',
    desc: 'Reconstrucción completa con piezas originales y garantía de fábrica.',
    items: ['Series 1000 a 4000', 'Allison Genuine Parts™', 'Allison Genuine Reman™', 'Garantía de 2 años'],
  },
  {
    icon: <CogIcon />,
    title: 'Componentes',
    desc: 'Venta de repuestos originales certificados con respaldo de Allison.',
    items: ['Convertidores de par', 'Módulos TCM', 'Kits de reconstrucción', 'Bombas, sellos y empaques'],
  },
  {
    icon: <TruckIcon />,
    title: 'Conversiones',
    desc: 'Retrofit de transmisión manual a automática Allison. Mayor eficiencia operativa.',
    items: ['Sistema de enfriamiento', 'Control electrónico', 'Validación FuelSense®', 'Capacitación al operador'],
  },
  {
    icon: <BookIcon />,
    title: 'Capacitación',
    desc: 'Cursos para técnicos y operadores avalados por metodología Allison.',
    items: ['Operación segura', 'Diagnóstico DOC®', 'Mantenimiento preventivo', 'Reparación avanzada'],
  },
]

export default function Servicios() {
  return (
    <section className="section section-servicios" id="servicios">
      <div className="section-content">
        <motion.div className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">
            <span className="section-tag-line" />
            <span>Qué ofrecemos</span>
          </div>
          <h2 className="section-title">Servicios <span>Allison</span></h2>
          <p className="section-desc">Soluciones completas para series 1000, 2000, 3000, 4000 y 9-Speed, con el respaldo oficial de Allison Transmission.</p>
        </motion.div>

        <div className="services-grid">
          {services.map((s, i) => (
            <motion.div key={s.title} className="service-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <div className="service-card-icon">{s.icon}</div>
              <h3 className="service-card-title">{s.title}</h3>
              <p className="service-card-desc">{s.desc}</p>
              <ul className="service-card-list">
                {s.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
