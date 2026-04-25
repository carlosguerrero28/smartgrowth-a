import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Activity, TrendingUp, Users, DollarSign, ArrowUp, ArrowDown, MoreHorizontal } from 'lucide-react'
import { AnimatedSection, SectionLabel, SectionTitle } from './UI'

/* ── Mini Bar Chart ── */
function MiniBarChart({ data, color = '#00D4FF' }) {
  const max = Math.max(...data)
  return (
    <div className="flex items-end gap-1 h-16">
      {data.map((v, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${(v / max) * 100}%` }}
          transition={{ duration: 0.6, delay: i * 0.05 }}
          viewport={{ once: true }}
          className="flex-1 rounded-sm"
          style={{ background: `${color}${i === data.length - 1 ? '' : '66'}`, minHeight: 4 }}
        />
      ))}
    </div>
  )
}

/* ── Animated Number ── */
function AnimNum({ value, prefix = '', suffix = '' }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let s = 0
        const d = 1500
        const step = (ts) => {
          if (!s) s = ts
          const p = Math.min((ts - s) / d, 1)
          setDisplay(Math.floor(p * value))
          if (p < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
        obs.disconnect()
      }
    }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [value])

  return (
    <span ref={ref}>
      {prefix}{display.toLocaleString()}{suffix}
    </span>
  )
}

/* ── Live Dot ── */
function LiveDot() {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75" />
      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-green" />
    </span>
  )
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  const kpis = [
    { icon: DollarSign, label: 'Revenue', value: 284750, prefix: '$', change: '+23%', up: true, color: '#00D4FF' },
    { icon: Users, label: 'Clientes Activos', value: 1247, change: '+18%', up: true, color: '#7C3AED' },
    { icon: Activity, label: 'Procesos/min', value: 8934, change: '+45%', up: true, color: '#00FF88' },
    { icon: TrendingUp, label: 'Eficiencia', value: 97, suffix: '%', change: '+12%', up: true, color: '#FF006E' },
  ]

  const revenueData = [30, 45, 35, 55, 48, 62, 58, 72, 68, 85, 78, 95]
  const clientsData = [20, 25, 22, 35, 30, 42, 38, 50, 45, 55, 52, 65]

  return (
    <section id="dashboard" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-darker/50 to-brand-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-green/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionLabel>Business Intelligence</SectionLabel>
          <SectionTitle subtitle="Visualiza tus datos en tiempo real con dashboards interactivos que impulsan decisiones estratégicas">
            Toma decisiones con <span className="gradient-text-green">datos reales</span>
          </SectionTitle>
        </AnimatedSection>

        {/* Dashboard Mockup */}
        <AnimatedSection delay={200}>
          <div className="glass-card rounded-2xl overflow-hidden border border-brand-border">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-brand-border">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <LiveDot />
                  <span className="text-sm text-gray-400">En vivo</span>
                </div>
                <div className="flex gap-1">
                  {['overview', 'analytics', 'reports'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        activeTab === tab
                          ? 'bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/30'
                          : 'text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <MoreHorizontal size={18} className="text-gray-500" />
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6">
              {kpis.map((kpi, i) => {
                const Icon = kpi.icon
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-brand-darker/50 rounded-xl p-4 border border-brand-border/50"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <Icon size={18} style={{ color: kpi.color }} />
                      <div className={`flex items-center gap-1 text-xs ${kpi.up ? 'text-brand-green' : 'text-red-400'}`}>
                        {kpi.up ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                        {kpi.change}
                      </div>
                    </div>
                    <div className="text-2xl font-bold font-heading text-white">
                      <AnimNum value={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix} />
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{kpi.label}</div>
                  </motion.div>
                )
              })}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6 px-6 pb-6">
              {/* Revenue Chart */}
              <div className="bg-brand-darker/50 rounded-xl p-5 border border-brand-border/50">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-sm font-medium text-white">Revenue Mensual</h4>
                    <p className="text-xs text-gray-500">Últimos 12 meses</p>
                  </div>
                  <span className="text-brand-green text-sm font-medium">+23.5%</span>
                </div>
                <MiniBarChart data={revenueData} color="#00D4FF" />
                <div className="flex justify-between mt-2 text-[10px] text-gray-600">
                  <span>Ene</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
                </div>
              </div>

              {/* Clients Chart */}
              <div className="bg-brand-darker/50 rounded-xl p-5 border border-brand-border/50">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-sm font-medium text-white">Clientes Nuevos</h4>
                    <p className="text-xs text-gray-500">Crecimiento trimestral</p>
                  </div>
                  <span className="text-brand-purple text-sm font-medium">+18.2%</span>
                </div>
                <MiniBarChart data={clientsData} color="#7C3AED" />
                <div className="flex justify-between mt-2 text-[10px] text-gray-600">
                  <span>Ene</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
                </div>
              </div>
            </div>

            {/* Activity Feed */}
            <div className="px-6 pb-6">
              <div className="bg-brand-darker/50 rounded-xl p-5 border border-brand-border/50">
                <h4 className="text-sm font-medium text-white mb-4">Actividad Reciente</h4>
                <div className="space-y-3">
                  {[
                    { text: 'Modelo de predicción de churn actualizado — precisión 94.2%', time: 'Hace 2 min', color: '#00FF88' },
                    { text: 'Nuevo pipeline de ETL procesando 2.3M registros/día', time: 'Hace 15 min', color: '#00D4FF' },
                    { text: 'Alerta: incremento del 28% en leads cualificados', time: 'Hace 1 hora', color: '#7C3AED' },
                    { text: 'Dashboard de ventas Q1 exportado automáticamente', time: 'Hace 3 horas', color: '#FF006E' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm">
                      <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: item.color }} />
                      <div className="flex-1">
                        <span className="text-gray-300">{item.text}</span>
                      </div>
                      <span className="text-gray-600 text-xs whitespace-nowrap">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
