import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, Calendar, TrendingUp } from 'lucide-react'

const EXPERIENCES = [
  {
    role: 'Senior Full Stack Developer', company: 'TechCorp Inc.',
    period: '2023 – Present', type: 'Full-time', color: '#6366f1',
    bullets: [
      'Led architecture of microservices platform serving 100K+ daily active users',
      'Reduced API response time by 40% through Redis caching and PostgreSQL query optimization',
      'Established code review standards and mentored 3 junior developers',
      'Shipped 12 major feature releases with zero-downtime deployments',
    ],
    tags: ['React', 'Node.js', 'AWS', 'Redis', 'PostgreSQL'],
  },
  {
    role: 'Full Stack Developer', company: 'StartupXYZ',
    period: '2022 – 2023', type: 'Full-time', color: '#06b6d4',
    bullets: [
      'Built the entire product MVP from scratch — grew from 0 to 10K users in 6 months',
      'Implemented real-time collaboration features with Socket.io and WebSockets',
      'Shipped 2 major product versions with continuous A/B testing',
      'Integrated Stripe payments and reduced checkout abandonment by 25%',
    ],
    tags: ['Next.js', 'TypeScript', 'Socket.io', 'Stripe', 'MongoDB'],
  },
  {
    role: 'Junior Developer', company: 'WebAgency',
    period: '2021 – 2022', type: 'Full-time', color: '#f472b6',
    bullets: [
      'Delivered 15+ client websites across e-commerce, healthcare, and SaaS verticals',
      'Optimized Lighthouse performance scores from avg 45 → 90+',
      'Collaborated with designers to implement pixel-perfect, accessible UIs',
      'Wrote automated test suites that caught 30% more bugs pre-production',
    ],
    tags: ['React', 'JavaScript', 'CSS', 'WordPress', 'Figma'],
  },
]

function ExperienceCard({ exp, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-9 sm:pl-12 md:pl-14"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-5 sm:top-6">
        <motion.div
          initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: index * 0.15 + 0.2, type: 'spring', stiffness: 300 }}
          className="w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-slate-900 z-10"
          style={{ background: exp.color, boxShadow: `0 0 0 3px ${exp.color}20, 0 0 14px ${exp.color}50` }} />
      </div>

      {/* Card */}
      <motion.div
        className="glass-card rounded-2xl p-4 sm:p-5 lg:p-6 mb-6 sm:mb-8 group"
        whileHover={{ y: -2 }}
        onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 0 1px ${exp.color}25, 0 20px 40px ${exp.color}08` }}
        onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '' }}
      >
        {/* Header — wraps naturally on mobile */}
        <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div>
            <h3 className="text-sm sm:text-base lg:text-lg font-bold text-white leading-tight">{exp.role}</h3>
            <div className="flex items-center gap-1.5 mt-1">
              <Briefcase size={12} className="text-slate-500 flex-shrink-0" />
              <span className="font-semibold text-xs sm:text-sm" style={{ color: exp.color }}>{exp.company}</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 glass-card px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full">
              <Calendar size={10} className="flex-shrink-0" />{exp.period}
            </div>
            <span className="text-xs text-slate-600">{exp.type}</span>
          </div>
        </div>

        {/* Bullet points */}
        <ul className="space-y-2 sm:space-y-2.5 mb-4 sm:mb-5">
          {exp.bullets.map((bullet, bi) => (
            <motion.li key={bi}
              initial={{ opacity: 0, x: -10 }} animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.15 + 0.3 + bi * 0.06 }}
              className="flex items-start gap-2 text-xs sm:text-sm text-slate-400">
              <TrendingUp size={12} className="mt-0.5 flex-shrink-0" style={{ color: exp.color }} />
              {bullet}
            </motion.li>
          ))}
        </ul>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-3 sm:pt-4 border-t border-white/5">
          {exp.tags.map((tag) => (
            <span key={tag} className="text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-medium"
              style={{ background: `${exp.color}12`, color: `${exp.color}cc`, border: `1px solid ${exp.color}20` }}>
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full bg-pink-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }} className="text-center mb-10 sm:mb-14 lg:mb-16">
          <p className="text-indigo-400 font-medium text-xs uppercase tracking-[0.2em] mb-3">Experience</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Work <span className="gradient-text">History</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 sm:mt-4">
            3+ years of shipping production software at scale.
          </p>
        </motion.div>

        <div className="relative">
          {/* Animated vertical timeline line */}
          <motion.div
            initial={{ scaleY: 0 }} animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-[7px] sm:left-[8px] top-5 sm:top-6 bottom-8 w-px origin-top"
            style={{ background: 'linear-gradient(to bottom, #6366f1, #06b6d4, #f472b6, transparent)' }} />

          {EXPERIENCES.map((exp, i) => (
            <ExperienceCard key={exp.company} exp={exp} index={i} inView={inView} />
          ))}
        </div>

        {/* Education */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-2 glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3 sm:gap-4 border-indigo-500/20">
          <div className="text-xl sm:text-2xl flex-shrink-0">🎓</div>
          <div className="min-w-0">
            <p className="font-bold text-white text-sm sm:text-base">B.S. Computer Science</p>
            <p className="text-slate-400 text-xs sm:text-sm">UC Berkeley · Class of 2021</p>
          </div>
          <div className="ml-auto flex-shrink-0">
            <span className="text-xs text-slate-500 glass-card px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full whitespace-nowrap">2017 – 2021</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
