import { ShoppingBag, MessageCircle } from 'lucide-react'
import { ECOMMERCE } from '../data/pricing'

export default function Ecommerce() {
  return (
    <section className="ecom-band" aria-labelledby="ecommerce-heading">
      <div className="bx-container">
        <div className="ecom-band__inner">
          <div>
            <p className="eyebrow">Sell online</p>
            <h2 id="ecommerce-heading" className="ecom-band__title">
              {ECOMMERCE.name}
            </h2>
            <div className="ecom-band__price">
              <span>Starting at</span>
              <span>{ECOMMERCE.price}</span>
            </div>
            <p className="ecom-band__note">{ECOMMERCE.note}</p>
            <div className="ecom-band__actions">
              <a
                href={`https://wa.me/919501341973?text=${encodeURIComponent(
                  `Hello BeastX Digitals! I am interested in your ${ECOMMERCE.name} starting at ${ECOMMERCE.price}. I would like to discuss my project.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__btn hero__btn--accent"
              >
                <MessageCircle size={14} /> Get started
              </a>
              <a href="#pricing" className="hero__btn">
                <ShoppingBag size={14} /> Compare packages
              </a>
            </div>
          </div>

          <ul className="ecom-band__features">
            {ECOMMERCE.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
