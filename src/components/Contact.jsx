import { Mail, Phone, Camera, MessageCircle, Send } from 'lucide-react'
import { CONTACT } from '../data/contact'

const instagramLinks = [CONTACT.instagram, CONTACT.instagram2].filter(Boolean)

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <span className="section-label inline-block mb-4">GET IN TOUCH</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 tracking-tight">
              LET'S BUILD SOMETHING GREAT.
            </h2>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
              {CONTACT.description}
            </p>
            <div className="space-y-5">
              {[
                { label: 'WhatsApp', value: CONTACT.whatsapp, icon: Phone, href: `https://wa.me/${CONTACT.whatsappRaw}` },
                { label: 'Email', value: CONTACT.email, icon: Mail, href: `mailto:${CONTACT.email}` },
                { label: 'Instagram', value: 'daksh_salaria_3', icon: Camera, href: CONTACT.instagram },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === 'Email' ? undefined : '_blank'}
                  rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
                  className="flex items-center gap-4 glass glass-hover rounded-xl p-4 group min-w-0"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold shrink-0 group-hover:bg-gold group-hover:text-black transition">
                    <item.icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{item.label}</p>
                    <p className="text-sm font-medium text-gray-200 break-words">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
          <div className="glass glass-hover rounded-2xl p-6 sm:p-8 md:p-12 max-w-md w-full">
            <h3 className="font-semibold mb-6 text-lg">Start a conversation</h3>
            <div className="space-y-4">
              <button
                onClick={() => {
                  window.open(
                    `https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent('Hello BEASTX! I would like to discuss my project.')}`,
                    '_blank',
                  )
                }}
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </button>
              <a
                href={`mailto:${CONTACT.email}`}
                className="w-full btn-gold flex items-center justify-center gap-2"
              >
                <Send size={18} /> Send an Email
              </a>
              {instagramLinks.map((link, i) => (
                <a
                  key={i}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full btn-gold flex items-center justify-center gap-2"
                >
                  <Camera size={18} /> Follow on Instagram
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
