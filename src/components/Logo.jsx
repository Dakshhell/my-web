export default function Logo({ className = '' }) {
  return (
    <span className={`bx-logo ${className}`} aria-label="BeastX Digitals">
      <span className="bx-logo__badge">X</span>
      <span className="bx-logo__name">BeastX Digitals</span>
    </span>
  )
}
