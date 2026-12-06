import { motion } from 'framer-motion'
import { ShieldCheck, Zap, Smartphone, Users, Rocket, Sparkles, TrendingUp } from 'lucide-react'

const POINTS = [
  { icon: ShieldCheck, text: 'Modern and professional designs.' },
  { icon: Smartphone, text: 'Mobile-first development.' },
  { icon: Zap, text: 'Affordable pricing.' },
  { icon: Rocket, text: 'Smooth user experience.' },
  { icon: Users, text: 'Dedicated project support.' },
  { icon: Sparkles, text: 'Creative digital solutions.' },
  { icon: TrendingUp, text: 'Focus on business growth.' },
]

export default function WhyChoose() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="section-label">WHY CHOOSE US</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 tracking-tight">
            YOUR VISION. OUR DEVELOPMENT.
          </h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {POINTS.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.25), ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ scale: 1.02 }}
                className="glass glass-hover rounded-2xl p-6 sm:p-8 text-center flex flex-col items-center gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center text-gold">
                  <Icon size={20} />
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">{p.text}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
