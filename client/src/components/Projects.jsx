import { useRef, useState } from 'react'
import {
  motion, useInView, useMotionValue, useTransform, useSpring, AnimatePresence,
} from 'framer-motion'
import { Github, ExternalLink, Star } from 'lucide-react'

const PROJECTS = [
  {
    title: 'ShopSphere', tagline: 'E-Commerce Platform',
    description: 'Full-featured online store with real-time inventory management, Stripe payment processing, and a powerful admin dashboard. Serving 10K+ customers.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redis', 'JWT'],
    github: 'https://github.com/alexcarter/shopsphere', demo: '#', featured: true,
    color: '#6366f1', metrics: ['10K+ customers', '99.9% uptime', '<200ms API'],
  },
  {
    title: 'TaskFlow', tagline: 'Project Management Tool',
    description: 'Collaborative task board with real-time drag-and-drop, team chat, file uploads, and an analytics dashboard powered by Socket.io.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Socket.io'],
    github: 'https://github.com/alexcarter/taskflow', demo: '#', featured: true,
    color: '#06b6d4', metrics: ['Real-time sync', 'Drag-and-drop', 'File storage'],
  },
  {
    title: 'DevBlog', tagline: 'Blogging Platform',
    description: 'Developer-focused blog platform with a rich markdown editor, syntax highlighting, tag system, newsletter integration, and full SEO optimization.',
    tech: ['React', 'Node.js', 'MongoDB', 'Markdown', 'Redis'],
    github: 'https://github.com/alexcarter/devblog', demo: '#', featured: false,
    color: '#f472b6', metrics: ['MDX editor', 'SEO optimized', 'RSS feed'],
  },
  {
    title: 'WeatherNow', tagline: 'Weather Dashboard',
    description: 'Beautiful weather dashboard with 7-day forecast, hourly trend charts, global location search, and dark/light theme support.',
    tech: ['React', 'Chart.js', 'OpenWeather API', 'Tailwind'],
    github: 'https://github.com/alexcarter/weathernow', demo: '#', featured: false,
    color: '#a78bfa', metrics: ['7-day forecast', 'Interactive charts', 'Global search'],
  },
]

function ProjectCard({ project, index, inView }) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springCfg = { stiffness: 300, damping: 30 }
  const sx = useSpring(rawX, springCfg)
  const sy = useSpring(rawY, springCfg)
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6])
  const glowX = useTransform(sx, [-0.5, 0.5], ['0%', '100%'])
  const glowY = useTransform(sy, [-0.5, 0.5], ['0%', '100%'])
  const [hovered, setHovered] = useState(false)

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - r.left) / r.width - 0.5)
    rawY.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { rawX.set(0); rawY.set(0); setHovered(false) }

  return (
    <div style={{ perspective: 1000 }}>
      <motion.article
        initial={{ opacity: 0, y: 50 }} animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={onMove} onMouseLeave={onLeave} onMouseEnter={() => setHovered(true)}
        className="glass-card rounded-2xl overflow-hidden flex flex-col cursor-default relative h-full"
      >
        {/* Mouse spotlight */}
        <motion.div className="absolute inset-0 pointer-events-none rounded-2xl transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(circle at ${glowX} ${glowY}, ${project.color}15, transparent 60%)`,
          }} />

        {project.featured && (
          <div className="absolute top-3 sm:top-4 right-3 sm:right-4 flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-full text-xs font-semibold z-10"
            style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}30` }}>
            <Star size={9} fill="currentColor" />Featured
          </div>
        )}

        {/* Top color stripe */}
        <div className="h-1 sm:h-1.5 w-full flex-shrink-0"
          style={{ background: `linear-gradient(90deg, ${project.color}80, ${project.color}20)` }} />

        <div className="p-4 sm:p-5 lg:p-6 flex flex-col flex-1"
          style={{ transform: 'translateZ(20px)', transformStyle: 'preserve-3d' }}>
          {/* Title row */}
          <div className="flex items-start justify-between mb-2.5 sm:mb-3">
            <div>
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-white">{project.title}</h3>
              <p className="text-xs sm:text-sm mt-0.5" style={{ color: project.color }}>{project.tagline}</p>
            </div>
            <AnimatePresence>
              {hovered && (
                <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                  className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                  <a href={project.github} className="p-1.5 sm:p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors" onClick={(e) => e.stopPropagation()}>
                    <Github size={14} />
                  </a>
                  <a href={project.demo} className="p-1.5 sm:p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors" onClick={(e) => e.stopPropagation()}>
                    <ExternalLink size={14} />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

          {/* Metrics */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
            {project.metrics.map((m) => (
              <span key={m} className="text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg font-medium"
                style={{ background: `${project.color}12`, color: `${project.color}cc`, border: `1px solid ${project.color}20` }}>
                ✓ {m}
              </span>
            ))}
          </div>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-3 sm:pt-4 border-t border-white/5">
            {project.tech.map((t) => (
              <span key={t} className="text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-slate-500 bg-white/3 border border-white/8">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-cyan-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }} className="text-center mb-10 sm:mb-14 lg:mb-16">
          <p className="text-indigo-400 font-medium text-xs uppercase tracking-[0.2em] mb-3">Projects</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Things I've <span className="gradient-text">Built</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 sm:mt-4 max-w-lg mx-auto">
            A selection of real-world projects — hover to explore, click to dig in.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} inView={inView} />
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }} className="text-center mt-10 sm:mt-12">
          <a href="https://github.com/alexcarter"
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-medium text-slate-400 hover:text-white glass-card hover:border-indigo-500/30 transition-all duration-200 hover:scale-105 text-sm sm:text-base">
            <Github size={15} />View all projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
