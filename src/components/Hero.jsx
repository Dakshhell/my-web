import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen min-h-[100svh] flex items-center justify-center pt-24 pb-12 sm:pt-20">
      <div className="container flex flex-col items-center text-center px-4">
        <motion.div
          className="section-label mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          BEASTX DIGITALS · MUKERIAN, PUNJAB
        </motion.div>
        <motion.h1
          className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6 max-w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          WE BUILD YOUR{' '}
          <span className="gold-text">DIGITAL FUTURE.</span>
        </motion.h1>
        <motion.p
          className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          From premium business websites to e-commerce stores and 3D experiences, we help brands in Mukerian, Punjab and across India build a powerful online presence.
        </motion.p>
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <a href="#services" className="btn-primary w-full sm:w-auto">
            Explore Our Services
          </a>
          <a
            href="https://wa.me/919501341973"
            className="btn-gold w-full sm:w-auto"
            target="_blank"
            rel="noopener noreferrer"
          >
            Start Your Project <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
