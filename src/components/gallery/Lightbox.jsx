import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useLockBodyScroll } from '../../hooks/useUI';

export default function Lightbox({ items, index, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const open = index !== null && index >= 0;
  const item = open ? items[index] : null;

  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return undefined;

    const previousFocus = document.activeElement;
    const main = document.getElementById('main-content');
    const footer = document.querySelector('footer');
    const header = document.querySelector('header');
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');
    header?.setAttribute('inert', '');

    const focusFrame = window.requestAnimationFrame(() => closeRef.current?.focus());

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate((index + 1) % items.length);
      if (event.key === 'ArrowLeft') onNavigate((index - 1 + items.length) % items.length);

      if (event.key !== 'Tab') return;
      const dialog = document.querySelector('[role="dialog"]');
      const focusables = dialog
        ? [...dialog.querySelectorAll('button:not([disabled]), a[href]')]
        : [];
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', onKeyDown);
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      header?.removeAttribute('inert');
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [open, index, items.length, onClose, onNavigate]);

  if (!open) return null;

  return createPortal(
    <AnimatePresence>
      <motion.div
        key="lightbox"
        className="fixed inset-0 z-[100] flex flex-col bg-[#04111c]/96 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label={`Photo ${index + 1} of ${items.length}: ${item.caption}`}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold-300/80">
              Office gallery
            </span>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <span className="text-[11px] tabular-nums text-white/55">
              {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-gold/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label="Close photo preview"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-2 sm:px-20">
          <button
            type="button"
            onClick={() => onNavigate((index - 1 + items.length) % items.length)}
            className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-navy-950/70 text-white transition-colors hover:border-gold/60 hover:bg-navy-900 sm:left-6 sm:h-12 sm:w-12"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <AnimatePresence mode="wait">
            <motion.img
              key={item.id}
              src={item.src}
              alt={item.alt}
              className="max-h-[72vh] w-auto max-w-full select-none rounded-lg object-contain shadow-2xl sm:max-h-[76vh]"
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
              draggable={false}
            />
          </AnimatePresence>

          <button
            type="button"
            onClick={() => onNavigate((index + 1) % items.length)}
            className="absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-navy-950/70 text-white transition-colors hover:border-gold/60 hover:bg-navy-900 sm:right-6 sm:h-12 sm:w-12"
            aria-label="Next photo"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 pb-6 pt-2 text-center sm:px-8">
          <p className="mx-auto max-w-2xl font-serif text-[20px] leading-snug text-white sm:text-[24px]">
            {item.caption}
          </p>
          <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/35">
            {item.label} · Sushant Sharma &amp; Co.
          </p>
        </div>
      </motion.div>
    </AnimatePresence>,
    document.body,
  );
}
