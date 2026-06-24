# Cado Transmitimos — Centro Autorizado Allison Transmission

Landing page profesional para **Cado Transmitimos**, centro de servicio autorizado por Allison Transmission. Diagnóstico computarizado con Allison DOC®, reparación especializada y mantenimiento preventivo para transmisiones automáticas.

🌐 **Producción:** [cado-trasmition-web.vercel.app](https://cado-trasmition-web.vercel.app/)

---

## Stack tecnológico

| Tecnología | Versión | Uso |
|------------|---------|-----|
| React | 19 | UI y componentes |
| Vite | 8 | Bundler y dev server |
| Framer Motion | 12 | Animaciones |
| Inter | — | Tipografía |

---

## Estructura del proyecto

```
cado-transmitimos-profesional/
├── index.html                     # Entry point HTML (meta tags SEO, OG, PWA, GA4)
├── package.json                   # Dependencias y scripts
├── vite.config.js                 # Configuración de Vite
├── .gitignore                     # Archivos ignorados por Git
├── README.md                      # Este archivo
├── public/
│   ├── favicon.svg                # Favicon SVG
│   ├── manifest.json              # Manifest PWA
│   └── sw.js                      # Service Worker (caché offline)
├── src/
│   ├── main.jsx                   # Mount point + registro de Service Worker
│   ├── App.jsx                    # Componente raíz (lazy loading + scroll suave)
│   ├── components/
│   │   ├── Nav.jsx                # Barra de navegación fija con menú mobile
│   │   ├── Hero.jsx               # Sección principal con animaciones y stats
│   │   ├── Nosotros.jsx           # Misión, visión, valores, datos Allison
│   │   ├── Servicios.jsx          # Grid de 6 servicios con iconos SVG
│   │   ├── Procesos.jsx           # Timeline de 6 pasos del proceso
│   │   ├── Contacto.jsx           # Formulario + info + Google Maps
│   │   ├── ScrollToTop.jsx        # Botón flotante "volver arriba"
│   │   └── Footer.jsx             # Pie de página con links
│   └── styles/
│       ├── tokens.css             # Variables CSS (colores, fuentes, espaciado)
│       └── index.css              # Estilos globales y responsive
```

---

## Funcionalidades implementadas

### Landing page
- Single Page Application con navegación por anclas (`#inicio`, `#nosotros`, `#servicios`, `#procesos`, `#contacto`)
- Scroll suave entre secciones
- Diseño responsive (4 breakpoints: 1068px, 900px, 600px, 400px)

### Animaciones
- Entrada de elementos con `framer-motion` al hacer scroll (`whileInView`)
- Hero con parallax y fade por scroll (`useScroll` + `useTransform`)
- Botón "Volver arriba" aparece al hacer scroll hacia abajo
- `prefers-reduced-motion` respetado

### Performance
- **Lazy loading** con `React.lazy()` + `Suspense` para secciones below-fold (Nosotros, Servicios, Procesos, Contacto → chunks separados)
- Fuente Inter cargada con `preload` (evita render blocking)
- `will-change` en elementos animados
- Google Maps con `loading="lazy"`

### SEO y metadatos
- Meta description y keywords
- Open Graph (`og:title`, `og:description`, `og:url`, `og:locale`)
- Twitter Cards
- Etiquetas semánticas (`<section>`, `<nav>`, `<main>`, `<footer>`)

### Accesibilidad (ARIA)
- `role="navigation"`, `role="menubar"`, `role="menuitem"` en Nav
- `aria-label`, `aria-expanded`, `aria-controls` en menú mobile
- `aria-label` en secciones, enlaces del footer y botón scroll-to-top
- `aria-hidden="true"` en elementos decorativos

### PWA (Progressive Web App)
- `manifest.json` con nombre, íconos y theme-color
- Service Worker con caché de assets estáticos (offline support)

### Analytics
- Google Analytics 4 snippet (placeholder `G-XXXXXXXXXX` — reemplazar con ID real)

### Mapas
- Google Maps embed en sección de contacto (carga lazy)

---

## Cómo ejecutar localmente

```bash
# 1. Clonar el repositorio
git clone https://github.com/Gonther23/CadoTrasmition-Web.git
cd CadoTrasmition-Web

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
# → Abrir http://localhost:5173

# 4. Build para producción
npm run build

# 5. Vista previa del build
npm run preview
```

---

## Próximos pasos / Pendientes

- [ ] Conectar formulario de contacto (EmailJS, Formspree o API propia)
- [ ] Reemplazar placeholder de Google Analytics (`G-XXXXXXXXXX`)
- [ ] Agregar imágenes reales (logo, taller, equipo)
- [x] Desplegar en Vercel → [cado-trasmition-web.vercel.app](https://cado-trasmition-web.vercel.app/)
- [ ] Configurar dominio personalizado

---

## Licencia

&copy; 2026 Cado Transmitimos. Todos los derechos reservados.
