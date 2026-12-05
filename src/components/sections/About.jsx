import { ArrowRight, BadgeCheck, MapPin, Scale, ShieldCheck, Sparkles } from 'lucide-react';
import { site, whatsappLink } from '../../config/site';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import CTA from '../ui/CTA';
import WhatsAppIcon from '../ui/WhatsAppIcon';

const approach = [
  {
    icon: BadgeCheck,
    title: 'Professionalism',
    text: 'Standards-led work, handled with care.',
  },
  {
    icon: Scale,
    title: 'Transparency',
    text: 'Clear scope, clear communication.',
  },
  {
    icon: ShieldCheck,
    title: 'Accuracy',
    text: 'A document-led, detail-first process.',
  },
  {
    icon: Sparkles,
    title: 'Relationships',
    text: 'Support that is built to last.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      <div className="section-soft-grid absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 xl:gap-20">
          <div className="relative order-2 lg:order-1">
            <Reveal>
              <div className="relative mx-auto max-w-[600px] lg:max-w-none">
                <div
                  className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-[28px] border-l border-t border-gold-500/60 sm:-left-5 sm:-top-5 sm:h-36 sm:w-36"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[26px] bg-navy-950 shadow-[0_32px_70px_-34px_rgba(9,34,54,0.55)] ring-1 ring-navy-900/10">
                  <img
                    src="/images/office/office-consultation-1600.webp"
                    srcSet="/images/office/office-consultation-800.webp 800w, /images/office/office-consultation-1600.webp 1600w"
                    sizes="(min-width: 1024px) 45vw, 90vw"
                    alt="The professional consultation office of Sushant Sharma & Co. in Mukerian"
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                    decoding="async"
                    width="1600"
                    height="1200"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/25 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="absolute -bottom-8 right-3 w-[58%] max-w-[280px] overflow-hidden rounded-2xl border-[5px] border-white bg-white shadow-[0_20px_45px_-20px_rgba(9,34,54,0.55)] sm:-bottom-10 sm:right-5">
                  <img
                    src="/images/office/office-exterior-1600.webp"
                    srcSet="/images/office/office-exterior-800.webp 800w, /images/office/office-exterior-1600.webp 1600w"
                    sizes="(min-width: 1024px) 25vw, 55vw"
                    alt="Sushant Sharma & Co. office exterior and signboard in Mukerian"
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                    decoding="async"
                    width="1600"
                    height="1000"
                  />
                </div>

                <div className="absolute -right-2 top-5 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/95 px-4 py-3 shadow-[0_16px_40px_-18px_rgba(9,34,54,0.45)] backdrop-blur sm:right-5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-navy-900 text-gold-300">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[9px] font-bold uppercase tracking-[0.18em] text-navy-700/55">
                      Rooted locally
                    </span>
                    <span className="block text-[12px] font-semibold text-navy-900">
                      Mukerian, Punjab
                    </span>
                  </span>
                </div>

                <div className="absolute -bottom-4 left-4 hidden rounded-2xl bg-navy-900 px-4 py-3 text-white shadow-xl sm:block">
                  <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-gold-300/85">
                    A working practice
                  </span>
                  <span className="mt-1 block font-serif text-[17px] leading-tight">
                    Numbers. Clarity. Continuity.
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading
              eyebrow="About the firm"
              title="About Sushant Sharma & Co."
              description="Sushant Sharma & Co. is a Chartered Accountancy firm based in Mukerian, Punjab, dedicated to providing professional financial, taxation, accounting and advisory services."
            />

            <Reveal delay={0.12}>
              <p className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-600">
                Our approach focuses on professionalism, transparency, accuracy and
                building long-term relationships with clients. We work to make the
                financial side of your life and business easier to understand, easier
                to manage and easier to act on.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {approach.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-mist text-navy-800 ring-1 ring-navy-900/[0.06]">
                      <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[13px] font-semibold text-navy-900">
                        {title}
                      </span>
                      <span className="mt-0.5 block text-[12px] leading-5 text-slate-500">
                        {text}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 rounded-2xl border border-navy-900/[0.08] bg-mist/70 p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-navy-700/55">
                      Professional leadership
                    </p>
                    <p className="mt-1.5 font-serif text-[21px] text-navy-900">
                      {site.proprietor}
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-slate-500">
                      Proprietor · Membership No. {site.membershipNo} · FRN {site.frn}
                    </p>
                  </div>
                  <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-navy-900/10">
                    <img
                      src="/images/ca-india-logo.png"
                      alt=""
                      width="600"
                      height="600"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <CTA
                  href={whatsappLink()}
                  variant="whatsapp"
                  size="md"
                  icon={WhatsAppIcon}
                  external
                  showArrow={false}
                >
                  Speak with our team
                </CTA>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 px-1 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-navy-800 transition-colors hover:text-gold-600"
                >
                  Visit our office
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
