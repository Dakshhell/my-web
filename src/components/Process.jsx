import { motion } from 'framer-motion'
import { PROCESS } from '../data/process'

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <div className="text-center mb-16">
          <span className="section-label">OUR WORKING PROCESS</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 tracking-tight">
            From Idea to Launch
          </h2>
        </div>
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute top-10 bottom-10 left-1/2 w-[1px] bg-gradient-to-b from-gold/30 via-gold/10 to-transparent hidden md:block" />
          <div className="grid md:grid-cols-5 gap-4 items-end">
            {PROCESS.map((step, i) => {
              const last = i === PROCESS.length - 1
              return (
                <motion.div
                  key={step.step}
                  whileHover={{ y: -6 }}
                  className="text-center"
                >
                  <div className="w-10 h-10 rounded-full bg-gold text-black flex items-center justify-center text-sm font-bold mb-4 relative z-10 mx-auto shadow-[0_0_20px_rgba(212,175,55,0.5)]">
                    {step.step}
                  </div>
                  <h4 className="font-semibold text-sm mb-1 uppercase tracking-wider">{step.title}</h4>
                  <p className="text-xs text-gray-500 leading-tight">{step.description}</p>
                  {!last && (
                    <div className="w-[1px] h-8 bg-gold/30 mx-auto mt-2 hidden md:block" />
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
