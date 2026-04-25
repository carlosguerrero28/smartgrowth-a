import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, ArrowRight, Sparkles, Phone, Mail, MapPin, CheckCircle } from 'lucide-react'
import { AnimatedSection, SectionLabel } from './UI'

export default function CTASection() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
    service: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate submission — integrate with your CRM/API
    setSubmitted(true)
  }

  return (
    <section id="cta" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-darker to-brand-dark" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-cyan/5 rounded-full blur-[120px]" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-brand-purple/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Copy */}
          <AnimatedSection>
            <div>
              <SectionLabel>Contáctanos</SectionLabel>
              <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6">
                ¿Listo para <span className="gradient-text">transformar</span> tu negocio?
              </h2>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                Agenda tu diagnóstico gratuito de 30 minutos. Analizaremos tu operación y te
                mostraremos exactamente cómo la IA puede multiplicar tus resultados.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  { icon: CheckCircle, text: 'Diagnóstico gratuito sin compromiso' },
                  { icon: CheckCircle, text: 'Roadmap personalizado en 48 horas' },
                  { icon: CheckCircle, text: 'ROI estimado para tu industria' },
                  { icon: CheckCircle, text: 'Soporte en español nativo' },
                ].map((item, i) => {
                  const Icon = item.icon
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <Icon size={20} className="text-brand-green flex-shrink-0" />
                      <span className="text-gray-300">{item.text}</span>
                    </div>
                  )
                })}
              </div>

              <div className="space-y-3 text-sm text-gray-400">
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-brand-cyan" />
                  <span>+57 314 6068521</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-brand-cyan" />
                  <span>info@smartgrowthai.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-brand-cyan" />
                  <span>Bogotá, Colombia</span>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right — Form */}
          <AnimatedSection delay={200}>
            <div className="glass-card rounded-2xl p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 rounded-full bg-brand-green/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} className="text-brand-green" />
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-white mb-3">
                    ¡Mensaje Enviado!
                  </h3>
                  <p className="text-gray-400">
                    Nuestro equipo se pondrá en contacto contigo en las próximas 24 horas.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold font-heading text-white mb-2">
                    Solicita tu Diagnóstico Gratis
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">
                    Completa el formulario y te contactaremos en menos de 24 horas.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5">Nombre completo *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-brand-darker/80 border border-brand-border rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-cyan/50 focus:ring-1 focus:ring-brand-cyan/30 transition-all placeholder:text-gray-600"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5">Email corporativo *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-brand-darker/80 border border-brand-border rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-cyan/50 focus:ring-1 focus:ring-brand-cyan/30 transition-all placeholder:text-gray-600"
                        placeholder="tu@empresa.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5">Empresa *</label>
                      <input
                        type="text"
                        required
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full bg-brand-darker/80 border border-brand-border rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-cyan/50 focus:ring-1 focus:ring-brand-cyan/30 transition-all placeholder:text-gray-600"
                        placeholder="Nombre de tu empresa"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5">Teléfono</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full bg-brand-darker/80 border border-brand-border rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-cyan/50 focus:ring-1 focus:ring-brand-cyan/30 transition-all placeholder:text-gray-600"
                        placeholder="+57 ..."
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Servicio de interés</label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full bg-brand-darker/80 border border-brand-border rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-cyan/50 focus:ring-1 focus:ring-brand-cyan/30 transition-all appearance-none"
                    >
                      <option value="">Selecciona un servicio</option>
                      <option value="automatizacion">Automatización de Procesos con IA</option>
                      <option value="consultoria">Consultoría en IA</option>
                      <option value="desarrollo">Desarrollo de Aplicaciones con IA</option>
                      <option value="bi">Business Intelligence & Analytics</option>
                      <option value="todos">Todos los servicios</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Cuéntanos sobre tu proyecto</label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-brand-darker/80 border border-brand-border rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-cyan/50 focus:ring-1 focus:ring-brand-cyan/30 transition-all resize-none placeholder:text-gray-600"
                      placeholder="Describe brevemente tu necesidad..."
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full text-lg py-4 flex items-center justify-center gap-2">
                    <span className="flex items-center gap-2">
                      <Send size={18} />
                      Enviar Solicitud
                    </span>
                  </button>

                  <p className="text-xs text-gray-600 text-center">
                    Al enviar aceptas nuestra política de privacidad. No compartimos tus datos con terceros.
                  </p>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
