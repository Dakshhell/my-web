import { motion } from 'framer-motion'
import { SERVICES } from '../data/services'
import {
  Code2,
  ShoppingCart,
  Box,
  Palette,
  Film,
  Camera,
  Zap,
} from 'lucide-react'

const ICONS = {
  Code2,
  ShoppingCart,
  Box,
  Palette,
  Film,
  Camera,
  Zap,
}

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="section-label">OUR SERVICES</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 tracking-tight">
            Everything Your Brand Needs
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Premium digital solutions crafted to scale your business online.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, index) => {
            const Icon = ICONS[svc.icon] || Code2
            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25), ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ y: -6 }}
                className="glass glass-hover rounded-2xl p-6 sm:p-8 md:p-10 flex flex-col h-full"
              >
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold mb-6">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-semibold mb-3">{svc.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {svc.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
