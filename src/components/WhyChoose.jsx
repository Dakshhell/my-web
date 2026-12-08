const POINTS = [
  'Modern and professional designs.',
  'Mobile-first development.',
  'Affordable pricing.',
  'Smooth user experience.',
  'Dedicated project support.',
  'Creative digital solutions.',
  'Focus on business growth.',
]

export default function WhyChoose() {
  return (
    <section className="bx-section" aria-labelledby="why-heading">
      <div className="bx-container">
        <div className="story">
          <div className="story__left">
            <p className="eyebrow">Why BeastX</p>
            <h2 id="why-heading" className="display-heading">
              Your vision.
              <br />
              Our development.
            </h2>
            <p className="story__copy">
              A premium digital solutions agency based in Mukerian, Punjab, building powerful online
              presences for modern brands across India. Every project is designed and developed
              in-house — no templates, no shortcuts.
            </p>
          </div>

          <div className="story__right">
            <p className="t-eyebrow">The standards we hold</p>
            <div className="story__principles">
              {POINTS.map((point, index) => (
                <div className="principle reveal-up" key={point} style={{ '--reveal-delay': `${index * 45}ms` }}>
                  <span className="principle__index">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="principle__title">{point}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
