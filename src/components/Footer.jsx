import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40 backdrop-blur-sm pt-14 pb-10">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 sm:gap-10 mb-12">
          <div className="col-span-2 md:col-span-2">
            <Logo className="mb-4" />
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Premium digital solutions agency based in Mukerian, Punjab, building powerful online presences for modern brands across India.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-300">Services</h4>
            <ul className="space-y-1 text-sm text-gray-500">
              <li><a href="#services" className="inline-block py-1 hover:text-white transition">Website Development</a></li>
              <li><a href="#services" className="inline-block py-1 hover:text-white transition">E-commerce</a></li>
              <li><a href="#services" className="inline-block py-1 hover:text-white transition">3D Development</a></li>
              <li><a href="#services" className="inline-block py-1 hover:text-white transition">Branding</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-300">Quick Links</h4>
            <ul className="space-y-1 text-sm text-gray-500">
              <li><a href="#pricing" className="inline-block py-1 hover:text-white transition">Pricing</a></li>
              <li><a href="#portfolio" className="inline-block py-1 hover:text-white transition">Portfolio</a></li>
              <li><a href="#process" className="inline-block py-1 hover:text-white transition">Process</a></li>
              <li><a href="#contact" className="inline-block py-1 hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-300">Connect</h4>
            <ul className="space-y-1 text-sm text-gray-500">
              <li><a href="https://wa.me/919501341973" target="_blank" rel="noopener noreferrer" className="inline-block py-1 hover:text-white transition">WhatsApp</a></li>
              <li><a href="mailto:sharedaksh20@gmail.com" className="inline-block py-1 hover:text-white transition">Email</a></li>
              <li><a href="https://www.instagram.com/daksh_salaria_3?dmpr=bTU1d3ZuYjJkd2Nv" target="_blank" rel="noopener noreferrer" className="inline-block py-1 hover:text-white transition">Instagram</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4 text-xs text-gray-600 text-center md:text-left">
          <div className="flex items-center justify-center gap-2">
            <span className="text-gold text-xs font-bold">BEASTX DIGITALS</span>
            <span className="opacity-60">— Powered by SherX</span>
          </div>
          <div className="flex items-center justify-center gap-2 opacity-60">
            <span>Founded &amp; Developed by Beast Brothers.</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 opacity-60">
            <span>Copyright © 2026 BeastX Digitals.</span>
            <span>All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
