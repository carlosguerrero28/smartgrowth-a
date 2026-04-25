import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User } from 'lucide-react'

const initialMessages = [
  {
    role: 'bot',
    text: '¡Hola! 👋 Soy el asistente virtual de SmartGrowth AI. ¿En qué puedo ayudarte hoy?',
  },
  {
    role: 'bot',
    text: 'Puedo contarte sobre nuestros servicios de automatización, consultoría en IA, desarrollo de apps o Business Intelligence.',
  },
]

const quickReplies = [
  '¿Qué servicios ofrecen?',
  'Quiero una demo',
  '¿Cuánto cuesta?',
  'Hablar con un humano',
]

const botResponses = {
  '¿Qué servicios ofrecen?':
    'Ofrecemos 4 servicios principales:\n\n🤖 **Automatización de Procesos** — Eliminamos tareas repetitivas con RPA + IA\n🧠 **Consultoría en IA** — Estrategia y roadmap personalizado\n💻 **Desarrollo de Apps con IA** — Chatbots, visión por computadora, NLP\n📊 **Business Intelligence** — Dashboards y análisis predictivo\n\n¿Te gustaría profundizar en alguno?',
  'Quiero una demo':
    '¡Excelente! 🎉 Para agendar tu demo gratuita de 30 minutos, solo necesito:\n\n1. Tu nombre\n2. Tu email corporativo\n3. Tu empresa\n\nO puedes llenar el formulario en la sección de contacto. ¿Prefieres que te contactemos directamente?',
  '¿Cuánto cuesta?':
    'Tenemos planes desde $2,500 USD/mes:\n\n🔹 **Starter** — $2,500/mes (3 procesos, BI básico)\n🔸 **Growth** — $5,000/mes (10 procesos, BI avanzado)\n🟢 **Enterprise** — Personalizado\n\nTodos incluyen consultoría inicial. ¿Te gustaría ver los detalles completos?',
  'Hablar con un humano':
    'Por supuesto. Un miembro de nuestro equipo se pondrá en contacto contigo en menos de 2 horas. 📞\n\nTambién puedes llamarnos directamente al +57 314 6068521 o escribirnos a info@smartgrowthai.com',
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const send = (text) => {
    if (!text.trim()) return

    setMessages((prev) => [...prev, { role: 'user', text }])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const response =
        botResponses[text] ||
        'Gracias por tu mensaje. Un especialista de nuestro equipo te contactará pronto. Mientras tanto, ¿te gustaría conocer más sobre alguno de nuestros servicios? 🚀'
      setMessages((prev) => [...prev, { role: 'bot', text: response }])
      setIsTyping(false)
    }, 1000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    send(input)
  }

  return (
    <>
      {/* Bubble */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="chatbot-bubble"
            aria-label="Abrir chat"
          >
            <MessageCircle size={28} className="text-white" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-[1001] w-[380px] max-w-[calc(100vw-48px)] h-[520px] max-h-[calc(100vh-100px)] flex flex-col rounded-2xl overflow-hidden border border-brand-border shadow-2xl shadow-brand-dark/80"
            style={{ background: '#0A0A1A' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-brand-border bg-brand-darker/80">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-cyan to-brand-purple flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">SmartGrowth AI</div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="text-xs text-gray-400">En línea</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-white transition-colors p-1"
                aria-label="Cerrar chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.role === 'bot'
                        ? 'bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20'
                        : 'bg-brand-purple/20'
                    }`}
                  >
                    {msg.role === 'bot' ? (
                      <Bot size={14} className="text-brand-cyan" />
                    ) : (
                      <User size={14} className="text-brand-purple" />
                    )}
                  </div>
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'bot'
                        ? 'bg-brand-surface text-gray-200 rounded-tl-sm'
                        : 'bg-gradient-to-r from-brand-cyan to-brand-purple text-white rounded-tr-sm'
                    }`}
                  >
                    {msg.text.split('\n').map((line, j) => (
                      <React.Fragment key={j}>
                        {line}
                        {j < msg.text.split('\n').length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 flex items-center justify-center">
                    <Bot size={14} className="text-brand-cyan" />
                  </div>
                  <div className="bg-brand-surface px-4 py-3 rounded-2xl rounded-tl-sm">
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length <= 3 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {quickReplies.map((qr, i) => (
                  <button
                    key={i}
                    onClick={() => send(qr)}
                    className="text-xs px-3 py-1.5 rounded-full border border-brand-border text-gray-400 hover:text-brand-cyan hover:border-brand-cyan/30 transition-all"
                  >
                    {qr}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-brand-border">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Escribe tu mensaje..."
                  className="flex-1 bg-brand-surface border border-brand-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-cyan/50 placeholder:text-gray-600"
                />
                <button
                  type="submit"
                  className="w-10 h-10 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-purple flex items-center justify-center text-white hover:opacity-90 transition-opacity"
                  aria-label="Enviar"
                >
                  <Send size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
