import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, X, Sparkles, ArrowRight, Zap } from 'lucide-react'
import { AnimatedSection, SectionLabel, SectionTitle } from './UI'

const plans = [
  {
    name: 'Starter',
    description: 'Para empresas que inician su transformación digital',
    price: { monthly: 2500, annual: 2000 },
    color: 'brand-cyan',
    features: [
      { text: 'Automatización de 3 procesos', included: true },
      { text: 'Dashboard BI básico', included: true },
      { text: 'Chatbot con IA (1 canal)', included: true },
      { text: 'Soporte por email', included: true },
      { text: 'Consultoría inicial (4h)', included: true },
      { text: 'Modelos ML personalizados', included: false },
      { text: 'Integración ERP avanzada', included: false },
      { text: 'Soporte 24/7 dedicado', included: false },
    ],
    cta: 'Empezar',
    popular: false,
  },
  {
    name: 'Growth',
    description: 'Para empresas en crecimiento que buscan escalar con IA',
    price: { monthly: 5000, annual: 4000 },
    color: 'brand-purple',
    features: [
      { text: 'Automatización de 10 procesos', included: true },
      { text: 'Dashboard BI avanzado', included: true },
      { text: 'Chatbot multicanal + WhatsApp', included: true },
      { text: 'Soporte prioritario', included: true },
      { text: 'Consultoría mensual (8h)', included: true },
      { text: '2 modelos ML personalizados', included: true },
      { text: 'Integración ERP/CRM', included: true },
      { text: 'Soporte 24/7 dedicado', included: false },
    ],
    cta: 'Elegir Growth',
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'Soluciones a medida para grandes organizaciones',
    price: { monthly: null, annual: null },
    color: 'brand-green',
    features: [
      { text: 'Procesos ilimitados', included: true },
      { text: 'Plataforma BI completa', included: true },
      { text: 'IA conversacional avanzada', included: true },
      { text: 'Soporte 24/7 con SLA', included: true },
      { text: 'Consultoría estratégica continua', included: true },
      { text: 'Modelos ML a medida', included: true },
      { text: 'Integración total del ecosistema', included: true },
      { text: 'Equipo dedicado asignado', included: true },
    ],
    cta: 'Contactar Ventas',
    popular: false,
  },
]

const colorMap = {
  'brand-cyan': { text: 'text-brand-cyan', bg: 'bg-brand-cyan', border: 'border-brand-cyan', ring: 'ring-brand-cyan/30' },
  'brand-purple': { text: 'text-brand-purple', bg: 'bg-brand-purple', border: 'border-brand-purple', ring: 'ring-brand-purple/30' },
  'brand-green': { text: 'text-brand-green', bg: 'bg-brand-green', border: 'border-brand-green', ring: 'ring-brand-green/30' },
}

export default function Pricing() {
  const [annual, setAnnual] = useState(true)

  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="absolute inset-0 neural-grid opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionLabel>Planes & Precios</SectionLabel>
          <SectionTitle subtitle="Planes flexibles diseñados para empresas de todos los tamaños">
            Invierte en el <span className="gradient-text">futuro de tu empresa</span>
          </SectionTitle>
        </AnimatedSection>

        {/* Toggle */}
        <AnimatedSection>
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`text-sm ${!annual ? 'text-white' : 'text-gray-500'}`}>Mensual</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative w-14 h-7 rounded-full transition-colors ${annual ? 'bg-brand-cyan' : 'bg-gray-600'}`}
              aria-label="Toggle annual pricing"
            >
              <div
                className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform ${annual ? 'left-8' : 'left-1'}`}
              />
            </button>
            <span className={`text-sm ${annual ? 'text-white' : 'text-gray-500'}`}>
              Anual <span className="text-brand-green text-xs font-medium">(ahorra 20%)</span>
            </span>
          </div>
        </AnimatedSection>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => {
            const colors = colorMap[plan.color]
            return (
              <AnimatedSection key={i} delay={i * 100}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className={`glass-card rounded-2xl p-8 h-full relative ${
                    plan.popular ? `ring-2 ${colors.ring}` : ''
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <div className={`${colors.bg} text-white text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1`}>
                        <Sparkles size={12} /> Más popular
                      </div>
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="text-xl font-bold font-heading text-white mb-1">{plan.name}</h3>
                    <p className="text-sm text-gray-400">{plan.description}</p>
                  </div>

                  <div className="mb-8">
                    {plan.price.monthly ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold font-heading text-white">
                          ${(annual ? plan.price.annual : plan.price.monthly).toLocaleString()}
                        </span>
                        <span className="text-gray-500 text-sm">/mes USD</span>
                      </div>
                    ) : (
                      <div className="text-3xl font-bold font-heading gradient-text">Personalizado</div>
                    )}
                  </div>

                  <div className="space-y-3 mb-8">
                    {plan.features.map((f, j) => (
                      <div key={j} className="flex items-center gap-3">
                        {f.included ? (
                          <Check size={16} className="text-brand-green flex-shrink-0" />
                        ) : (
                          <X size={16} className="text-gray-600 flex-shrink-0" />
                        )}
                        <span className={`text-sm ${f.included ? 'text-gray-300' : 'text-gray-600'}`}>
                          {f.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  <a
                    href="#cta"
                    className={`block text-center py-3 rounded-xl font-semibold transition-all ${
                      plan.popular
                        ? 'btn-primary'
                        : 'btn-outline w-full'
                    }`}
                  >
                    <span className={plan.popular ? 'relative z-10 flex items-center justify-center gap-2' : 'flex items-center justify-center gap-2'}>
                      {plan.cta} <ArrowRight size={16} />
                    </span>
                  </a>
                </motion.div>
              </AnimatedSection>
            )
          })}
        </div>

        {/* Guarantee */}
        <AnimatedSection delay={400}>
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-brand-green/30 bg-brand-green/5">
              <Zap size={18} className="text-brand-green" />
              <span className="text-sm text-gray-300">
                <span className="text-brand-green font-semibold">Garantía de 30 días</span> — Si no ves resultados, te devolvemos el 100% de tu inversión.
              </span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
