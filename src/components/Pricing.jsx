import { MessageCircle } from 'lucide-react'
import { PRICING_PLANS } from '../data/pricing'
import { CONTACT, WHATSAPP_MESSAGE_TEMPLATE } from '../data/contact'

const getWhatsAppLink = (plan) => {
  const text = encodeURIComponent(WHATSAPP_MESSAGE_TEMPLATE(plan.name, plan.price))
  return `https://wa.me/919501341973?text=${text}`
}

const CUSTOM_PROJECT_MESSAGE = `Hi BeastX Digitals! I'm interested in building a website.

My requirements:
[Please describe your website idea and required features]

My estimated budget:
[Enter your budget]

Please let me know how we can proceed. Thank you!`

const CUSTOM_PROJECT_LINK = `https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent(
  CUSTOM_PROJECT_MESSAGE,
)}`

export default function Pricing() {
  return (
    <section id="pricing" className="bx-section bx-rule" aria-labelledby="pricing-heading">
      <div className="bx-container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Website development pricing</p>
            <h2 id="pricing-heading" className="display-heading">
              Simple. Transparent. Premium.
            </h2>
          </div>
          <p className="t-lead" style={{ maxWidth: '24rem' }}>
            Choose the package that fits your vision. Every plan is built mobile-first with clean code.
          </p>
        </div>

        <div className="pricing-grid">
          {PRICING_PLANS.map((plan) => (
            <article className={`price-card ${plan.highlight ? 'price-card--featured' : ''}`} key={plan.id}>
              <span className="price-card__code">{plan.code}</span>
              <h3 className="price-card__name">{plan.name}</h3>
              <p className="price-card__price">{plan.price}</p>
              {plan.badge && <p className="price-card__badge">{plan.badge}</p>}

              <ul className="price-card__features">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <a
                href={getWhatsAppLink(plan)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${plan.name} on WhatsApp`}
                className="price-card__cta"
              >
                <MessageCircle size={13} /> {plan.cta}
              </a>
            </article>
          ))}

          <article className="price-card price-card--custom">
            <span className="price-card__code">Custom plan</span>
            <h3 className="price-card__name">Have a Different Requirement?</h3>
            <p className="price-card__custom-desc">
              Every business is different. Tell us what you need, and we&apos;ll create a website
              according to your requirements and budget.
            </p>

            <ul className="price-card__features">
              <li>Fully customized website solutions</li>
              <li>Flexible features and functionality</li>
              <li>Pricing according to your requirements</li>
            </ul>

            <a
              href={CUSTOM_PROJECT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discuss your custom website project on WhatsApp"
              className="price-card__cta"
            >
              <MessageCircle size={13} /> Discuss your project on WhatsApp
            </a>
          </article>
        </div>

        <p className="t-body" style={{ marginTop: '1.75rem', maxWidth: '48rem', fontSize: '0.875rem' }}>
          Package prices cover the specified development scope. Domain, hosting, annual maintenance
          and third-party subscriptions are quoted separately wherever applicable.
        </p>
      </div>
    </section>
  )
}
