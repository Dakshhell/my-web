import { site } from '../../config/site';

export default function LogoFallback({ animated = true, className = '' }) {
  return (
    <div
      className={`logo-stage ${animated ? 'logo-stage--animated' : 'logo-stage--static'} ${className}`}
      aria-label="CA India — Chartered Accountants"
      role="img"
    >
      <div className="logo-aura" aria-hidden="true" />
      <div className="logo-orbit logo-orbit--one" aria-hidden="true" />
      <div className="logo-orbit logo-orbit--two" aria-hidden="true" />
      <div className="logo-depth-stack">
        <div className="logo-depth logo-depth--deep" aria-hidden="true" />
        <div className="logo-depth logo-depth--gold" aria-hidden="true" />
        <div className="logo-plaque">
          <div className="logo-plaque-shine" aria-hidden="true" />
          <img
            src="/images/ca-india-logo.png"
            alt=""
            width="600"
            height="600"
            loading="eager"
            decoding="async"
            className="logo-plaque-image"
          />
          <span className="logo-plaque-caption">CA INDIA</span>
        </div>
      </div>
      <div className="logo-stage-note">
        <span>{site.category}</span>
        <span className="h-1 w-1 rounded-full bg-gold-400/80" aria-hidden="true" />
        <span>Mukerian, Punjab</span>
      </div>
    </div>
  );
}
