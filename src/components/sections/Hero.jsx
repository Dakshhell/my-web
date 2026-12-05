import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, BadgeCheck, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { site, whatsappLink } from '../../config/site';
import { serviceWhatsappLink } from '../../config/site';
import LogoStage from '../three/LogoStage';
import CTA from '../ui/CTA';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import StarRating from '../ui/StarRating';

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] },
  },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-navy-950 text-white"
      aria-labelledby="hero-heading"
    >
      <div className="hero-background absolute inset-0" aria-hidden="true">
        <div className="hero-glow hero-glow--gold" />
        <div className="hero-glow hero-glow--blue" />
        <div className="hero-grid" />
        <div className="hero-noise" />
        <div className="hero-vignette" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[1400px] flex-col justify-center px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-10 lg:pb-20 lg:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8 xl:gap-16">
          <motion.div
            variants={reduceMotion ? undefined : container}
            initial={reduceMotion ? false : 'hidden'}
            animate={reduceMotion ? undefined : 'show'}
            className="relative z-10 max-w-[680px]"
          >
            <motion.div variants={reduceMotion ? undefined : item}>
              <span className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-white/12 bg-white/[0.055] px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-200/85 backdrop-blur sm:gap-x-2.5 sm:px-4 sm:text-[10px] sm:tracking-[0.2em]">
                <span className="relative flex h-1.5 w-1.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-300 opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold-300" />
                </span>
                <span className="whitespace-nowrap">Mukerian, Punjab</span>
                <span className="h-3 w-px bg-white/20" aria-hidden="true" />
                <span className="whitespace-nowrap">Chartered Accountants</span>
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={reduceMotion ? undefined : item}
              className="mt-7 font-serif text-[43px] leading-[0.99] tracking-[-0.035em] text-white sm:text-[60px] lg:text-[68px] xl:text-[80px]"
            >
              Professional Financial
              <span className="block">
                Solutions.{' '}
                <span className="text-gold-300">Built on Trust.</span>
              </span>
            </motion.h1>

            <motion.p
              variants={reduceMotion ? undefined : item}
              className="mt-6 max-w-[590px] text-[15px] leading-7 text-slate-300/90 sm:text-[17px] sm:leading-8"
            >
              Your trusted partner for taxation, auditing, accounting, compliance
              and financial advisory services.
            </motion.p>

            <motion.div
              variants={reduceMotion ? undefined : item}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <CTA
                href="#services"
                variant="gold"
                size="lg"
                icon={ArrowDown}
                showArrow={false}
                className="w-full sm:w-auto"
              >
                Explore Our Services
              </CTA>
              <CTA
                href={whatsappLink()}
                variant="whatsapp"
                size="lg"
                icon={WhatsAppIcon}
                external
                showArrow={false}
                className="w-full sm:w-auto"
              >
                Contact on WhatsApp
              </CTA>
            </motion.div>

            <motion.div
              variants={reduceMotion ? undefined : item}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <div className="flex items-center gap-2.5">
                <StarRating value={5} size="h-3.5 w-3.5" />
                <span className="text-sm font-semibold text-white">5.0</span>
                <span className="text-[12px] text-slate-400">
                  {site.rating.count} public ratings
                </span>
              </div>
              <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
              <span className="inline-flex items-center gap-2 text-[12px] text-slate-300/85">
                <MapPin className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                {site.address.line1}, {site.address.city}
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 0.61, 0.36, 1] }}
            className="relative mx-auto flex w-full max-w-[610px] items-center justify-center lg:max-w-none"
          >
            <div className="hero-logo-halo" aria-hidden="true" />

            <div className="relative z-10 w-full">
              <LogoStage />
            </div>

            <motion.div
              className="hero-chip left-[-2%] top-[9%] hidden items-center gap-2.5 md:flex"
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, -7, 0], transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }
              }
            >
              <span className="hero-chip-icon">
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  Advisory
                </span>
                <span className="block text-[12px] font-semibold text-white">Tax &amp; Compliance</span>
              </span>
            </motion.div>

            <motion.div
              className="hero-chip right-[-3%] top-[25%] hidden items-center gap-2.5 md:flex"
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, 8, 0], transition: { duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.7 } }
              }
            >
              <span className="hero-chip-icon">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  Assurance
                </span>
                <span className="block text-[12px] font-semibold text-white">Audit &amp; Review</span>
              </span>
            </motion.div>

            <motion.a
              href={serviceWhatsappLink('GST')}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-chip bottom-[9%] left-[1%] hidden items-center gap-2.5 md:flex"
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, -6, 0], transition: { duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 } }
              }
            >
              <span className="hero-chip-icon">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  Ongoing support
                </span>
                <span className="block text-[12px] font-semibold text-white">GST compliance</span>
              </span>
            </motion.a>

            <div className="hero-side-note hidden xl:flex" aria-hidden="true">
              <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-white/35">
                CA India
              </span>
              <span className="h-14 w-px bg-gradient-to-b from-white/25 to-transparent" />
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#about"
          aria-label="Scroll to about the firm"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.28em] text-white/40 transition-colors hover:text-gold-300 lg:flex"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          Scroll to explore
          <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
            <motion.span
              className="h-1.5 w-1 rounded-full bg-gold-300"
              animate={reduceMotion ? undefined : { y: [0, 12, 0], opacity: [1, 0.35, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </motion.a>
      </div>
    </section>
  );
}
