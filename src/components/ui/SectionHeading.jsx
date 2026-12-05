import Reveal from './Reveal';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  onDark = false,
  className = '',
  titleClassName = '',
}) {
  const centered = align === 'center';

  return (
    <div
      className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}
    >
      <Reveal>
        <div
          className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}
        >
          <span className="h-px w-8 bg-gold-500/80" aria-hidden="true" />
          <span
            className={`font-sans text-[10px] font-bold uppercase tracking-[0.28em] ${
              onDark ? 'text-gold-200/90' : 'text-navy-700/70'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`mt-5 font-serif text-[34px] leading-[1.08] tracking-[-0.02em] sm:text-[44px] lg:text-[52px] ${
            onDark ? 'text-white' : 'text-navy-900'
          } ${titleClassName}`}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p
            className={`mt-5 text-[15px] leading-7 sm:text-base ${
              onDark ? 'text-slate-300/85' : 'text-slate-600'
            }`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
