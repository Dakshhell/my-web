import { motion, useReducedMotion } from 'framer-motion';
import { whatsappLink } from '../../config/site';
import WhatsAppIcon from '../ui/WhatsAppIcon';

export default function WhatsAppFloat() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sushant Sharma & Co. on WhatsApp"
      className="group fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[#06361f] shadow-[0_18px_40px_-12px_rgba(37,211,102,0.6)] transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:right-6 sm:h-16 sm:w-16"
      style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.7, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 320, damping: 22 }}
    >
      {!reduceMotion ? (
        <span
          className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-25 [animation-duration:2.8s]"
          aria-hidden="true"
        />
      ) : null}
      <WhatsAppIcon className="h-6 w-6" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-navy-950 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-white opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100 lg:block">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
}
