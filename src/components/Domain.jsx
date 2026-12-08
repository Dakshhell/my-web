import { Globe, Mail, AtSign } from 'lucide-react'
import { DOMAIN } from '../data/pricing'

const ICONS = [Globe, Mail, AtSign]

export default function Domain() {
  return (
    <section className="bx-section" aria-labelledby="domain-heading">
      <div className="bx-container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Additional services</p>
            <h2 id="domain-heading" className="display-heading">
              {DOMAIN.heading}
            </h2>
          </div>
          <p className="t-lead" style={{ maxWidth: '25rem' }}>
            {DOMAIN.description}
          </p>
        </div>

        <div className="domain-grid">
          {DOMAIN.items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length]
            return (
              <div className="domain-item reveal-up" key={item.label} style={{ '--reveal-delay': `${index * 45}ms` }}>
                <span className="domain-item__icon">
                  <Icon size={18} strokeWidth={1.5} />
                </span>
                <div>
                  <p className="domain-item__label">{item.label}</p>
                  <p className="domain-item__detail">{item.detail}</p>
                </div>
              </div>
            )
          })}
        </div>

        <p className="domain-note">{DOMAIN.clarification}</p>
      </div>
    </section>
  )
}
