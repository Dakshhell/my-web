import { ExternalLink } from 'lucide-react'
import { PORTFOLIO } from '../data/portfolio'

export default function Portfolio() {
  return (
    <section id="portfolio" className="bx-section bx-rule" aria-labelledby="portfolio-heading">
      <div className="bx-container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Our work</p>
            <h2 id="portfolio-heading" className="display-heading display-heading--wide">
              Real websites. Real results.
            </h2>
          </div>
          <p className="t-lead" style={{ maxWidth: '23rem' }}>
            Real websites crafted with precision, performance and creativity.
          </p>
        </div>

        <div className="portfolio-grid">
          {PORTFOLIO.map((project) => (
            <a
              key={project.id}
              className="portfolio-card reveal-up"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="liquid">
                <picture>
                  <source srcSet={project.imageAvif} type="image/avif" />
                  <source srcSet={project.imageWebp} type="image/webp" />
                  <img
                    className="liquid__media"
                    src={project.image}
                    alt={`${project.title} website homepage preview`}
                    width="1250"
                    height="875"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
                <span className="liquid__veil" aria-hidden="true" />
                <span className="liquid__glow" aria-hidden="true" />
                <span className="liquid__vignette" aria-hidden="true" />
              </div>

              <div className="portfolio-card__row">
                <div>
                  <p className="portfolio-card__category">{project.category}</p>
                  <h3 className="portfolio-card__title">{project.title}</h3>
                  <p className="portfolio-card__desc">{project.description}</p>
                </div>
                <div className="portfolio-card__meta">
                  <p className="portfolio-card__year">2026</p>
                  <p className="portfolio-card__live">
                    <ExternalLink size={12} /> Live site
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
