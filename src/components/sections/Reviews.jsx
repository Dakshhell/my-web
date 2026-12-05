import { ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { site } from '../../config/site';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import StarRating from '../ui/StarRating';
import AnimatedNumber from '../ui/AnimatedNumber';
import GoogleIcon from '../ui/GoogleIcon';
import CTA from '../ui/CTA';

const expectations = [
  'A clear response to your enquiry',
  'Straightforward scope and next steps',
  'Direct communication with the firm',
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-[#f8f6f1] py-20 sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(198,164,92,0.14),transparent_32%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-[26px] border border-gold-500/25 bg-white p-6 shadow-[0_36px_80px_-42px_rgba(9,34,54,0.4)] sm:p-8">
              <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-gold-500/10 blur-2xl" aria-hidden="true" />
              <div className="relative flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-navy-900/[0.08] bg-mist px-3 py-1.5">
                  <GoogleIcon className="h-3.5 w-3.5" />
                  <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-navy-700/70">
                    Google rating
                  </span>
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-gold-700/70">
                  Public
                </span>
              </div>

              <div className="relative mt-8 flex items-end gap-3">
                <AnimatedNumber
                  value={site.rating.value}
                  decimals={1}
                  className="font-serif text-[82px] leading-[0.8] tracking-[-0.04em] text-navy-900 sm:text-[96px]"
                />
                <span className="mb-1 text-[15px] text-slate-400">/ 5</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <StarRating value={5} size="h-4 w-4" />
                <span className="text-[12px] text-slate-500">
                  Based on <AnimatedNumber value={site.rating.count} className="font-semibold text-navy-800" /> public ratings
                </span>
              </div>

              <div className="mt-6 h-px bg-navy-900/[0.08]" aria-hidden="true" />

              <div className="mt-5 space-y-2.5">
                {expectations.map((text) => (
                  <div key={text} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" strokeWidth={1.8} aria-hidden="true" />
                    <span className="text-[12px] leading-5 text-slate-600">{text}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <CTA
                  href={site.justdialUrl}
                  variant="navy"
                  size="sm"
                  icon={ExternalLink}
                  external
                  showArrow={false}
                  className="w-full sm:flex-1"
                >
                  Read reviews
                </CTA>
                <CTA
                  href={site.googleMapsUrl}
                  variant="light"
                  size="sm"
                  icon={GoogleIcon}
                  external
                  showArrow={false}
                  className="w-full sm:flex-1"
                >
                  Google Maps
                </CTA>
              </div>
              <p className="mt-3 text-center text-[9px] leading-4 text-slate-400">
                Rating shown as published on the firm&apos;s public listing.
              </p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Client trust & reviews"
              title={
                <>
                  Trust, earned one
                  <span className="text-navy-700"> conversation at a time.</span>
                </>
              }
              description="Our work is local, personal and built on repeat relationships. Rather than reproducing selected review text here, we point you to the public platforms where clients have shared their experience."
            />

            <Reveal delay={0.14}>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-navy-900/[0.08] bg-white/70 p-5">
                  <p className="font-serif text-[25px] leading-none text-navy-900">5.0 / 5</p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-700/55">
                    Public rating
                  </p>
                  <p className="mt-2 text-[12px] leading-5 text-slate-500">
                    A five-star public rating from clients in and around Mukerian.
                  </p>
                </div>
                <div className="rounded-2xl border border-navy-900/[0.08] bg-white/70 p-5">
                  <p className="font-serif text-[25px] leading-none text-navy-900">82</p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-700/55">
                    Public ratings
                  </p>
                  <p className="mt-2 text-[12px] leading-5 text-slate-500">
                    Read the complete review history directly on the public listing.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-5 rounded-2xl border border-gold-500/30 bg-gold-500/[0.07] p-5">
                <p className="text-[12px] leading-6 text-navy-900/75">
                  <span className="font-semibold text-navy-900">A note on reviews:</span>{' '}
                  we do not invent or edit testimonials. Review text remains on the
                  platform where the client published it.
                </p>
                <a
                  href={site.justdialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-navy-800 transition-colors hover:text-gold-700"
                >
                  Open verified public listing
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
