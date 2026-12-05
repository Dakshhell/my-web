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
          className="fixed inset-0 z-[50] bg-black/95 backdrop-blur-xl overflow-y-auto overscroll-contain md:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            className="sticky top-0 z-20 flex items-center justify-between px-4 pb-2 bg-black/80 backdrop-blur-xl border-b border-white/5"
            style={{
              paddingTop: 'max(0.75rem, env(safe-area-inset-top))',
              paddingLeft: 'max(1rem, env(safe-area-inset-left))',
              paddingRight: 'max(1rem, env(safe-area-inset-right))',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full text-gray-300 hover:text-white hover:bg-white/10 active:bg-white/15 transition-colors"
              aria-label="Close menu"
            >
              <XIcon size={22} />
            </button>
          </div>

          <div
            className="flex min-h-[calc(100dvh-4.5rem)] w-full flex-col items-center justify-center gap-4 px-6 py-10 text-center"
            style={{ paddingBottom: 'max(2.5rem, calc(env(safe-area-inset-bottom) + 1.5rem))' }}
            onClick={(e) => e.stopPropagation()}
          >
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
              className="mt-4 btn-gold"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              Start Your Project
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              <XIcon size={16} /> Close menu
            </button>
          </div>
        </div>
      )}
    </>
  )
}
