import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { navItems, site, whatsappLink } from '../../config/site';
import { useActiveSection, useLockBodyScroll } from '../../hooks/useUI';
import Logo from '../ui/Logo';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import CTA from '../ui/CTA';

const sectionIds = navItems.map((item) => item.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useLockBodyScroll(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const main = document.getElementById('main-content');
    const footer = document.querySelector('footer');
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');

    const menu = document.getElementById('mobile-menu');
    const focusables = menu
      ? [...menu.querySelectorAll('a[href], button:not([disabled])')]
      : [];
    const frame = window.requestAnimationFrame(() => focusables[0]?.focus());

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab' || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && (activeElement === first || !menu?.contains(activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown);
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
    };
  }, [open]);

  const solid = scrolled || open;
  const linkBase =
    'relative inline-flex items-center px-1 py-2 text-[12px] font-semibold uppercase tracking-[0.13em] transition-colors duration-300';
  const linkColor = solid
    ? 'text-navy-800/75 hover:text-navy-900'
    : 'text-white/70 hover:text-white';

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? 'border-b border-navy-900/[0.07] bg-white/[0.94] shadow-[0_10px_40px_-20px_rgba(9,34,54,0.3)] backdrop-blur-xl'
          : 'bg-gradient-to-b from-navy-950/55 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8 lg:h-[84px] lg:px-10">
        <a
          href="#home"
          className="group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          aria-label="Sushant Sharma & Co. — back to top"
        >
          <Logo onDark={!solid} compact />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`${linkBase} ${isActive ? 'text-gold-500' : linkColor}`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute inset-x-0 -bottom-[3px] h-[2px] rounded-full bg-gold-500"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 400, damping: 35 }
                    }
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={`tel:${site.phoneHref}`}
            className={`hidden h-10 w-10 items-center justify-center rounded-full border transition-colors xl:flex ${
              solid
                ? 'border-navy-900/10 text-navy-800 hover:border-gold hover:text-navy-950'
                : 'border-white/15 text-white/80 hover:border-gold/60 hover:text-white'
            }`}
            aria-label={`Call ${site.name} on ${site.phone}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-[#06361f] shadow-[0_10px_24px_-12px_rgba(37,211,102,0.75)] transition-colors hover:bg-[#31dc72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:hidden"
            aria-label={`Chat with ${site.name} on WhatsApp`}
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <CTA
            href={whatsappLink()}
            variant="whatsapp"
            size="sm"
            icon={WhatsAppIcon}
            external
            showArrow={false}
            className="hidden sm:inline-flex"
          >
            WhatsApp
          </CTA>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
              solid
                ? 'border-navy-900/10 bg-navy-900/[0.04] text-navy-900'
                : 'border-white/15 bg-white/[0.06] text-white'
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <motion.div
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gold-500/80"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />

    </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 top-[76px] z-[45] overflow-y-auto bg-[#f7f9fb] px-5 pb-10 pt-6 lg:hidden"
            initial={reduceMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <nav aria-label="Mobile primary" className="flex flex-col">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between border-b border-navy-900/[0.08] py-5"
                  initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + index * 0.045 }}
                >
                  <span
                    className={`font-serif text-[30px] leading-none ${
                      active === item.id ? 'text-gold-600' : 'text-navy-900'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-navy-700/35">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="mt-7 grid gap-3">
              <CTA
                href={whatsappLink()}
                variant="whatsapp"
                size="lg"
                icon={WhatsAppIcon}
                external
                showArrow={false}
                className="w-full"
              >
                Chat on WhatsApp
              </CTA>
              <CTA
                href={`tel:${site.phoneHref}`}
                variant="light"
                size="lg"
                icon={Phone}
                showArrow={false}
                className="w-full"
              >
                {site.phone}
              </CTA>
            </div>

            <div className="mt-8 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy-900/[0.06]">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-navy-700/55">
                Visit the office
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{site.address.full}</p>
              <p className="mt-3 text-[12px] font-semibold text-navy-800">{site.hoursShort}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
