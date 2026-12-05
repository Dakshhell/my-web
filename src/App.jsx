import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppFloat from './components/layout/WhatsAppFloat';
import BackToTop from './components/layout/BackToTop';
import Hero from './components/sections/Hero';
import TrustBar from './components/sections/TrustBar';
import About from './components/sections/About';
import Services from './components/sections/Services';
import WhyUs from './components/sections/WhyUs';
import Gallery from './components/sections/Gallery';
import Reviews from './components/sections/Reviews';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-full bg-white px-5 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-navy-900 shadow-xl transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <WhyUs />
        <Gallery />
        <Reviews />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFloat />
      <BackToTop />
    </div>
  );
}
