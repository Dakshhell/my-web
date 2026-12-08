import Logo from './Logo'
import { NAV_LINKS } from '../data/nav'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="bx-container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo />
            <p className="footer__signature">BEASTX</p>
            <p className="footer__tagline">Web design · Development · Digital experiences</p>
            <p className="t-body" style={{ marginTop: '1.5rem', maxWidth: '26rem' }}>
              Premium digital solutions agency based in Mukerian, Punjab, building powerful online
              presences for modern brands across India.
            </p>
          </div>

          <div className="footer__social">
            <p className="t-eyebrow" style={{ marginBottom: '1rem' }}>
              Connect
            </p>
            <a
              className="footer__social-link"
              href="https://wa.me/919501341973"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a className="footer__social-link" href="mailto:sharedaksh20@gmail.com">
              Email
            </a>
            <a
              className="footer__social-link"
              href="https://www.instagram.com/daksh_salaria_3?dmpr=bTU1d3ZuYjJkd2Nv"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a className="footer__social-link" href="#pricing">
              Pricing
            </a>
          </div>

          <div className="footer__legal">
            <p className="t-eyebrow" style={{ marginBottom: '1rem' }}>
              Explore
            </p>
            {NAV_LINKS.slice(1).map((link) => (
              <a className="footer__social-link" key={link.name} href={link.href}>
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <span>BeastX Digitals — Powered by SherX</span>
          <span>Founded &amp; developed by Beast Brothers</span>
          <span>© 2026 BeastX Digitals. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
