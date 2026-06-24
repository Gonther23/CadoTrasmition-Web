import { motion } from 'framer-motion'

export default function Contacto() {
  return (
    <section className="section section-contacto" id="contacto">
      <div className="section-content">
        <motion.div className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">
            <span className="section-tag-line" />
            <span>Contacto</span>
          </div>
          <h2 className="section-title">Hablemos de <span>tu flota</span></h2>
          <p className="section-desc">Respuesta en menos de 24 horas. Cotiza tu servicio sin compromiso.</p>
        </motion.div>

        <div className="contact-layout">
          <motion.form className="contact-form"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="form-row">
              <input type="text" name="name" placeholder="Nombre completo" className="form-input" required />
              <input type="email" name="email" placeholder="Correo electrónico" className="form-input" required />
            </div>
            <input type="text" name="company" placeholder="Empresa / Flota" className="form-input" />
            <select name="serviceType" className="form-input" defaultValue="">
              <option value="" disabled hidden>Tipo de servicio</option>
              <option value="diagnostico">Diagnóstico</option>
              <option value="mantenimiento">Mantenimiento</option>
              <option value="reparacion">Overhaul / Reparación</option>
              <option value="componentes">Componentes</option>
              <option value="conversion">Conversión</option>
              <option value="capacitacion">Capacitación</option>
            </select>
            <textarea name="message" className="form-input form-textarea" rows="4" placeholder="Describe tu necesidad — modelo, serie, año, síntomas..." required />
            <button type="submit" className="btn btn-accent btn-full">
              Enviar mensaje →
            </button>
          </motion.form>

          <motion.div className="contact-aside"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="contact-aside-title">Información de contacto</div>
            <div className="contact-block">
              <div className="contact-block-label">Teléfono</div>
              <div className="contact-block-value">+52 55 1234 5678</div>
            </div>
            <div className="contact-block">
              <div className="contact-block-label">Correo</div>
              <div className="contact-block-value">contacto@cadotransmitimos.com</div>
            </div>
            <div className="contact-block">
              <div className="contact-block-label">Dirección</div>
              <div className="contact-block-value">Av. Industrial 456, Col. Talleres, CDMX</div>
            </div>
            <div className="contact-block">
              <div className="contact-block-label">Horario</div>
              <div className="contact-block-value">Lun–Vie 8:00–18:00 · Sáb 8:00–13:00</div>
            </div>
            <div className="contact-cta">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="6"/>
                <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
              </svg>
              <span>Distribuidor Autorizado Allison Transmission</span>
            </div>
          </motion.div>
        </div>

        <motion.div className="contact-map"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.5!2d-99.1332!3d19.4326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI1JzU3LjQiTiA5OcKwMDgnMDAuMSJX!5e0!3m2!1ses!2smx!4v1"
            width="100%"
            height="280"
            style={{ border: 0, borderRadius: 10 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de Cado Transmitimos"
          />
        </motion.div>
      </div>
    </section>
  )
}
