import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Mail, MapPin, Linkedin, Github, Send, CheckCircle, Loader2 } from 'lucide-react'

const INFO = [
  { icon: Mail, label: 'Email', value: 'alex.carter@email.com', href: 'mailto:alex.carter@email.com', color: '#6366f1' },
  { icon: MapPin, label: 'Location', value: 'San Francisco, CA — Remote OK', href: null, color: '#06b6d4' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/alexcarter', href: 'https://linkedin.com/in/alexcarter', color: '#0077b5' },
  { icon: Github, label: 'GitHub', value: 'github.com/alexcarter', href: 'https://github.com/alexcarter', color: '#f472b6' },
]

function InputField({ label, type = 'text', value, onChange, placeholder, required }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-1.5">{label}</label>
      <div className={`relative rounded-xl transition-all duration-300 ${focused ? 'shadow-lg' : ''}`}>
        {focused && (
          <div className="absolute -inset-[1px] rounded-xl opacity-50"
            style={{ background: 'linear-gradient(135deg, #6366f1, #06b6d4)' }} />
        )}
        <input type={type} required={required} value={value} onChange={onChange}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} placeholder={placeholder}
          className="relative w-full bg-white/5 border border-white/10 rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-white text-sm placeholder-slate-600 focus:outline-none transition-colors z-10" />
      </div>
    </div>
  )
}

function TextAreaField({ label, value, onChange, placeholder, rows = 4, required }) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <label className="block text-xs sm:text-sm font-medium text-slate-400 mb-1.5">{label}</label>
      <div className={`relative rounded-xl transition-all duration-300 ${focused ? 'shadow-lg' : ''}`}>
        {focused && (
          <div className="absolute -inset-[1px] rounded-xl opacity-50"
            style={{ background: 'linear-gradient(135deg, #6366f1, #06b6d4)' }} />
        )}
        <textarea required={required} rows={rows} value={value} onChange={onChange}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} placeholder={placeholder}
          className="relative w-full bg-white/5 border border-white/10 rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-white text-sm placeholder-slate-600 focus:outline-none resize-none transition-colors z-10" />
      </div>
    </div>
  )
}

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => setStatus('success'), 1400)
  }
  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }} className="text-center mb-10 sm:mb-14 lg:mb-16">
          <p className="text-indigo-400 font-medium text-xs uppercase tracking-[0.2em] mb-3">Contact</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Let's Work <span className="gradient-text">Together</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 sm:mt-4 max-w-lg mx-auto">
            Have a project in mind, a role to fill, or just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-14 items-start">
          {/* Left — info */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
              I'm currently{' '}
              <span className="text-green-400 font-semibold">available for new opportunities</span>
              {' '}— whether that's a full-time role, freelance project, or exciting collaboration.
              Let's build something great together.
            </p>

            <div className="space-y-2.5 sm:space-y-3">
              {INFO.map(({ icon: Icon, label, value, href, color }, i) => (
                <motion.div key={label}
                  initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="flex items-center gap-3 sm:gap-4 glass-card rounded-xl sm:rounded-2xl p-3 sm:p-4 group transition-all duration-300"
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 0 1px ${color}25, 0 10px 30px ${color}08` }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '' }}>
                  <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                    style={{ background: `${color}15`, border: `1px solid ${color}20` }}>
                    <Icon size={16} style={{ color }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 uppercase tracking-wide mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-slate-300 hover:text-white transition-colors text-xs sm:text-sm font-medium truncate block">
                        {value}
                      </a>
                    ) : (
                      <p className="text-slate-300 text-xs sm:text-sm font-medium truncate">{value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="mt-5 sm:mt-6 flex items-center gap-3 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border border-green-500/20 bg-green-500/5">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
              <p className="text-xs sm:text-sm text-green-300">
                <span className="font-semibold">Available now</span> — typically responds within 24 hours.
              </p>
            </motion.div>
          </motion.div>

          {/* Right — form */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div key="success" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                  className="glass-card rounded-2xl p-8 sm:p-12 text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}>
                    <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
                  </motion.div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">Message Sent!</h3>
                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                    Thanks for reaching out, {form.name || 'friend'}! I'll get back to you within 24 hours.
                  </p>
                  <button onClick={() => { setStatus('idle'); setForm({ name: '', email: '', subject: '', message: '' }) }}
                    className="mt-5 sm:mt-6 text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
                    Send another message →
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit}
                  className="glass-card rounded-2xl p-5 sm:p-6 lg:p-7 space-y-4 sm:space-y-5">
                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                    <InputField label="Name" value={form.name} onChange={update('name')} placeholder="Your name" required />
                    <InputField label="Email" type="email" value={form.email} onChange={update('email')} placeholder="your@email.com" required />
                  </div>
                  <InputField label="Subject" value={form.subject} onChange={update('subject')} placeholder="What's this about?" required />
                  <TextAreaField label="Message" value={form.message} onChange={update('message')}
                    placeholder="Tell me about your project or opportunity..." rows={5} required />
                  <motion.button type="submit" disabled={status === 'loading'}
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="w-full py-3 sm:py-3.5 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed text-sm sm:text-base"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}>
                    {status === 'loading' ? (
                      <><Loader2 size={16} className="animate-spin" />Sending...</>
                    ) : (
                      <><Send size={15} />Send Message</>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-16 sm:mt-20 lg:mt-24 pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-slate-600 text-xs sm:text-sm text-center">
          <p>© {new Date().getFullYear()} Alex Carter. All rights reserved.</p>
          <p>Built with React + Tailwind + Claude AI ✦</p>
        </motion.div>
      </div>
    </section>
  )
}
