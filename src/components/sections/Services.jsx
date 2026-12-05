import { ArrowUpRight, Check } from 'lucide-react';
import { services } from '../../data/content';
import { site, whatsappLink, serviceWhatsappLink } from '../../config/site';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import CTA from '../ui/CTA';

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-mist py-20 sm:py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-navy-900/10 to-transparent" />
      <div className="section-soft-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Our professional services"
          title={
            <>
              Considered support for every
              <span className="text-navy-700"> financial decision.</span>
            </>
          }
          description="From routine compliance to forward-looking advisory, our services are designed around clarity, accuracy and the practical needs of individuals and businesses."
          align="center"
          className="max-w-4xl"
        />

        <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={(index % 3) * 0.05} y={18} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy-900/[0.07] bg-white p-5 shadow-[0_1px_0_rgba(255,255,255,0.8)_inset] transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/45 hover:shadow-[0_24px_50px_-30px_rgba(9,34,54,0.4)] sm:p-6">
                  <span
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold-500 transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-900 text-gold-300 shadow-[0_10px_24px_-14px_rgba(9,34,54,0.7)] transition-colors duration-300 group-hover:bg-navy-800">
                      <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="font-serif text-[22px] leading-none text-navy-900/15 transition-colors group-hover:text-gold-500/50">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-navy-900">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-6 text-slate-500">
                    {service.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5" aria-label={`${service.title} includes`}>
                    {service.includes.map((entry) => (
                      <li
                        key={entry}
                        className="inline-flex items-center gap-1 text-[10.5px] font-medium text-navy-700/65"
                      >
                        <Check className="h-3 w-3 text-gold-600" strokeWidth={2.4} aria-hidden="true" />
                        {entry}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <a
                      href={serviceWhatsappLink(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-navy-800 transition-colors hover:text-gold-600"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                      Enquire on WhatsApp
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}

          <Reveal delay={0.1} y={18} className="h-full sm:col-span-2 xl:col-span-2">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-navy-950 p-6 text-white sm:p-8">
              <div className="service-cta-pattern absolute inset-0 opacity-30" aria-hidden="true" />
              <div className="relative">
                <span className="text-[9px] font-bold uppercase tracking-[0.24em] text-gold-300/80">
                  Not sure where to begin?
                </span>
                <h3 className="mt-3 max-w-lg font-serif text-[28px] leading-[1.01] tracking-[-0.02em] text-white sm:text-[34px]">
                  A short conversation is a good place to start.
                </h3>
                <p className="mt-3 max-w-md text-[13px] leading-6 text-slate-300/80">
                  Tell us what you need help with. We will point you in the right
                  direction and explain the next practical step.
                </p>
              </div>
              <div className="relative mt-6 flex flex-wrap items-center gap-3">
                <CTA
                  href={whatsappLink()}
                  variant="whatsapp"
                  size="sm"
                  icon={WhatsAppIcon}
                  external
                  showArrow={false}
                >
                  Ask a question
                </CTA>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/80 transition-colors hover:border-gold/60 hover:text-white"
                >
                  Call {site.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-3xl text-center text-[11px] leading-5 text-slate-500">
            Services are provided subject to applicable professional standards and
            the scope agreed with each client. Please contact us to discuss your
            specific requirement.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
