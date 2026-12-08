import { ArrowUpRight, MessageCircle } from 'lucide-react'

const NAME = 'BEASTX'

export default function Hero({ ready = false }) {
  return (
    <section id="home" className={`hero ${ready ? 'is-ready' : ''}`}>
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      <div className="hero__top">
        <div>
          <p className="eyebrow">BeastX Digitals · Mukerian, Punjab</p>
          <h1 className="hero__roles">
            <span className="line-mask">
              <span className="line-inner" style={{ '--line-delay': '0ms' }}>
                Website design
              </span>
            </span>
            <span className="line-mask">
              <span className="line-inner" style={{ '--line-delay': '110ms' }}>
                Development
              </span>
            </span>
            <span className="line-mask">
              <span className="line-inner" style={{ '--line-delay': '220ms' }}>
                Digital experiences
              </span>
            </span>
          </h1>
        </div>

        <div className="hero__aside">
          <p className="hero__kicker">Premium digital agency · Est. 2026</p>
          <p className="hero__tagline">We build your digital future.</p>
          <p className="hero__desc">
            From premium business websites to e-commerce stores and 3D experiences, we help brands in
            Mukerian, Punjab and across India build a powerful online presence.
          </p>
          <div className="hero__actions">
            <a href="#services" className="hero__btn">
              Explore services <ArrowUpRight size={14} />
            </a>
            <a
              href="https://wa.me/919501341973"
              className="hero__btn hero__btn--accent"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start your project <MessageCircle size={14} />
            </a>
          </div>
        </div>
      </div>

      <div className="hero__stage">
        <div className="hero__portrait">
          <img
            className="hero__portrait-img"
            src="/images/founder-avatar.webp"
            alt="Founder avatar of BeastX Digitals"
            width="900"
            height="900"
            fetchPriority="high"
            decoding="async"
          />
          <span className="hero__caption">Founder · BeastX Digitals</span>
        </div>

        <h2 className="hero__name" aria-label="BeastX">
          {NAME.split('').map((letter, index) => (
            <span className="hero__name-letter-mask" key={`${letter}-${index}`} aria-hidden="true">
              <span className="hero__name-letter" style={{ '--letter-delay': `${450 + index * 70}ms` }}>
                {letter}
              </span>
            </span>
          ))}
        </h2>
      </div>

      <div className="hero__base" aria-hidden="true" />
      <div className="hero__cue">
        <span>Scroll to explore</span>
      </div>
    </section>
  )
}
