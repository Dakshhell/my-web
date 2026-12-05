import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { PORTFOLIO } from '../data/portfolio'

export default function Portfolio() {
  return (
    <section id="portfolio" className="section">
      <div className="container">
        <div className="text-center mb-16">
          <span className="section-label">OUR WORK</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 tracking-tight">
            Premium Portfolio
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Real websites crafted with precision, performance and creativity.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO.map((p) => (
            <motion.a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -6 }}
              className="glass glass-hover rounded-2xl overflow-hidden group cursor-pointer flex flex-col min-w-0"
            >
              <div className="relative h-44 sm:h-48 md:h-56 overflow-hidden bg-gradient-to-br from-charcoal to-black">
                <img
                  src={p.image}
                  alt={`${p.title} website preview`}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition duration-700"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition" />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur text-[11px] font-semibold text-gold border border-gold/20 uppercase tracking-wider">
                  Live Site
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1 min-w-0">
                <span className="text-xs text-gold font-semibold uppercase tracking-wider">{p.category}</span>
                <h3 className="font-semibold mt-1 text-sm md:text-base">{p.title}</h3>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed flex-1">{p.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-gold group-hover:text-white transition">
                  View Project <ExternalLink size={14} />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
