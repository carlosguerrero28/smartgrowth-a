import React from 'react'
import { motion } from 'framer-motion'
import {
  DollarSign, Clock, TrendingUp, Shield, Zap, Globe,
  Users, Target, Layers, ArrowUpRight
} from 'lucide-react'
import { AnimatedSection, SectionLabel, SectionTitle } from './UI'

const benefits = [
  { icon: DollarSign, title: 'Reducción de Costos', value: '40%', description: 'Elimina tareas manuales y reduce gastos operativos con automatización inteligente.' },
  { icon: Clock, title: 'Ahorro de Tiempo', value: '10h+', description: 'Recupera horas semanales por empleado al automatizar procesos repetitivos.' },
  { icon: TrendingUp, title: 'Incremento en Ventas', value: '35%', description: 'Sistemas de recomendación y análisis predictivo que impulsan conversiones.' },
  { icon: Shield, title: 'Reducción de Errores', value: '99%', description: 'Minimiza errores humanos con validación automatizada y ML.' },
  { icon: Zap, title: 'Velocidad de Procesos', value: '10x', description: 'Procesa documentos, datos y decisiones en fracciones del tiempo original.' },
  { icon: Globe, title: 'Escalabilidad', value: '∞', description: 'Crece sin límites con infraestructura cloud y modelos que se adaptan.' },
]

const useCases = [
  { icon: Users, title: 'Recursos Humanos', description: 'Filtrado de CVs, onboarding automatizado y análisis de retención.' },
  { icon: Target, title: 'Ventas & Marketing', description: 'Lead scoring, campañas personalizadas y forecasting de ventas.' },
  { icon: Layers, title: 'Operaciones', description: 'Gestión de inventario, logística predictiva y control de calidad.' },
  { icon: DollarSign, title: 'Finanzas', description: 'Detección de fraude, análisis de riesgo y reportes automáticos.' },
]

export default function Benefits() {
  return (
    <section id="beneficios" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 neural-grid opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Benefits */}
        <AnimatedSection>
          <SectionLabel>Beneficios</SectionLabel>
          <SectionTitle subtitle="Resultados medibles que impactan directamente en tu línea de negocio">
            ¿Por qué elegir <span className="gradient-text">SmartGrowth AI</span>?
          </SectionTitle>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {benefits.map((b, i) => {
            const Icon = b.icon
            return (
              <AnimatedSection key={i} delay={i * 80}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="glass-card rounded-2xl p-6 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 flex items-center justify-center group-hover:bg-brand-cyan/20 transition-colors">
                      <Icon size={24} className="text-brand-cyan" />
                    </div>
                    <span className="text-2xl font-bold font-heading gradient-text">{b.value}</span>
                  </div>
                  <h3 className="text-lg font-bold font-heading text-white mb-2">{b.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{b.description}</p>
                </motion.div>
              </AnimatedSection>
            )
          })}
        </div>

        {/* Use Cases */}
        <AnimatedSection>
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4">
              Casos de <span className="gradient-text-green">Uso Reales</span>
            </h3>
            <p className="text-gray-400 max-w-xl mx-auto">
              Nuestras soluciones se adaptan a múltiples industrias y departamentos
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((uc, i) => {
            const Icon = uc.icon
            return (
              <AnimatedSection key={i} delay={i * 100}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass-card rounded-2xl p-6 text-center group cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-purple/20 to-brand-cyan/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Icon size={28} className="text-brand-purple" />
                  </div>
                  <h4 className="text-lg font-bold font-heading text-white mb-2">{uc.title}</h4>
                  <p className="text-sm text-gray-400">{uc.description}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-brand-cyan text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    Ver caso <ArrowUpRight size={14} />
                  </div>
                </motion.div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
