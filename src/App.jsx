import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import WhyChoose from './components/WhyChoose'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Ecommerce from './components/Ecommerce'
import Domain from './components/Domain'
import Process from './components/Process'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [ready, setReady] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0

    if (!reduced) {
      const lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        touchMultiplier: 1.6,
      })
      lenisRef.current = lenis
      window.__lenis = lenis

      const loop = (time) => {
        lenis.raf(time)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }

    const onAnchorClick = (event) => {
      const link = event.target.closest('a[href^="#"]')
      if (!link) return
      const hash = link.getAttribute('href')
      if (!hash || hash.length < 2) return
      const target = document.querySelector(hash)
      if (!target) return

      event.preventDefault()
      window.history.replaceState(null, '', hash)
      window.setTimeout(() => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: -76, duration: 1.2 })
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 40)
    }
    document.addEventListener('click', onAnchorClick)

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    document.querySelectorAll('.reveal-up, .line-inner, .fade-up').forEach((el) => io.observe(el))

    return () => {
      document.removeEventListener('click', onAnchorClick)
      io.disconnect()
      cancelAnimationFrame(raf)
      if (lenisRef.current) {
        lenisRef.current.destroy()
        lenisRef.current = null
        delete window.__lenis
      }
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Preloader onDone={setReady} />
      <Cursor />
      <Nav />
      <main id="main">
        <Hero ready={ready} />
        <Marquee />
        <WhyChoose />
        <Services />
        <Pricing />
        <Ecommerce />
        <Domain />
        <Process />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
