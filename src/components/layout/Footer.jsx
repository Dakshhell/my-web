import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from 'lucide-react';
import { navItems, site, whatsappLink } from '../../config/site';
import { services } from '../../data/content';
import Logo from '../ui/Logo';
import WhatsAppIcon from '../ui/WhatsAppIcon';
import StarRating from '../ui/StarRating';

const quickLinks = [...navItems, { label: 'Gallery', href: '#gallery', id: 'gallery' }];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#081c2d] text-slate-300">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-500/60 to-transparent" aria-hidden="true" />
      <div className="footer-pattern absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 pb-8 pt-14 sm:px-8 sm:pt-16 lg:px-10 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.7fr_1fr_1.1fr] lg:gap-8">
          <div>
            <Logo onDark />
            <p className="mt-5 max-w-sm text-[12.5px] leading-6 text-slate-400">
              A Chartered Accountancy firm in Mukerian, Punjab, providing
              professional taxation, accounting, audit, compliance and advisory
              support.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <StarRating value={5} size="h-3.5 w-3.5" />
              <span className="text-[11px] font-semibold text-white">5.0 / 5</span>
              <span className="text-[10px] text-slate-500">· 82 public ratings</span>
            </div>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#06361f] transition-colors hover:bg-[#31dc72]"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <h3 className="text-[9px] font-bold uppercase tracking-[0.24em] text-gold-300/75">
              Quick links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-[12px] text-slate-400 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-gold-400 transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[9px] font-bold uppercase tracking-[0.24em] text-gold-300/75">
              Our services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[12px] leading-5 text-slate-400 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#services"
                  className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.12em] text-gold-300/80 transition-colors hover:text-gold-200"
                >
                  View all services
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[9px] font-bold uppercase tracking-[0.24em] text-gold-300/75">
              Contact information
            </h3>
            <ul className="mt-4 space-y-3.5">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400/80" aria-hidden="true" />
                <a href={`tel:${site.phoneHref}`} className="text-[12px] text-slate-300 transition-colors hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400/80" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="text-[12px] break-all text-slate-300 transition-colors hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400/80" aria-hidden="true" />
                <a
                  href={site.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] leading-5 text-slate-400 transition-colors hover:text-white"
                >
                  {site.address.line1}, {site.address.line2},<br />
                  {site.address.city}, {site.address.state} {site.address.postalCode}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400/80" aria-hidden="true" />
                <span className="text-[11px] leading-5 text-slate-400">
                  {site.hoursShort}
                  <br />
                  {site.closed}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.08] pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-[10px] leading-5 text-slate-500">
              © {year} {site.name} · Chartered Accountants, Mukerian, Punjab. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] text-slate-500">
              <span>CA India professional identity</span>
              <span className="hidden h-3 w-px bg-white/10 sm:block" aria-hidden="true" />
              <a
                href={site.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-slate-300"
              >
                Google Maps
              </a>
              <a
                href={site.justdialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-slate-300"
              >
                Public listing
              </a>
            </div>
          </div>
          <p className="mt-4 max-w-4xl text-[9.5px] leading-4 text-slate-600">
            The information on this website is for general awareness and does not
            constitute professional advice. Specific engagements are subject to
            applicable professional standards and the scope agreed with the client.
          </p>
        </div>
      </div>
    </footer>
  );
}
