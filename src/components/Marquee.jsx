const WORDS = [
  'Website development',
  'E-commerce',
  '3D experiences',
  'Branding',
  'Video editing',
  'Instagram setup',
  'Digital solutions',
]

export default function Marquee() {
  const items = [...WORDS, ...WORDS]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {items.map((word, index) => (
          <span className="marquee__word" key={`${word}-${index}`}>
            {word}
            <span className="marquee__dot" />
          </span>
        ))}
      </div>
    </div>
  )
}
