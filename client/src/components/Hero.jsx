import { useState, useEffect } from 'react'
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
} from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown, Download, Sparkles } from 'lucide-react'

const ROLES = [
  'Full Stack Developer',
  'React & Node Expert',
  'UI/UX Enthusiast',
  'Open Source Contributor',
]

const SOCIALS = [
  { icon: Github, href: 'https://github.com/alexcarter', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/alexcarter', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:alex.carter@email.com', label: 'Email' },
]

function useTypewriter(words, typingSpeed = 90, deletingSpeed = 50, pause = 2200) {
  const [displayed, setDisplayed] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIdx]
    let timeout
    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), typingSpeed)
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), deletingSpeed)
    } else {
      setDeleting(false)
      setWordIdx((i) => (i + 1) % words.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, deleting, wordIdx, words, typingSpeed, deletingSpeed, pause])

  return displayed
}

function CodeCard() {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springCfg = { stiffness: 200, damping: 25 }
  const sx = useSpring(rawX, springCfg)
  const sy = useSpring(rawY, springCfg)
  const rotateX = useTransform(sy, [-0.5, 0.5], [12, -12])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-12, 12])

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - r.left) / r.width - 0.5)
    rawY.set((e.clientY - r.top) / r.height - 0.5)
  }
  const handleLeave = () => { rawX.set(0); rawY.set(0) }

  return (
    <div style={{ perspective: 1000 }} className="w-full max-w-sm xl:max-w-md">
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        initial={{ opacity: 0, y: 40, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="floating relative"
      >
        <div className="absolute -inset-[1px] rounded-2xl animated-border-bg opacity-60 blur-[0.5px]" />
        <div className="relative rounded-2xl overflow-hidden shadow-2xl"
          style={{ background: 'rgba(10,15,35,0.92)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5"
            style={{ background: 'rgba(99,102,241,0.06)' }}>
            <span className="w-3 h-3 rounded-full bg-red-500/70" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <span className="w-3 h-3 rounded-full bg-green-500/70" />
            <span className="ml-3 text-xs text-slate-500 font-mono">portfolio.config.js</span>
          </div>
          <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm leading-6 sm:leading-7"
            style={{ transformStyle: 'preserve-3d' }}>
            <div><span className="text-purple-400">const</span> <span className="text-cyan-300">developer</span> <span className="text-white">= {'{'}</span></div>
            <div className="pl-4"><span className="text-blue-300">name</span><span className="text-white">: </span><span className="text-green-300">"Alex Carter"</span><span className="text-white">,</span></div>
            <div className="pl-4"><span className="text-blue-300">role</span><span className="text-white">: </span><span className="text-green-300">"Full Stack Dev"</span><span className="text-white">,</span></div>
            <div className="pl-4"><span className="text-blue-300">stack</span><span className="text-white">: [</span><span className="text-yellow-300">"React"</span><span className="text-white">, </span><span className="text-yellow-300">"Node"</span><span className="text-white">, </span><span className="text-yellow-300">"TS"</span><span className="text-white">],</span></div>
            <div className="pl-4"><span className="text-blue-300">experience</span><span className="text-white">: </span><span className="text-orange-300">3</span><span className="text-white">,</span></div>
            <div className="pl-4 flex items-center gap-2"><span className="text-blue-300">available</span><span className="text-white">: </span><span className="text-green-400">true</span><span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" /></div>
            <div><span className="text-white">{'}'}</span></div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function Particle({ x, y, size, delay, duration }) {
  return (
    <motion.div className="absolute rounded-full pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: 'rgba(99,102,241,0.4)' }}
      animate={{ y: [0, -30, 0], opacity: [0, 0.6, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }} />
  )
}

const PARTICLES = Array.from({ length: 18 }, () => ({
  x: Math.random() * 100, y: Math.random() * 100,
  size: Math.random() * 3 + 1, delay: Math.random() * 4, duration: Math.random() * 4 + 4,
}))

export default function Hero() {
  const role = useTypewriter(ROLES)

  const containerVariants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section id="home"
      className="relative min-h-[100svh] flex items-center justify-center pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden grid-pattern">
      {PARTICLES.map((p, i) => <Particle key={i} {...p} />)}

      <div className="absolute top-1/4 -left-20 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-indigo-600/10 blur-[100px] orb pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full bg-cyan-500/8 blur-[80px] orb pointer-events-none" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-pink-500/5 blur-[120px] orb pointer-events-none" style={{ animationDelay: '1.5s' }} />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Left — centered on mobile, left-aligned on lg+ */}
        <motion.div variants={containerVariants} initial="hidden" animate="show"
          className="flex flex-col items-center text-center lg:items-start lg:text-left">

          <motion.div variants={itemVariants}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full glass-card border border-indigo-500/20 text-xs sm:text-sm text-slate-400 mb-6 sm:mb-8">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
            Open to opportunities
            <Sparkles size={12} className="text-indigo-400 flex-shrink-0" />
          </motion.div>

          <motion.h1 variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.1] mb-4 sm:mb-5">
            Hi, I'm{' '}
            <span className="gradient-text">Alex Carter</span>
          </motion.h1>

          {/* Typewriter — min-height stops layout jump between words */}
          <motion.div variants={itemVariants}
            className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3 mb-4 sm:mb-6"
            style={{ minHeight: '2rem' }}>
            <span className="text-slate-500">&gt;</span>
            <span className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-200">
              {role}
              <span className="ml-0.5 inline-block w-0.5 h-5 sm:h-6 bg-indigo-400 animate-pulse align-middle" />
            </span>
          </motion.div>

          <motion.p variants={itemVariants}
            className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xs sm:max-w-md lg:max-w-lg mb-8 sm:mb-10">
            I craft high-performance web applications with clean code and intuitive UX.
            3+ years turning complex ideas into products that scale to{' '}
            <span className="text-indigo-400 font-medium">100K+ users</span>.
          </motion.p>

          <motion.div variants={itemVariants}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8 sm:mb-10 w-full">
            <a href="#projects"
              className="group relative px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-semibold text-white overflow-hidden text-sm sm:text-base"
              style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}>
              <span className="relative z-10">View My Work</span>
              <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg, #818cf8, #6366f1)' }} />
            </a>
            <a href="#contact"
              className="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-semibold text-slate-300 hover:text-white glass-card hover:border-indigo-500/30 transition-all duration-200 hover:scale-105 active:scale-95 text-sm sm:text-base">
              <Download size={15} />Download CV
            </a>
          </motion.div>

          <motion.div variants={itemVariants}
            className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <motion.a key={label} href={href} aria-label={label}
                whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.95 }}
                className="p-2.5 sm:p-3 rounded-xl glass-card hover:border-indigo-500/30 text-slate-400 hover:text-white transition-colors duration-200">
                <Icon size={18} />
              </motion.a>
            ))}
            <div className="ml-2 h-px w-10 sm:w-16 bg-gradient-to-r from-indigo-500/40 to-transparent" />
            <span className="text-xs text-slate-600 hidden sm:block">Let's connect</span>
          </motion.div>
        </motion.div>

        {/* Right — 3D code card, desktop only */}
        <motion.div className="hidden lg:flex items-center justify-center"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}>
          <CodeCard />
        </motion.div>
      </div>

      <motion.a href="#about" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-600 hover:text-slate-400 transition-colors">
        <span className="text-[10px] sm:text-xs font-medium tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown size={14} />
        </motion.div>
      </motion.a>
    </section>
  )
}
