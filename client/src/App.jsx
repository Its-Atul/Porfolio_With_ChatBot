import { useEffect, useRef } from 'react'
import { useScroll, useSpring, motion } from 'framer-motion'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Chatbot from './components/Chatbot'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  const cursorRef = useRef(null)
  useEffect(() => {
    const onMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 192}px, ${e.clientY - 192}px)`
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Ambient cursor glow */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-96 h-96 pointer-events-none z-[9999] rounded-full blur-3xl opacity-[0.06] transition-transform duration-75"
        style={{ background: 'radial-gradient(circle, #6366f1 0%, #06b6d4 50%, transparent 70%)' }}
      />

      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[100] h-[2px] origin-left"
        style={{ scaleX, background: 'linear-gradient(90deg, #6366f1, #06b6d4, #f472b6)' }}
      />

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Chatbot />
    </div>
  )
}
