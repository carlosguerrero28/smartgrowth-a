import React from 'react'
import { motion } from 'framer-motion'
import { Bot, Brain, Code2, BarChart3, ArrowRight, Cpu, Database, LineChart } from 'lucide-react'
import { AnimatedSection, SectionLabel, SectionTitle } from './UI'

const services = [
  {
    icon: Bot,
    title: 'Automatización de Procesos con IA',
    description:
      'Eliminamos tareas repetitivas y optimizamos flujos de trabajo con bots inteligentes, RPA avanzado y machine learning operacional. Reduce costos hasta un 40%.',
    features: ['RPA Inteligente', 'Procesamiento de Documentos', 'Workflows Autónomos', 'Integración ERP/CRM'],
    color: 'brand-cyan',
    gradient: 'from-brand-cyan/20 to-brand-cyan/5',
    iconBg: 'bg-brand-cyan/10',
    stat: '40%',
    statLabel: 'Ahorro en costos',
  },
  {
    icon: Brain,
    title: 'Consultoría en Inteligencia Artificial',
    description:
      'Diseñamos la estrategia de IA perfecta para tu empresa. Desde la evaluación de madurez digital hasta la implementación de modelos personalizados.',
    features: ['Auditoría de Madurez IA', 'Roadmap Estratégico', 'Capacitación Ejecutiva', 'Gobierno de IA'],
    color: 'brand-purple',
    gradient: 'from-brand-purple/20 to-brand-purple/5',
    iconBg: 'bg-brand-purple/10',
    stat: '3x',
    statLabel: 'ROI promedio',
  },
  {
    icon: Code2,
    title: 'Desarrollo de Aplicaciones con IA',
    description:
      'Creamos aplicaciones inteligentes que aprenden y se adaptan: chatbots, sistemas de recomendación, visión por computadora y procesamiento de lenguaje natural.',
    features: ['Chatbots Avanzados', 'Sistemas de Recomendación', 'Visión por Computadora', 'NLP & LLMs'],
    color: 'brand-green',
    gradient: 'from-brand-green/20 to-brand-green/5',
    iconBg: 'bg-brand-green/10',
    stat: '60%',
    statLabel: 'Más eficiente',
  },
  {
    icon: BarChart3,
    title: 'Business Intelligence & Analytics',
    description:
      'Plataformas de visualización de datos en tiempo real, dashboards interactivos y modelos predictivos para decisiones estratégicas basadas en datos.',
    features: ['Dashboards Interactivos', 'Análisis Predictivo', 'ETL & Data Lakes', 'Reportes Automatizados'],
    color: 'brand-magenta',
    gradient: 'from-brand-magenta/20 to-brand-magenta/5',
    iconBg: 'bg-brand-magenta/10',
    stat: '10x',
    statLabel: 'Más rápido',
  },
]

const colorMap = {
  'brand-cyan': { text: 'text-brand-cyan', border: 'border-brand-cyan/30', shadow: 'shadow-brand-cyan/20', dot: 'bg-brand-cyan' },
  'brand-purple': { text: 'text-brand-purple', border: 'border-brand-purple/30', shadow: 'shadow-brand-purple/20', dot: 'bg-brand-purple' },
  'brand-green': { text: 'text-brand-green', border: 'border-brand-green/30', shadow: 'shadow-brand-green/20', dot: 'bg-brand-green' },
  'brand-magenta': { text: 'text-brand-magenta', border: 'border-brand-magenta/30', shadow: 'shadow-brand-magenta/20', dot: 'bg-brand-magenta' },
}

export default function Services() {
  return (
    <section id="servicios" className="relative py-24 md:py-32">
      {/* Background */}
      <div className="absolute inset-0 neural-grid opacity-30" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionLabel>Nuestros Servicios</SectionLabel>
          <SectionTitle subtitle="Soluciones de inteligencia artificial diseñadas para escalar tu operación y multiplicar tus resultados">
            Potenciamos tu empresa con <span className="gradient-text">IA de vanguardia</span>
          </SectionTitle>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => {
            const colors = colorMap[service.color]
            const Icon = service.icon
            return (
              <AnimatedSection key={i} delay={i * 100}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="glass-card rounded-2xl p-8 h-full group relative overflow-hidden"
                >
                  {/* Hover Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className={`w-14 h-14 rounded-xl ${service.iconBg} flex items-center justify-center`}>
                        <Icon size={28} className={colors.text} />
                      </div>
                      <div className="text-right">
                        <div className={`text-2xl font-bold font-heading ${colors.text}`}>{service.stat}</div>
                        <div className="text-xs text-gray-500">{service.statLabel}</div>
                      </div>
                    </div>

                    <h3 className="text-xl font-bold font-heading text-white mb-3">{service.title}</h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>

                    {/* Features */}
                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {service.features.map((f, j) => (
                        <div key={j} className="flex items-center gap-2 text-sm text-gray-300">
                          <div className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
                          {f}
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <a
                      href="#cta"
                      className={`inline-flex items-center gap-2 text-sm font-medium ${colors.text} group-hover:gap-3 transition-all duration-300`}
                    >
                      Saber más <ArrowRight size={16} />
                    </a>
                  </div>
                </motion.div>
              </AnimatedSection>
            )
          })}
        </div>

        {/* Bottom Icons */}
        <AnimatedSection delay={400}>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-gray-500">
            <div className="flex items-center gap-2">
              <Cpu size={18} className="text-brand-cyan/50" />
              <span className="text-sm">Machine Learning</span>
            </div>
            <div className="flex items-center gap-2">
              <Database size={18} className="text-brand-purple/50" />
              <span className="text-sm">Big Data</span>
            </div>
            <div className="flex items-center gap-2">
              <LineChart size={18} className="text-brand-green/50" />
              <span className="text-sm">Deep Learning</span>
            </div>
            <div className="flex items-center gap-2">
              <Brain size={18} className="text-brand-magenta/50" />
              <span className="text-sm">LLMs</span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
