import { motion } from 'framer-motion'
import { DOMAIN } from '../data/pricing'
import { Mail, Globe, AtSign } from 'lucide-react'

const ICONS = { Globe, Mail, AtSign }

export default function Domain() {
  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-12">
          <span className="section-label">ADDITIONAL SERVICES</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 tracking-tight">
            {DOMAIN.heading}
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">{DOMAIN.description}</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto mb-14">
          {DOMAIN.items.map((item, i) => {
            const Icon = ICONS[Object.keys(ICONS)[i % 3]]
            return (
              <motion.div
                key={item.label}
                className="glass glass-hover rounded-xl p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white flex-shrink-0">
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-200">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.detail}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
        <div className="max-w-xl mx-auto text-center">
          <motion.p
            className="glass rounded-xl p-6 text-sm text-gray-400 border border-gold/20 bg-gold/5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {DOMAIN.clarification}
          </motion.p>
        </div>
      </div>
    </section>
  )
}
