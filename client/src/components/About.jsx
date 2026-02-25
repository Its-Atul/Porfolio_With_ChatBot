import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { MapPin, Briefcase, GraduationCap, Heart } from 'lucide-react'

const FACTS = [
  { icon: MapPin, text: 'San Francisco, CA — open to remote worldwide' },
  { icon: Briefcase, text: '3+ years across startups and enterprise teams' },
  { icon: GraduationCap, text: 'B.S. Computer Science — UC Berkeley, 2021' },
  { icon: Heart, text: 'Open source contributor & junior dev mentor' },
]

const STATS = [
  { value: 3, suffix: '+', label: 'Years Experience', color: '#6366f1', icon: '🚀' },
  { value: 30, suffix: '+', label: 'Projects Shipped', color: '#06b6d4', icon: '📦' },
  { value: 15, suffix: '+', label: 'Happy Clients', color: '#f472b6', icon: '🤝' },
  { value: 100, suffix: 'K+', label: 'Users Served', color: '#a78bfa', icon: '👥' },
]

function Counter({ target, suffix, inView }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
    let start = 0
    const steps = 60
    const increment = target / steps
    const interval = 1800 / steps
    const timer = setInterval(() => {
      start += increment
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.ceil(start))
    }, interval)
    return () => clearInterval(timer)
  }, [inView, target])
  return <span>{count}{suffix}</span>
}

function StatCard({ stat, index, inView }) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springCfg = { stiffness: 300, damping: 30 }
  const sx = useSpring(rawX, springCfg)
  const sy = useSpring(rawY, springCfg)
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8])
  // ── fix: pass MotionValue directly — never interpolate into template literal ──
  const filterMV = useTransform(sx, [-0.5, 0.5], ['brightness(0.92)', 'brightness(1.08)'])

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - r.left) / r.width - 0.5)
    rawY.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { rawX.set(0); rawY.set(0) }

  return (
    <div style={{ perspective: 800 }}>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d', filter: filterMV }}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="glass-card rounded-2xl p-4 sm:p-6 text-center cursor-default"
        whileHover={{ boxShadow: `0 0 40px ${stat.color}20` }}
      >
        <div className="text-xl sm:text-2xl mb-1.5 sm:mb-2">{stat.icon}</div>
        <div className="text-3xl sm:text-4xl font-bold mb-1"
          style={{ color: stat.color, textShadow: `0 0 20px ${stat.color}60` }}>
          <Counter target={stat.value} suffix={stat.suffix} inView={inView} />
        </div>
        <div className="text-slate-400 text-xs sm:text-sm">{stat.label}</div>
      </motion.div>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="absolute top-0 right-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full bg-indigo-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }} className="text-center mb-10 sm:mb-14 lg:mb-20">
          <p className="text-indigo-400 font-medium text-xs uppercase tracking-[0.2em] mb-3">About Me</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Who I <span className="gradient-text">Am</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-20 items-start">
          {/* Left — bio */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-4 sm:mb-5">
              I'm a passionate <span className="text-indigo-400 font-medium">Full Stack Developer</span> who loves
              turning complex problems into elegant, user-friendly solutions. With 3+ years building
              across startups and enterprise teams, I've shipped everything from MVPs to systems
              handling <span className="text-cyan-400 font-medium">100K+ daily users</span>.
            </p>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 sm:mb-10">
              I believe in clean code, deep documentation, and continuous learning. When not coding,
              I contribute to open source and mentor junior developers breaking into the field.
            </p>

            <div className="space-y-2.5 sm:space-y-3">
              {FACTS.map(({ icon: Icon, text }, i) => (
                <motion.div key={text} initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex items-center gap-3">
                  <div className="p-2 sm:p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/15 flex-shrink-0">
                    <Icon size={14} className="text-indigo-400" />
                  </div>
                  <span className="text-slate-300 text-sm sm:text-base">{text}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-7 sm:mt-8">
              {['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'AWS'].map((t) => (
                <span key={t}
                  className="px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/20">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right — 2×2 stat cards */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {STATS.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
