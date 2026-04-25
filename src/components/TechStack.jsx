import React from 'react'
import { motion } from 'framer-motion'
import { AnimatedSection, SectionLabel, SectionTitle } from './UI'

const categories = [
  {
    name: 'Inteligencia Artificial',
    color: '#00D4FF',
    techs: [
      { name: 'TensorFlow', logo: '🧠' },
      { name: 'PyTorch', logo: '🔥' },
      { name: 'OpenAI GPT', logo: '🤖' },
      { name: 'LangChain', logo: '🔗' },
      { name: 'Hugging Face', logo: '🤗' },
      { name: 'Scikit-learn', logo: '📊' },
    ],
  },
  {
    name: 'Backend & Datos',
    color: '#7C3AED',
    techs: [
      { name: 'Python', logo: '🐍' },
      { name: 'Node.js', logo: '💚' },
      { name: 'PostgreSQL', logo: '🐘' },
      { name: 'MongoDB', logo: '🍃' },
      { name: 'Redis', logo: '⚡' },
      { name: 'Apache Kafka', logo: '📡' },
    ],
  },
  {
    name: 'Frontend & BI',
    color: '#00FF88',
    techs: [
      { name: 'React', logo: '⚛️' },
      { name: 'Next.js', logo: '▲' },
      { name: 'Power BI', logo: '📈' },
      { name: 'Tableau', logo: '📊' },
      { name: 'D3.js', logo: '📉' },
      { name: 'Tailwind CSS', logo: '🎨' },
    ],
  },
  {
    name: 'Cloud & DevOps',
    color: '#FF006E',
    techs: [
      { name: 'AWS', logo: '☁️' },
      { name: 'Google Cloud', logo: '🌐' },
      { name: 'Docker', logo: '🐳' },
      { name: 'Kubernetes', logo: '⎈' },
      { name: 'Terraform', logo: '🏗️' },
      { name: 'GitHub Actions', logo: '🔄' },
    ],
  },
]

export default function TechStack() {
  return (
    <section id="tech-stack" className="relative py-24 md:py-32">
      <div className="absolute inset-0 neural-grid opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionLabel>Stack Tecnológico</SectionLabel>
          <SectionTitle subtitle="Utilizamos las mejores herramientas y frameworks del ecosistema de inteligencia artificial">
            Tecnología de <span className="gradient-text">clase mundial</span>
          </SectionTitle>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((cat, i) => (
            <AnimatedSection key={i} delay={i * 100}>
              <motion.div
                whileHover={{ y: -4 }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 rounded-full" style={{ background: cat.color }} />
                  <h3 className="text-lg font-bold font-heading text-white">{cat.name}</h3>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {cat.techs.map((tech, j) => (
                    <motion.div
                      key={j}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="bg-brand-darker/60 rounded-xl p-3 text-center border border-brand-border/30 hover:border-brand-border transition-all cursor-default group"
                    >
                      <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">
                        {tech.logo}
                      </div>
                      <div className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">
                        {tech.name}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Trust Badges */}
        <AnimatedSection delay={500}>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-8">
            {['ISO 27001', 'SOC 2', 'GDPR', 'HIPAA'].map((badge, i) => (
              <div
                key={i}
                className="px-4 py-2 rounded-full border border-brand-border/30 text-sm text-gray-500 hover:text-brand-cyan hover:border-brand-cyan/30 transition-all cursor-default"
              >
                {badge}
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
