import { Clock3, MapPin, ShieldCheck } from 'lucide-react';
import { site } from '../../config/site';
import StarRating from '../ui/StarRating';
import Reveal from '../ui/Reveal';

const facts = [
  {
    icon: null,
    label: 'Client rating',
    value: '5.0 / 5',
    detail: `${site.rating.count} public ratings`,
    custom: 'rating',
  },
  {
    icon: MapPin,
    label: 'Local presence',
    value: 'Mukerian, Punjab',
    detail: 'Behind Post Office',
  },
  {
    icon: ShieldCheck,
    label: 'Professional identity',
    value: 'CA India',
    detail: 'Chartered Accountants',
  },
  {
    icon: Clock3,
    label: 'Office hours',
    value: 'Mon – Sat',
    detail: '10:00 AM – 7:00 PM',
  },
];

export default function TrustBar() {
  return (
    <section aria-label="Firm at a glance" className="relative z-10 border-b border-navy-900/[0.07] bg-mist">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-5 gap-y-6 px-5 py-7 sm:px-8 lg:grid-cols-4 lg:px-10">
        {facts.map((fact, index) => {
          const Icon = fact.icon;
          return (
            <Reveal key={fact.label} delay={index * 0.06} y={12}>
              <div className="flex items-start gap-3 lg:justify-center">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-navy-900/[0.08] bg-white text-gold-600 shadow-sm">
                  {fact.custom === 'rating' ? (
                    <StarRating value={5} size="h-2.5 w-2.5" className="gap-0" />
                  ) : (
                    <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-navy-700/50">
                    {fact.label}
                  </span>
                  <span className="mt-1 block truncate text-[13px] font-semibold text-navy-900 sm:text-sm">
                    {fact.value}
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-slate-500">
                    {fact.detail}
                  </span>
                </span>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
