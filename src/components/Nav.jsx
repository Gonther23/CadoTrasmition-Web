import { motion, useScroll, useTransform } from 'framer-motion'
import { useState } from 'react'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#procesos', label: 'Procesos' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const bg = useTransform(scrollY, [0, 80],
    ['oklch(0.3 0.04 260 / 0)', 'oklch(0.3 0.04 260 / 0.85)']
  )

  return (
    <motion.nav className="nav" style={{ background: bg }} role="navigation" aria-label="Navegación principal">
      <a href="#inicio" className="nav-logo" aria-label="Ir al inicio">
        <div className="nav-logo-icon" aria-hidden="true">CT</div>
        <span>Cado Transmitimos</span>
      </a>
      <div id="nav-menu" className={`nav-links ${open ? 'open' : ''}`} role="menubar" aria-label="Enlaces de navegación">
        {links.map(l => (
          <a key={l.href} href={l.href} className="nav-link" role="menuitem" onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </div>
      <button
        className={`nav-toggle ${open ? 'open' : ''}`}
        onClick={() => setOpen(v => !v)}
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={open}
        aria-controls="nav-menu"
      >
        <span /><span /><span />
      </button>
    </motion.nav>
  )
}
