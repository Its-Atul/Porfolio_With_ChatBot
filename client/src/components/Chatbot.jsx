import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, Minimize2, Trash2, RotateCcw } from 'lucide-react'
import axios from 'axios'
import ReactMarkdown from 'react-markdown'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const SUGGESTIONS = [
  "What projects has Alex built?",
  "What are Alex's core skills?",
  "Is Alex available for hire?",
  "What's Alex's experience?",
  "How can I contact Alex?",
]

const INITIAL_MESSAGE = {
  role: 'assistant',
  content: "Hi there! 👋 I'm Alex's AI assistant. Ask me anything about Alex's skills, projects, work experience, or how to get in touch. I'm here to help!",
  id: 'init',
}

function TypingIndicator() {
  return (
    <div className="flex gap-2 items-start">
      <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-xl bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
        <Bot size={12} className="text-cyan-400" />
      </div>
      <div className="bg-white/5 border border-white/8 rounded-2xl rounded-tl-sm px-3.5 py-2.5">
        <span className="typing-dot text-slate-400 text-base">●</span>
        <span className="typing-dot text-slate-400 text-base mx-0.5">●</span>
        <span className="typing-dot text-slate-400 text-base">●</span>
      </div>
    </div>
  )
}

function MessageBubble({ msg }) {
  const isUser = msg.role === 'user'
  return (
    <div className={`flex gap-2 items-start message-animate ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-xl flex-shrink-0 flex items-center justify-center ${isUser ? 'bg-indigo-600/30' : 'bg-cyan-500/20'}`}>
        {isUser ? <User size={12} className="text-indigo-400" /> : <Bot size={12} className="text-cyan-400" />}
      </div>
      <div className={`max-w-[84%] rounded-2xl px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm leading-relaxed ${
        isUser ? 'bg-indigo-600/80 text-white rounded-tr-sm' : 'bg-white/5 text-slate-200 rounded-tl-sm border border-white/8'
      }`}>
        {isUser ? (
          <span>{msg.content}</span>
        ) : (
          <ReactMarkdown components={{
            p: ({ children }) => <p className="mb-1 last:mb-0">{children}</p>,
            ul: ({ children }) => <ul className="list-disc list-inside space-y-0.5 mt-1 mb-1">{children}</ul>,
            ol: ({ children }) => <ol className="list-decimal list-inside space-y-0.5 mt-1 mb-1">{children}</ol>,
            li: ({ children }) => <li className="text-slate-300 text-xs">{children}</li>,
            strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
            em: ({ children }) => <em className="text-slate-300 italic">{children}</em>,
            code: ({ inline, children }) =>
              inline ? (
                <code className="bg-white/10 px-1.5 py-0.5 rounded text-cyan-300 text-xs font-mono">{children}</code>
              ) : (
                <pre className="bg-black/30 rounded-lg p-2.5 mt-2 overflow-x-auto">
                  <code className="text-cyan-300 text-xs font-mono">{children}</code>
                </pre>
              ),
            a: ({ href, children }) => (
              <a href={href} className="text-indigo-400 hover:text-indigo-300 underline underline-offset-2" target="_blank" rel="noreferrer">{children}</a>
            ),
            h3: ({ children }) => <h3 className="font-bold text-white mt-2 mb-1">{children}</h3>,
          }}>
            {msg.content}
          </ReactMarkdown>
        )}
      </div>
    </div>
  )
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 350)
  }, [open])

  const sendMessage = useCallback(async (text) => {
    const content = (text || input).trim()
    if (!content || loading) return
    setInput('')
    setError(null)
    const userMsg = { role: 'user', content, id: Date.now() }
    const history = [...messages, userMsg]
    setMessages(history)
    setLoading(true)
    const apiMessages = history.map(({ role, content }) => ({ role, content }))
    try {
      const { data } = await axios.post(`${API_URL}/api/chat`, { messages: apiMessages })
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply, id: Date.now() }])
    } catch (err) {
      setError("Couldn't reach the server. Make sure it's running on port 5000.")
      setMessages((prev) => [...prev, { role: 'assistant', content: "I'm having trouble connecting right now. Please try again in a moment.", id: Date.now() }])
    } finally {
      setLoading(false)
    }
  }, [input, loading, messages])

  const clearChat = () => { setMessages([INITIAL_MESSAGE]); setError(null) }
  const showSuggestions = messages.length <= 1

  return (
    <>
      {/* FAB button — safe-area aware inset for mobile */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-2xl"
        style={{ background: 'linear-gradient(135deg, #6366f1, #06b6d4)' }}
        aria-label="Toggle chat">
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X size={20} className="text-white" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <MessageCircle size={20} className="text-white" />
            </motion.div>
          )}
        </AnimatePresence>
        {!open && (
          <motion.span animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-1 -right-1 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-green-400 border-2 border-slate-900" />
        )}
      </motion.button>

      {/* Chat panel — full-width below sm, fixed width on sm+ */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed z-50 flex flex-col rounded-2xl overflow-hidden shadow-2xl"
            style={{
              /* mobile: stretch edge to edge with margin; sm+: fixed width anchored bottom-right */
              bottom: 'calc(3.5rem + 1.5rem)',
              right: '1rem',
              left: '1rem',
              maxHeight: 'calc(100vh - 6rem)',
              /* sm+ overrides below via inline media approach — use clamp */
            }}
          >
            {/* Override for sm+ screens with inline style (media queries can't go in JSX inline style,
                so we use a wrapper div with Tailwind for width, but keep the motion.div for animation) */}
            <div
              className="flex flex-col rounded-2xl overflow-hidden w-full sm:w-[360px] sm:ml-auto"
              style={{
                height: 'min(520px, 80vh)',
                background: 'rgba(6, 10, 28, 0.97)',
                border: '1px solid rgba(99, 102, 241, 0.22)',
                backdropFilter: 'blur(24px)',
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-3.5 sm:px-4 py-3 sm:py-3.5 border-b border-white/5 flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(6,182,212,0.06))' }}>
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="relative">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
                      <Bot size={15} className="text-white" />
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-slate-900" />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-xs sm:text-sm">Alex's AI Assistant</p>
                    <p className="text-xs text-slate-400">Powered by Claude</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {messages.length > 1 && (
                    <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                      onClick={clearChat} className="p-1.5 sm:p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors" title="Clear chat">
                      <Trash2 size={13} />
                    </motion.button>
                  )}
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    onClick={() => setOpen(false)} className="p-1.5 sm:p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors">
                    <Minimize2 size={13} />
                  </motion.button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-3 sm:py-4 space-y-3 sm:space-y-4">
                {messages.map((msg) => <MessageBubble key={msg.id} msg={msg} />)}
                {loading && <TypingIndicator />}
                {error && (
                  <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2">
                    <RotateCcw size={11} />{error}
                  </motion.div>
                )}
                <div ref={bottomRef} />
              </div>

              {/* Suggestion chips */}
              <AnimatePresence>
                {showSuggestions && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                    className="px-3 sm:px-4 pb-2 overflow-hidden flex-shrink-0">
                    <p className="text-xs text-slate-600 mb-1.5 sm:mb-2">Suggested questions:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {SUGGESTIONS.map((s) => (
                        <motion.button key={s} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                          onClick={() => sendMessage(s)}
                          className="text-xs px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg glass-card hover:border-indigo-500/30 text-slate-400 hover:text-white transition-all duration-150">
                          {s}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Input */}
              <div className="px-2.5 sm:px-3 pb-2.5 sm:pb-3 pt-2 border-t border-white/5 flex-shrink-0">
                <div className="flex gap-2 items-center">
                  <input ref={inputRef} value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
                    placeholder="Ask about Alex..." disabled={loading}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/40 transition-colors disabled:opacity-50" />
                  <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
                    onClick={() => sendMessage()} disabled={!input.trim() || loading}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}>
                    <Send size={13} className="text-white" />
                  </motion.button>
                </div>
                <p className="text-center text-xs text-slate-700 mt-1.5 sm:mt-2">
                  Powered by Claude · Ask about Alex's portfolio
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
