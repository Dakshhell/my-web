import { useState, useEffect } from 'react'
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
          <a href="#home" aria-label="BEASTX home">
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
          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/919501341973"
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-white text-black text-xs font-semibold rounded-full transition-colors hover:bg-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <button
              onClick={() => setOpen(true)}
              className="md:hidden text-gray-300 hover:text-white"
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-[50] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6">
          <div className="absolute top-6 right-6">
            <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-white" aria-label="Close menu">
              <XIcon size={22} />
            </button>
          </div>
          <div className="flex flex-col gap-5 text-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-2xl font-display font-bold text-white hover:text-gold transition-colors"
                onClick={() => setOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/919501341973"
              className="mt-8 btn-gold"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              Start Your Project
            </a>
          </div>
        </div>
      )}
    </>
  )
}
