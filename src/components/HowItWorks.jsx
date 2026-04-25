import React from 'react'
import { motion } from 'framer-motion'
import { Search, Lightbulb, Rocket, BarChart3, ArrowRight } from 'lucide-react'
import { AnimatedSection, SectionLabel, SectionTitle } from './UI'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Diagnóstico',
    description:
      'Analizamos tu negocio, procesos actuales y puntos de dolor. Identificamos oportunidades de automatización y mejora con IA.',
    detail: 'Análisis completo en 48 horas',
    color: 'brand-cyan',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Estrategia & Diseño',
    description:
      'Diseñamos una hoja de ruta personalizada con soluciones de IA priorizadas por impacto y viabilidad técnica.',
    detail: 'Roadmap con ROI proyectado',
    color: 'brand-purple',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Implementación',
    description:
      'Desarrollamos e integramos las soluciones con metodologías ágiles. Testing continuo y despliegue gradual.',
    detail: 'Entrega en sprints de 2 semanas',
    color: 'brand-green',
  },
  {
    number: '04',
    icon: BarChart3,
    title: 'Optimización',
    description:
      'Monitoreo en tiempo real, mejora continua de modelos y escalabilidad automática. Tu IA se vuelve más inteligente cada día.',
    detail: 'Mejora continua del 15% mensual',
    color: 'brand-magenta',
  },
]

const colorMap = {
  'brand-cyan': { text: 'text-brand-cyan', bg: 'bg-brand-cyan', bgLight: 'bg-brand-cyan/10', border: 'border-brand-cyan/30' },
  'brand-purple': { text: 'text-brand-purple', bg: 'bg-brand-purple', bgLight: 'bg-brand-purple/10', border: 'border-brand-purple/30' },
  'brand-green': { text: 'text-brand-green', bg: 'bg-brand-green', bgLight: 'bg-brand-green/10', border: 'border-brand-green/30' },
  'brand-magenta': { text: 'text-brand-magenta', bg: 'bg-brand-magenta', bgLight: 'bg-brand-magenta/10', border: 'border-brand-magenta/30' },
}

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-darker/50 to-brand-dark" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionLabel>Cómo Funciona</SectionLabel>
          <SectionTitle subtitle="Un proceso probado en 4 pasos para transformar tu empresa con inteligencia artificial">
            De la idea al <span className="gradient-text-green">impacto real</span>
          </SectionTitle>
        </AnimatedSection>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line (desktop) */}
          <div className="hidden lg:block absolute top-24 left-[calc(12.5%+28px)] right-[calc(12.5%+28px)] h-[2px]">
            <div className="w-full h-full bg-gradient-to-r from-brand-cyan via-brand-purple to-brand-green opacity-30" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => {
              const colors = colorMap[step.color]
              const Icon = step.icon
              return (
                <AnimatedSection key={i} delay={i * 150}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="relative text-center group"
                  >
                    {/* Step Number Circle */}
                    <div className="relative mx-auto mb-8">
                      <div
                        className={`w-14 h-14 rounded-full ${colors.bgLight} border-2 ${colors.border} flex items-center justify-center mx-auto relative z-10 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon size={24} className={colors.text} />
                      </div>
                      <div
                        className={`absolute -top-2 -right-2 w-8 h-8 rounded-full ${colors.bg} flex items-center justify-center text-xs font-bold text-white z-20`}
                      >
                        {step.number}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold font-heading text-white mb-3">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{step.description}</p>

                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${colors.bgLight} border ${colors.border}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${colors.bg} animate-pulse`} />
                      <span className={`text-xs font-medium ${colors.text}`}>{step.detail}</span>
                    </div>
                  </motion.div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>

        {/* CTA */}
        <AnimatedSection delay={600}>
          <div className="text-center mt-16">
            <a href="#cta" className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2">
              <span>Comienza tu Transformación</span>
              <ArrowRight size={20} />
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
