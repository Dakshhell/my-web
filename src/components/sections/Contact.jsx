import { Clock3, Mail, MapPin, Navigation, Phone, Plus } from 'lucide-react';
import { site, whatsappLink } from '../../config/site';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import CTA from '../ui/CTA';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import ContactForm from '../forms/ContactForm';

const contactItems = [
  {
    icon: Phone,
    label: 'Call the office',
    content: (
      <a href={`tel:${site.phoneHref}`} className="text-[14px] font-semibold text-white transition-colors hover:text-gold-300">
        {site.phone}
      </a>
    ),
  },
  {
    icon: Mail,
    label: 'Email',
    content: (
      <a href={`mailto:${site.email}`} className="text-[14px] font-semibold text-white break-all transition-colors hover:text-gold-300">
        {site.email}
      </a>
    ),
  },
  {
    icon: MapPin,
    label: 'Office',
    content: (
      <div>
        <p className="text-[13px] leading-6 text-slate-200/90">{site.address.full}</p>
        <a
          href={site.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300/90 transition-colors hover:text-gold-200"
        >
          Get directions <Navigation className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    ),
  },
  {
    icon: Clock3,
    label: 'Business hours',
    content: (
      <div>
        <p className="text-[13px] leading-6 text-slate-200/90">{site.hours}</p>
        <p className="mt-0.5 text-[11px] text-slate-500">{site.closed}</p>
      </div>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-navy-950 py-20 text-white sm:py-24 lg:py-32">
      <div className="contact-pattern absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="absolute -left-48 top-20 h-[420px] w-[420px] rounded-full bg-gold-500/[0.06] blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14 xl:gap-20">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let's Discuss Your Financial Requirements."
              description="Tell us what you need help with. Reach out on WhatsApp, call the office, or send a structured enquiry using the form."
              onDark
            />

            <Reveal delay={0.12}>
              <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                {contactItems.map(({ icon: Icon, label, content }) => (
                  <div key={label} className="flex items-start gap-3.5">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.05] text-gold-300">
                      <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                        {label}
                      </p>
                      <div className="mt-1.5">{content}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CTA
                  href={whatsappLink()}
                  variant="whatsapp"
                  size="md"
                  icon={WhatsAppIcon}
                  external
                  showArrow={false}
                >
                  WhatsApp the firm
                </CTA>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/80 transition-colors hover:border-gold/60 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call now
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-[26px] border border-white/10 bg-white p-5 text-navy-950 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.65)] sm:p-7 lg:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-gold-700/80">
                    Enquiry form
                  </p>
                  <h3 className="mt-2 font-serif text-[26px] leading-tight text-navy-900 sm:text-[30px]">
                    How can we help?
                  </h3>
                </div>
                <span className="hidden h-10 w-10 place-items-center rounded-full bg-mist text-navy-800 sm:grid">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-2 text-[12px] leading-5 text-slate-500">
                Fill in the details and continue the conversation on WhatsApp.
              </p>
              <div className="mt-5">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <div className="relative mt-10 overflow-hidden rounded-[24px] border border-white/10 bg-navy-900 lg:mt-14">
            <iframe
              title="Sushant Sharma & Co. location on Google Maps"
              src={site.mapEmbedUrl}
              className="h-[300px] w-full border-0 saturate-[0.85] sm:h-[340px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 to-transparent px-4 pb-4 pt-12 sm:px-6 sm:pb-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold-300/85">
                    Find us
                  </p>
                  <p className="mt-1 font-serif text-[19px] text-white sm:text-[22px]">
                    {site.address.line1}, {site.address.city}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-300/70">
                    {site.category} · Punjab {site.address.postalCode}
                  </p>
                </div>
                <a
                  href={site.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-navy-900 transition-colors hover:bg-gold-200"
                >
                  Open in Google Maps
                  <Navigation className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
