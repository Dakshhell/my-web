import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const variants = {
  gold: 'bg-gold text-navy-950 shadow-[0_12px_30px_-12px_rgba(198,164,92,0.65)] hover:bg-gold-300',
  navy: 'bg-navy-800 text-white shadow-[0_12px_30px_-14px_rgba(18,59,93,0.6)] hover:bg-navy-700',
  outline:
    'border border-white/20 bg-white/[0.03] text-white hover:border-gold/70 hover:bg-white/[0.07]',
  light:
    'border border-navy-900/10 bg-white text-navy-900 shadow-sm hover:border-gold/60 hover:bg-mist',
  whatsapp:
    'bg-[#25D366] text-[#06361f] shadow-[0_12px_30px_-12px_rgba(37,211,102,0.7)] hover:bg-[#31dc72]',
  ghost: 'text-navy-800 hover:bg-navy-900/[0.05]',
};

const sizes = {
  sm: 'min-h-10 px-4 py-2 text-[12px] tracking-[0.12em]',
  md: 'min-h-12 px-5 py-3 text-[12px] tracking-[0.14em]',
  lg: 'min-h-14 px-6 py-3.5 text-[13px] tracking-[0.14em]',
};

export default function CTA({
  children,
  href,
  variant = 'gold',
  size = 'md',
  icon: Icon = ArrowUpRight,
  external = false,
  showArrow = true,
  className = '',
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const externalProps = external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <motion.a
      href={href}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 ${variants[variant]} ${sizes[size]} ${className}`}
      {...externalProps}
      {...props}
    >
      {Icon ? <Icon aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={2} /> : null}
      <span className="whitespace-nowrap leading-none">{children}</span>
      {showArrow ? (
        <ArrowUpRight
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      ) : null}
    </motion.a>
  );
}
