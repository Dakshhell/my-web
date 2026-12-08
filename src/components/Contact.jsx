import { Mail, Phone, Camera, MessageCircle, Send, MapPin, ArrowUpRight } from 'lucide-react'
import { CONTACT } from '../data/contact'

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="bx-container">
        <p className="eyebrow">Get in touch</p>
        <h2 id="contact-heading" className="contact__heading">
          Let&apos;s build something great.
        </h2>
        <p className="contact__desc">{CONTACT.description}</p>

        <a href={`mailto:${CONTACT.email}`} className="contact__email">
          {CONTACT.email}
          <span>
            <ArrowUpRight size={28} strokeWidth={1.2} />
          </span>
        </a>

        <div className="contact__columns">
          <div>
            <a
              className="contact__item"
              href={`https://wa.me/${CONTACT.whatsappRaw}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact__item-icon">
                <Phone size={18} strokeWidth={1.5} />
              </span>
              <span>
                <span className="contact__item-label">WhatsApp</span>
                <span className="contact__item-value">{CONTACT.whatsapp}</span>
              </span>
            </a>

            <a className="contact__item" href={`mailto:${CONTACT.email}`}>
              <span className="contact__item-icon">
                <Mail size={18} strokeWidth={1.5} />
              </span>
              <span>
                <span className="contact__item-label">Email</span>
                <span className="contact__item-value">{CONTACT.email}</span>
              </span>
            </a>

            <a
              className="contact__item"
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact__item-icon">
                <Camera size={18} strokeWidth={1.5} />
              </span>
              <span>
                <span className="contact__item-label">Instagram</span>
                <span className="contact__item-value">daksh_salaria_3</span>
              </span>
            </a>

            <div className="contact__item">
              <span className="contact__item-icon">
                <MapPin size={18} strokeWidth={1.5} />
              </span>
              <span>
                <span className="contact__item-label">Based in</span>
                <span className="contact__item-value">{CONTACT.location}</span>
              </span>
            </div>
          </div>

          <div>
            <p className="t-eyebrow" style={{ marginBottom: '1.25rem' }}>
              Start a conversation
            </p>
            <div className="contact__actions">
              <button
                type="button"
                className="contact__action"
                onClick={() => {
                  window.open(
                    `https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent(
                      'Hello BEASTX! I would like to discuss my project.',
                    )}`,
                    '_blank',
                    'noopener,noreferrer',
                  )
                }}
              >
                <MessageCircle size={18} className="contact__action-icon" />
                Chat on WhatsApp
              </button>
              <a className="contact__action" href={`mailto:${CONTACT.email}`}>
                <Send size={18} className="contact__action-icon" />
                Send an email
              </a>
              <a
                className="contact__action"
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Camera size={18} className="contact__action-icon" />
                Follow on Instagram
              </a>
            </div>
            <p className="contact__note">
              We usually reply within a few hours. Share your idea, timeline and budget — we will
              take it from there.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
