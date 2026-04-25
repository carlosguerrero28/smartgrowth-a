import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { AnimatedSection, SectionLabel, SectionTitle } from './UI'

const testimonials = [
  {
    name: 'Carlos Rodríguez',
    role: 'CEO',
    company: 'Grupo Industrial Andino',
    avatar: '👨‍💼',
    rating: 5,
    text: 'SmartGrowth AI transformó completamente nuestra línea de producción. Redujimos tiempos de procesamiento en un 60% y los errores humanos casi desaparecieron. El ROI fue visible desde el primer mes.',
    metric: '60% menos tiempo de procesamiento',
  },
  {
    name: 'María Fernanda López',
    role: 'Directora de Operaciones',
    company: 'RetailTech Colombia',
    avatar: '👩‍💻',
    rating: 5,
    text: 'La plataforma de BI que nos desarrollaron nos permitió tomar decisiones basadas en datos en tiempo real. Nuestras ventas crecieron un 35% en el primer trimestre después de la implementación.',
    metric: '35% incremento en ventas',
  },
  {
    name: 'Andrés Mejía',
    role: 'CTO',
    company: 'FinServ Solutions',
    avatar: '👨‍🔬',
    rating: 5,
    text: 'El chatbot inteligente que implementaron maneja el 80% de las consultas de nuestros clientes sin intervención humana. La satisfacción del cliente subió 25 puntos. Impresionante.',
    metric: '80% consultas automatizadas',
  },
  {
    name: 'Laura Gómez',
    role: 'VP de Innovación',
    company: 'HealthTech LATAM',
    avatar: '👩‍⚕️',
    rating: 5,
    text: 'Su consultoría en IA nos ayudó a identificar oportunidades que no veíamos. El roadmap que diseñaron nos posicionó como líderes en innovación en el sector salud colombiano.',
    metric: 'Líderes en innovación salud',
  },
  {
    name: 'Diego Sánchez',
    role: 'Gerente General',
    company: 'LogiExpress',
    avatar: '👨‍✈️',
    rating: 5,
    text: 'Automatizaron toda nuestra cadena logística. Ahora procesamos 3x más pedidos con el mismo equipo. SmartGrowth no es un proveedor, es un socio estratégico.',
    metric: '3x más pedidos procesados',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((c) => (c + 1) % testimonials.length)
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="testimonios" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-darker/50 to-brand-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionLabel>Testimonios</SectionLabel>
          <SectionTitle subtitle="Empresas colombianas que ya transformaron sus operaciones con nuestras soluciones">
            Lo que dicen nuestros <span className="gradient-text">clientes</span>
          </SectionTitle>
        </AnimatedSection>

        {/* Featured Testimonial */}
        <AnimatedSection delay={200}>
          <div className="relative max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-2xl p-8 md:p-12 text-center"
              >
                <Quote size={40} className="text-brand-cyan/20 mx-auto mb-6" />

                <p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8 font-light italic">
                  "{testimonials[current].text}"
                </p>

                <div className="flex items-center justify-center gap-1 mb-4">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                <div className="flex items-center justify-center gap-4">
                  <div className="text-4xl">{testimonials[current].avatar}</div>
                  <div className="text-left">
                    <div className="text-white font-bold">{testimonials[current].name}</div>
                    <div className="text-sm text-gray-400">
                      {testimonials[current].role} — {testimonials[current].company}
                    </div>
                  </div>
                </div>

                <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 border border-brand-green/30">
                  <div className="w-2 h-2 rounded-full bg-brand-green" />
                  <span className="text-brand-green text-sm font-medium">{testimonials[current].metric}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-gray-400 hover:text-brand-cyan hover:border-brand-cyan/50 transition-all"
                aria-label="Anterior"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      i === current
                        ? 'bg-brand-cyan w-8'
                        : 'bg-gray-600 hover:bg-gray-400'
                    }`}
                    aria-label={`Testimonio ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-gray-400 hover:text-brand-cyan hover:border-brand-cyan/50 transition-all"
                aria-label="Siguiente"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </AnimatedSection>

        {/* Company Logos */}
        <AnimatedSection delay={400}>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8">
            {['Grupo Andino', 'RetailTech', 'FinServ', 'HealthTech', 'LogiExpress'].map((name, i) => (
              <div
                key={i}
                className="px-6 py-3 rounded-xl border border-brand-border/20 text-gray-500 text-sm font-heading hover:text-brand-cyan hover:border-brand-cyan/30 transition-all cursor-default"
              >
                {name}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
