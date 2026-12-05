import { MotionConfig } from 'framer-motion'
import HeroBackground3D from './components/HeroBackground3D'
import Nav from './components/Nav'
import Cursor from './components/Cursor'
import Hero from './components/Hero'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Ecommerce from './components/Ecommerce'
import Domain from './components/Domain'
import WhyChoose from './components/WhyChoose'
import Process from './components/Process'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HeroBackground3D />
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <Ecommerce />
        <Domain />
        <WhyChoose />
        <Process />
        <Portfolio />
        <Contact />
        <Footer />
      </main>
    </MotionConfig>
  )
}
