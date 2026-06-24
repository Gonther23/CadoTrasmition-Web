import { lazy, Suspense, useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import ScrollToTop from './components/ScrollToTop'
import Footer from './components/Footer'

const Nosotros = lazy(() => import('./components/Nosotros'))
const Servicios = lazy(() => import('./components/Servicios'))
const Procesos = lazy(() => import('./components/Procesos'))
const Contacto = lazy(() => import('./components/Contacto'))

const fallback = (
  <div className="section-fallback" role="status" aria-label="Cargando sección">
    <div className="skeleton-box" style={{ height: 300, borderRadius: 10 }} />
  </div>
)

export default function App() {
  useEffect(() => {
    const handleSmoothScroll = (e) => {
      const target = e.target.closest('a[href^="#"]')
      if (!target) return
      e.preventDefault()
      const id = target.getAttribute('href').slice(1)
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
    document.addEventListener('click', handleSmoothScroll)
    return () => document.removeEventListener('click', handleSmoothScroll)
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Suspense fallback={fallback}><Nosotros /></Suspense>
        <Suspense fallback={fallback}><Servicios /></Suspense>
        <Suspense fallback={fallback}><Procesos /></Suspense>
        <Suspense fallback={fallback}><Contacto /></Suspense>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}
