import { useEffect, useState } from 'react'
import { Menu, X as XIcon } from 'lucide-react'
import Logo from './Logo'
import { NAV_LINKS } from '../data/nav'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock the page behind the mobile menu and allow Escape to close it.
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Never leave the overlay open when the viewport grows to desktop.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-black/80 backdrop-blur-xl border-b border-white/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="container flex items-center justify-between h-20">
          <a href="#home" aria-label="BEASTX home" className="inline-flex py-2 -my-2">
            <Logo />
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="transition-colors hover:text-gold"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href="https://wa.me/919501341973"
              className="hidden sm:flex items-center gap-2 px-5 min-h-11 bg-white text-black text-xs font-semibold rounded-full transition-colors hover:bg-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <button
              onClick={() => setOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-full text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[50] bg-black/95 backdrop-blur-xl overflow-y-auto md:hidden"
        >
          <div className="relative min-h-[100dvh] flex flex-col items-center justify-center gap-6 px-6 py-24">
            <div className="absolute top-4 left-4">
              <Logo />
            </div>
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 inline-flex items-center justify-center w-11 h-11 rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Close menu"
            >
              <XIcon size={22} />
            </button>
            <div className="flex flex-col gap-4 text-center">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="py-1.5 text-2xl font-display font-bold text-white hover:text-gold transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/919501341973"
                className="mt-6 btn-gold"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                Start Your Project
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
