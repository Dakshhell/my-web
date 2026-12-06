import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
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
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="section-label">WEBSITE DEVELOPMENT PRICING</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 tracking-tight">
            Simple. Transparent. Premium.
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Choose the package that fits your vision. Every plan is built mobile-first with clean code.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {PRICING_PLANS.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3), ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -8 }}
              className={`glass glass-hover rounded-2xl p-6 xl:p-5 flex flex-col h-full min-w-0 ${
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
              <h3 className="text-lg xl:text-xl font-semibold mb-2 leading-snug">{plan.name}</h3>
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
                aria-label={`Enquire about ${plan.name} on WhatsApp`}
                className="btn-primary w-full text-sm"
              >
                <MessageCircle size={16} />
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
