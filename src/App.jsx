import { useEffect } from 'react'
import Lenis from 'lenis'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Portrait from './components/Portrait'
import Work from './components/Work/Work'
import Services from './components/Services'
import Visuals from './components/Visuals'
import Process from './components/Process'
import Technology from './components/Technology'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    // Initialize Lenis smooth scrolling if prefers-reduced-motion is false
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    
    if (!prefersReducedMotion) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
      })

      function raf(time) {
        lenis.raf(time)
        requestAnimationFrame(raf)
      }

      requestAnimationFrame(raf)

      return () => {
        lenis.destroy()
      }
    }
  }, [])

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Portrait />
        <Work />
        <Services />
        <Visuals />
        <Process />
        <Technology />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
