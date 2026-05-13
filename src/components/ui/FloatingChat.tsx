import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'

interface Message {
  from: 'user' | 'bot'
  text: string
}

const RESPONSES: Record<string, string> = {
  default: "Thanks for reaching out! Lyca isn't available right now, but feel free to send an email at lycaubay28@gmail.com and she'll get back to you soon.",
  hi: "Hey there! 👋 How can I help you today?",
  hello: "Hey there! 👋 How can I help you today?",
  project: "Lyca would love to collaborate! Check out her recent projects above, or send an email to discuss further.",
  hire: "Lyca is open to new opportunities! Reach out at lycaubay28@gmail.com and let's chat.",
  contact: "You can reach Lyca at lycaubay28@gmail.com or use the 'Send Email' button at the top of the page.",
  experience: "Lyca is a software developer based in Panabo City, Philippines. Check out the Experience section for the full timeline!",
}

function getResponse(input: string): string {
  const lower = input.toLowerCase()
  for (const [key, value] of Object.entries(RESPONSES)) {
    if (key !== 'default' && lower.includes(key)) return value
  }
  return RESPONSES.default
}

export default function FloatingChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { from: 'bot', text: "Hi! I'm Lyca's assistant. Ask me anything 👋" },
  ])
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  function send() {
    const text = input.trim()
    if (!text) return
    const next: Message[] = [...messages, { from: 'user', text }]
    setMessages(next)
    setInput('')
    setTimeout(() => {
      setMessages(m => [...m, { from: 'bot', text: getResponse(text) }])
    }, 600)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat window */}
      {open && (
        <div className="w-80 rounded-2xl shadow-2xl border border-slate-200/80 dark:border-slate-700/80 overflow-hidden flex flex-col bg-white dark:bg-slate-900 animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3.5 bg-blue-600">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              <span className="text-sm font-semibold text-white">Chat with Lyca</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors p-0.5">
              <X size={15} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2.5 max-h-72">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                  msg.from === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 px-3 py-2.5 border-t border-slate-100 dark:border-slate-800">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Type a message…"
              className="flex-1 text-xs bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 rounded-lg px-3 py-2 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
            <button
              onClick={send}
              disabled={!input.trim()}
              className="shrink-0 w-7 h-7 flex items-center justify-center rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-30 transition-colors"
            >
              <Send size={12} />
            </button>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white shadow-lg hover:bg-blue-700 active:scale-95 transition-all duration-200 text-xs font-semibold"
      >
        <MessageCircle size={15} />
        Chat with Lyca
      </button>
    </div>
  )
}
