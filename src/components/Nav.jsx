import { useEffect, useState } from 'react'
import Logo from './Logo'
import { NAV_LINKS } from '../data/nav'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(Boolean)
    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <>
      <nav className={`bx-nav ${scrolled ? 'is-solid' : ''}`} aria-label="Primary">
        <div className="bx-nav__inner">
          <a href="#home" aria-label="BeastX Digitals home">
            <Logo />
          </a>

          <div className="bx-nav__links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="bx-nav__link"
                aria-current={active === link.href ? 'true' : undefined}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="bx-nav__actions">
            <a
              className="bx-nav__cta"
              href="https://wa.me/919501341973"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start a project
            </a>
            <button
              type="button"
              className={`bx-burger ${open ? 'is-open' : ''}`}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-menu__top">
            <Logo />
            <button type="button" className="bx-burger is-open" onClick={() => setOpen(false)} aria-label="Close menu">
              <span />
              <span />
              <span />
            </button>
          </div>

          <div className="mobile-menu__links">
            {NAV_LINKS.map((link, index) => (
              <a key={link.name} href={link.href} className="mobile-menu__link" onClick={() => setOpen(false)}>
                {link.name}
                <span>{String(index + 1).padStart(2, '0')}</span>
              </a>
            ))}
          </div>

          <div className="mobile-menu__footer">
            <a href="https://wa.me/919501341973" className="hero__btn hero__btn--accent" target="_blank" rel="noopener noreferrer">
              Start a project
            </a>
            <a href="mailto:sharedaksh20@gmail.com" className="hero__btn">
              sharedaksh20@gmail.com
            </a>
          </div>
        </div>
      )}
    </>
  )
}
