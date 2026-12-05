import { useState } from 'react';
import { Expand } from 'lucide-react';
import { galleryItems } from '../../data/content';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Lightbox from '../gallery/Lightbox';

const aspectMap = {
  wide: 'aspect-[4/3]',
  landscape: 'aspect-[4/3]',
  portrait: 'aspect-[3/4]',
};

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="gallery" className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      <div className="section-soft-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Office gallery"
            title={
              <>
                A closer look at
                <span className="text-navy-700"> our office.</span>
              </>
            }
            description="Real photographs of our Mukerian office — the space where clients, records and financial conversations come together."
          />
          <Reveal delay={0.12}>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-navy-900/10 bg-mist px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-700/70">
              <Expand className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
              Select a photo for full screen
            </p>
          </Reveal>
        </div>

        <div className="mt-10 columns-1 gap-3 sm:columns-2 sm:gap-4 lg:mt-14 xl:columns-3">
          {galleryItems.map((item, index) => (
            <Reveal
              key={item.id}
              delay={(index % 3) * 0.05}
              y={16}
              className="mb-3 break-inside-avoid sm:mb-4"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative block w-full overflow-hidden rounded-2xl bg-navy-950 text-left ring-1 ring-navy-900/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                aria-label={`Open full-screen photo: ${item.caption}`}
              >
                <img
                  src={item.src}
                  srcSet={item.srcSet}
                  sizes="(min-width: 1280px) 30vw, (min-width: 640px) 46vw, 92vw"
                  alt={item.alt}
                  className={`${aspectMap[item.aspect]} w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]`}
                  loading="lazy"
                  decoding="async"
                  width="1600"
                  height="1200"
                />
                <span
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  aria-hidden="true"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                  <span>
                    <span className="block text-[8px] font-bold uppercase tracking-[0.22em] text-gold-300/85">
                      {item.label}
                    </span>
                    <span className="mt-1 block max-w-[260px] font-serif text-[17px] leading-tight text-white sm:text-[19px]">
                      {item.caption}
                    </span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        items={galleryItems}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
