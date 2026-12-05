import { ShoppingBag } from 'lucide-react'
import { ECOMMERCE } from '../data/pricing'

export default function Ecommerce() {
  return (
    <section className="section bg-charcoal/30 border-y border-white/5">
      <div className="container">
        <div className="glass glass-hover rounded-2xl p-6 sm:p-8 md:p-12 max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-6 sm:gap-8">
          <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
            <ShoppingBag size={24} />
          </div>
          <div className="flex-1">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
              {ECOMMERCE.name}
            </h2>
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mb-4">
              <span className="text-2xl sm:text-3xl font-display font-bold text-white">Starting</span>
              <span className="text-3xl sm:text-4xl font-display font-bold gold-text">{ECOMMERCE.price}</span>
            </div>
            <p className="text-sm text-gray-400 mb-6">
              {ECOMMERCE.note}
            </p>
            <ul className="space-y-1.5 text-sm text-gray-400 mb-6">
              {ECOMMERCE.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="text-gold/50">•</span> {f}
                </li>
              ))}
            </ul>
          </div>
          <a
            href={`https://wa.me/919501341973?text=${encodeURIComponent(
              `Hello BEASTX! I am interested in your ${ECOMMERCE.name} starting at ${ECOMMERCE.price}. I would like to discuss my project.`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary whitespace-nowrap w-full md:w-auto"
          >
            Get Started
          </a>
        </div>
      </div>
    </section>
  )
}
