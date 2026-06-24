export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-brand-name">
            <div className="nav-logo-icon" aria-hidden="true">CT</div>
            <span>Cado Transmitimos</span>
          </div>
          <p className="footer-desc">Centro de servicio autorizado Allison Transmission. Diagnóstico, mantenimiento, overhaul y venta de componentes originales.</p>
        </div>
        <div className="footer-links">
          <div>
            <h4 className="footer-col-title">Navegación</h4>
            <a href="#inicio" aria-label="Ir a Inicio">Inicio</a>
            <a href="#nosotros" aria-label="Ir a Nosotros">Nosotros</a>
            <a href="#servicios" aria-label="Ir a Servicios">Servicios</a>
            <a href="#procesos" aria-label="Ir a Procesos">Procesos</a>
            <a href="#contacto" aria-label="Ir a Contacto">Contacto</a>
          </div>
          <div>
            <h4 className="footer-col-title">Servicios</h4>
            <a href="#servicios" aria-label="Ver servicio de Diagnóstico">Diagnóstico</a>
            <a href="#servicios" aria-label="Ver servicio de Mantenimiento">Mantenimiento</a>
            <a href="#servicios" aria-label="Ver servicio de Overhaul">Overhaul</a>
            <a href="#servicios" aria-label="Ver servicio de Componentes">Componentes</a>
            <a href="#servicios" aria-label="Ver servicio de Conversiones">Conversiones</a>
          </div>
          <div>
            <h4 className="footer-col-title">Contacto</h4>
            <span>+52 55 1234 5678</span>
            <span>contacto@cadotransmitimos.com</span>
            <span>Av. Industrial 456, CDMX</span>
            <span>Lun–Vie 8:00–18:00</span>
          </div>
        </div>
      </div>
      <div className="footer-bar">
        <span>&copy; 2026 Cado Transmitimos</span>
        <span>Aliado <strong>Allison Transmission</strong></span>
      </div>
    </footer>
  )
}
