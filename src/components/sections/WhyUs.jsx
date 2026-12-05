import { ArrowUpRight } from 'lucide-react';
import { values, processSteps } from '../../data/content';
import { site, whatsappLink } from '../../config/site';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import AnimatedNumber from '../ui/AnimatedNumber';
import StarRating from '../ui/StarRating';
import CTA from '../ui/CTA';
import WhatsAppIcon from '../ui/WhatsAppIcon';

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative isolate overflow-hidden bg-navy-950 py-20 text-white sm:py-24 lg:py-32"
    >
      <div className="whyus-pattern absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-gold-500/[0.07] blur-[120px]" aria-hidden="true" />
      <div className="absolute -left-52 bottom-0 h-[460px] w-[460px] rounded-full bg-blue-700/10 blur-[110px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.58fr]">
          <SectionHeading
            eyebrow="Why choose us"
            title={
              <>
                Your Financial Confidence
                <br className="hidden sm:block" /> Is Our Priority.
              </>
            }
            description="A strong professional relationship is built on clear thinking, consistent communication and work that holds up to scrutiny. These principles guide every engagement."
            onDark
            className="max-w-2xl"
          />

          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-sm sm:p-6 lg:mb-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-gold-200/75">
                    Public client rating
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <AnimatedNumber
                      value={site.rating.value}
                      decimals={1}
                      className="font-serif text-[48px] leading-none text-white"
                    />
                    <span className="text-sm text-slate-400">/ 5</span>
                  </div>
                </div>
                <span className="rounded-full border border-gold-500/25 bg-gold-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-200">
                  Verified
                </span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <StarRating value={5} size="h-3.5 w-3.5" />
                <span className="text-[12px] text-slate-400">
                  <AnimatedNumber value={site.rating.count} /> public ratings
                </span>
              </div>
              <a
                href={site.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/65 transition-colors hover:text-gold-300"
              >
                View public profile
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {values.map(({ id, title, description, icon: Icon }, index) => (
            <Reveal key={id} delay={(index % 3) * 0.06} y={18} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.035] p-5 transition-colors duration-300 hover:border-gold-500/35 hover:bg-white/[0.055] sm:p-6">
                <span
                  className="absolute inset-x-6 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-gold-400 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold-500/20 bg-gold-500/[0.08] text-gold-300">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-[15px] font-semibold leading-snug text-white">
                  {title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-6 text-slate-400/90">
                  {description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-14 border-t border-white/10 pt-10 lg:mt-20">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-gold-200/70">
                  How we work
                </p>
                <h3 className="mt-2 font-serif text-[26px] leading-tight text-white sm:text-[30px]">
                  A clear process, from first conversation to follow-through.
                </h3>
              </div>
              <CTA
                href={whatsappLink()}
                variant="outline"
                size="sm"
                icon={WhatsAppIcon}
                external
                showArrow={false}
                className="shrink-0"
              >
                Start a conversation
              </CTA>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, index) => (
                <div key={step.number} className="relative">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-[26px] leading-none text-gold-400/75">
                      {step.number}
                    </span>
                    <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
                    {index < processSteps.length - 1 ? (
                      <ArrowUpRight
                        className="hidden h-3.5 w-3.5 rotate-45 text-white/20 lg:block"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                  <h4 className="mt-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-white">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-[12px] leading-5 text-slate-400/80">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
