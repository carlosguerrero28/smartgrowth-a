import React from 'react'
import { motion } from 'framer-motion'
import { AnimatedSection, SectionLabel } from './UI'
import { Globe, Award, Users, Lightbulb } from 'lucide-react'

export default function About() {
  return (
    <section id="nosotros" className="relative py-24 md:py-32">
      <div className="absolute inset-0 neural-grid opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Branding Image */}
          <AnimatedSection>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand-cyan/10 to-brand-purple/10 blur-xl" />
              <div className="relative rounded-2xl overflow-hidden border border-brand-border">
                <img
                  src="/branding.svg"
                  alt="SmartGrowth AI — Branding oficial"
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
              {/* Contact badges */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="mt-6 flex flex-wrap gap-3 justify-center"
              >
                <a
                  href="https://smartgrowthai.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full border border-brand-border text-sm text-gray-400 hover:text-brand-cyan hover:border-brand-cyan/30 transition-all"
                >
                  🌐 smartgrowthai.com
                </a>
                <a
                  href="mailto:info@smartgrowthai.com"
                  className="px-4 py-2 rounded-full border border-brand-border text-sm text-gray-400 hover:text-brand-cyan hover:border-brand-cyan/30 transition-all"
                >
                  ✉️ info@smartgrowthai.com
                </a>
                <a
                  href="tel:+573146068521"
                  className="px-4 py-2 rounded-full border border-brand-border text-sm text-gray-400 hover:text-brand-cyan hover:border-brand-cyan/30 transition-all"
                >
                  📞 +57 314 6068521
                </a>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Right — About Text */}
          <AnimatedSection delay={200}>
            <SectionLabel>Sobre Nosotros</SectionLabel>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-6">
              Somos el socio estratégico que tu empresa necesita para{' '}
              <span className="gradient-text">liderar con IA</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              En SmartGrowth AI combinamos expertise técnico con visión de negocio.
              No solo implementamos tecnología — diseñamos soluciones que generan
              resultados medibles desde el primer día. Nuestro equipo de expertos en
              inteligencia artificial, ciencia de datos y desarrollo de software trabaja
              codo a codo con tu equipo para garantizar el éxito.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Globe, value: '+150', label: 'Empresas en Colombia y LATAM' },
                { icon: Award, value: '5 años', label: 'De experiencia en IA' },
                { icon: Users, value: '+30', label: 'Expertos en IA y datos' },
                { icon: Lightbulb, value: '98%', label: 'Clientes satisfechos' },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={i}
                    whileHover={{ y: -4 }}
                    className="glass-card rounded-xl p-4 text-center"
                  >
                    <Icon size={24} className="text-brand-cyan mx-auto mb-2" />
                    <div className="text-xl font-bold font-heading gradient-text">{item.value}</div>
                    <div className="text-xs text-gray-500 mt-1">{item.label}</div>
                  </motion.div>
                )
              })}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
