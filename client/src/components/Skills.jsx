import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SKILL_GROUPS = [
  {
    category: 'Frontend', emoji: '🎨', color: '#6366f1',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 85 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Framer Motion', level: 78 },
    ],
  },
  {
    category: 'Backend', emoji: '⚙️', color: '#06b6d4',
    skills: [
      { name: 'Node.js / Express', level: 92 },
      { name: 'Python / FastAPI', level: 75 },
      { name: 'REST APIs / GraphQL', level: 88 },
      { name: 'Authentication & Security', level: 85 },
    ],
  },
  {
    category: 'Database', emoji: '🗄️', color: '#f472b6',
    skills: [
      { name: 'MongoDB', level: 88 },
      { name: 'PostgreSQL', level: 82 },
      { name: 'Redis (caching)', level: 72 },
      { name: 'Prisma ORM', level: 80 },
    ],
  },
  {
    category: 'DevOps & Cloud', emoji: '☁️', color: '#a78bfa',
    skills: [
      { name: 'Docker / Kubernetes', level: 70 },
      { name: 'AWS (EC2, S3, Lambda)', level: 76 },
      { name: 'GitHub Actions / CI-CD', level: 82 },
      { name: 'Git & Version Control', level: 96 },
    ],
  },
]

function SkillBar({ name, level, color, delay, inView }) {
  return (
    <div className="mb-3.5 last:mb-0">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs sm:text-sm text-slate-300 font-medium">{name}</span>
        <motion.span className="text-xs font-semibold" style={{ color }}
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.6 }}>
          {level}%
        </motion.span>
      </div>
      <div className="relative h-1.5 rounded-full overflow-hidden bg-white/5">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
        <motion.div className="h-full rounded-full relative overflow-hidden"
          initial={{ width: 0 }} animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
          style={{ background: `linear-gradient(90deg, ${color}aa, ${color})` }}>
          <motion.div className="absolute inset-0"
            style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)', backgroundSize: '200% 100%' }}
            animate={{ backgroundPosition: ['200% 0%', '-200% 0%'] }}
            transition={{ duration: 2, delay: delay + 1, repeat: Infinity, repeatDelay: 3 }} />
        </motion.div>
      </div>
    </div>
  )
}

function SkillCard({ group, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card rounded-2xl p-4 sm:p-6 transition-all duration-300 group"
      whileHover={{ y: -4 }}
      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 0 1px ${group.color}30, 0 20px 40px ${group.color}10` }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none' }}
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-base sm:text-lg flex-shrink-0"
          style={{ background: `${group.color}15`, border: `1px solid ${group.color}25` }}>
          {group.emoji}
        </div>
        <div>
          <h3 className="font-bold text-white text-sm sm:text-base">{group.category}</h3>
          <div className="h-0.5 w-8 rounded-full mt-1 transition-all duration-500 group-hover:w-16"
            style={{ background: group.color }} />
        </div>
      </div>
      {group.skills.map((skill, si) => (
        <SkillBar key={skill.name} {...skill} color={group.color}
          delay={0.3 + index * 0.1 + si * 0.1} inView={inView} />
      ))}
    </motion.div>
  )
}

const ALL_TECH = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'Python',
  'FastAPI', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker', 'AWS',
  'GraphQL', 'Prisma', 'Socket.io', 'Stripe', 'Tailwind', 'Git',
]

function Marquee() {
  const doubled = [...ALL_TECH, ...ALL_TECH]
  return (
    <div className="relative overflow-hidden mt-10 sm:mt-14">
      <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 z-10 bg-gradient-to-r from-[#020817] to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 z-10 bg-gradient-to-l from-[#020817] to-transparent pointer-events-none" />
      <motion.div className="flex gap-2 sm:gap-3 w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}>
        {doubled.map((tech, i) => (
          <span key={i}
            className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-medium text-slate-400 border border-white/8 bg-white/3 whitespace-nowrap hover:text-white hover:border-indigo-500/30 transition-colors cursor-default">
            {tech}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }} className="text-center mb-10 sm:mb-14 lg:mb-16">
          <p className="text-indigo-400 font-medium text-xs uppercase tracking-[0.2em] mb-3">Skills</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            What I <span className="gradient-text">Work With</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 sm:mt-4 max-w-lg mx-auto">
            A curated stack built for performance, scalability, and developer happiness.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
          {SKILL_GROUPS.map((group, i) => (
            <SkillCard key={group.category} group={group} index={i} inView={inView} />
          ))}
        </div>

        <Marquee />
      </div>
    </section>
  )
}
