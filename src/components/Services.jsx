import { SERVICES } from '../data/services'
import { Code2, ShoppingCart, Box, Palette, Film, Camera, Zap, ArrowUpRight } from 'lucide-react'

const ICONS = { Code2, ShoppingCart, Box, Palette, Film, Camera, Zap }

export default function Services() {
  return (
    <section id="services" className="bx-section bx-rule" aria-labelledby="services-heading">
      <div className="bx-container">
        <div className="section-head">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 id="services-heading" className="display-heading">
              Everything your brand needs.
            </h2>
          </div>
          <p className="t-lead" style={{ maxWidth: '24rem' }}>
            Premium digital solutions crafted to scale your business online.
          </p>
        </div>

        <div className="service-list">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon] || Code2
            return (
              <article className="service-row reveal-up" key={service.id} style={{ '--reveal-delay': `${Math.min(index * 40, 240)}ms` }}>
                <span className="service-row__index">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="service-row__title">{service.name}</h3>
                  <p className="service-row__text">{service.description}</p>
                  <a
                    className="service-row__link"
                    href={`https://wa.me/919501341973?text=${encodeURIComponent(
                      `Hello BeastX Digitals! I am interested in ${service.name}. I would like to discuss my project.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Enquire <ArrowUpRight size={14} />
                  </a>
                </div>
                <div className="service-row__aside">
                  <span className="service-row__icon">
                    <Icon size={20} strokeWidth={1.5} />
                  </span>
                  <span className="service-row__link">0{index + 1} / 07</span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
