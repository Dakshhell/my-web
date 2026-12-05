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
        <div className="text-center mb-16">
          <span className="section-label">OUR SERVICES</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 tracking-tight">
            Everything Your Brand Needs
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Premium digital solutions crafted to scale your business online.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {SERVICES.map((svc) => {
            const Icon = ICONS[svc.icon] || Code2
            return (
              <motion.div
                key={svc.id}
                whileHover={{ y: -6 }}
                className="glass glass-hover rounded-2xl p-8 md:p-10 flex flex-col h-full"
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
