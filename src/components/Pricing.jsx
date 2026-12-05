import { motion } from 'framer-motion'
import { PRICING_PLANS } from '../data/pricing'
import { WHATSAPP_MESSAGE_TEMPLATE } from '../data/contact'

const getWhatsAppLink = (plan) => {
  const text = encodeURIComponent(
    WHATSAPP_MESSAGE_TEMPLATE(plan.name, plan.price),
  )
  return `https://wa.me/919501341973?text=${text}`
}

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container">
        <div className="text-center mb-16">
          <span className="section-label">WEBSITE DEVELOPMENT PRICING</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 tracking-tight">
            Simple. Transparent. Premium.
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Choose the package that fits your vision. Every plan is built mobile-first with clean code.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {PRICING_PLANS.map((plan) => (
            <motion.div
              key={plan.id}
              layout
              whileHover={{ y: -8 }}
              className={`glass glass-hover rounded-2xl p-6 md:p-8 flex flex-col h-full ${
                plan.highlight
                  ? 'border-gold/40 bg-gold/5 relative shadow-[0_0_40px_rgba(212,175,55,0.12)]'
                  : ''
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 section-label text-[10px]">
                  FEATURED
                </div>
              )}
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-gold text-xs font-bold tracking-wider uppercase">
                  {plan.code}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <div className="mb-6 min-h-[64px] flex items-center">
                <span className="text-2xl sm:text-3xl font-display font-bold text-white leading-tight break-words">{plan.price}</span>
              </div>
              <ul className="space-y-2 mb-8 flex-1">
                {plan.features.map((f, i) => (
                  <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                    <span className="text-gold/40">—</span> {f}
                  </li>
                ))}
              </ul>
              <a
                href={getWhatsAppLink(plan)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full"
              >
                {plan.cta}
              </a>
              {plan.badge ? (
                <div className="mt-4 text-xs text-gold font-semibold bg-gold/10 px-3 py-1 rounded inline-block">
                  {plan.badge}
                </div>
              ) : (
                <div className="mt-4 h-6" aria-hidden="true" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
