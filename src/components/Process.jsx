import { PROCESS } from '../data/process'

export default function Process() {
  return (
    <section id="process" className="bx-section bx-rule" aria-labelledby="process-heading">
      <div className="bx-container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Our working process</p>
            <h2 id="process-heading" className="display-heading">
              From idea to launch.
            </h2>
          </div>
          <p className="section-head__meta">05 steps · one clear path</p>
        </div>

        <div className="process-grid">
          {PROCESS.map((step, index) => (
            <div className="process-step reveal-up" key={step.step} style={{ '--reveal-delay': `${index * 60}ms` }}>
              <span className="process-step__number">{step.step}</span>
              <h3 className="process-step__title">{step.title}</h3>
              <p className="process-step__text">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
