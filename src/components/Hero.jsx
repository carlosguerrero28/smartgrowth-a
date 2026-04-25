import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Sparkles, Zap, TrendingUp } from 'lucide-react'
import { Logo } from './UI'

/* ── Animated Background Particles ── */
function Particles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Create particles
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        color: Math.random() > 0.5 ? '#00D4FF' : '#7C3AED',
        opacity: Math.random() * 0.5 + 0.2,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.opacity
        ctx.fill()

        // Draw lines between close particles
        particles.forEach((p2, j) => {
          if (i === j) return
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = p.color
            ctx.globalAlpha = (1 - dist / 150) * 0.15
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      ctx.globalAlpha = 1
      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
}

/* ── Floating 3D Hexagons ── */
function FloatingHexagons() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 360],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 1.2,
          }}
        >
          <svg width={40 + i * 10} height={40 + i * 10} viewBox="0 0 100 100" fill="none">
            <path
              d="M50 5L93 27.5V72.5L50 95L7 72.5V27.5L50 5Z"
              stroke={i % 2 === 0 ? '#00D4FF' : '#7C3AED'}
              strokeWidth="1"
              opacity="0.3"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  )
}

/* ── Stats Counter ── */
function StatCounter({ end, suffix = '', label }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0
          const duration = 2000
          const step = (timestamp) => {
            if (!start) start = timestamp
            const progress = Math.min((timestamp - start) / duration, 1)
            setCount(Math.floor(progress * end))
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end])

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-bold font-heading gradient-text">
        {count}{suffix}
      </div>
      <div className="text-sm text-gray-400 mt-1">{label}</div>
    </div>
  )
}

export default function Hero() {
  const [videoLoaded, setVideoLoaded] = useState(false)

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-darker via-brand-dark to-brand-dark" />
      <Particles />
      <FloatingHexagons />

      {/* Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-cyan/5 rounded-full blur-[120px]" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-brand-purple/5 rounded-full blur-[100px]" />

      {/* Video Background (optional — uses public/hero-video.mp4) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        onLoadedData={() => setVideoLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 mix-blend-lighten ${
          videoLoaded ? 'opacity-30' : 'opacity-0'
        }`}
        poster=""
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/5 mb-8">
                <Sparkles size={14} className="text-brand-cyan" />
                <span className="text-brand-cyan text-sm font-medium">
                  IA que impulsa el crecimiento
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-heading text-white leading-[1.1] mb-6"
            >
              Transformamos tu negocio con{' '}
              <span className="gradient-text glow-text">Inteligencia Artificial</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-lg md:text-xl text-gray-400 mb-8 max-w-xl leading-relaxed"
            >
              Automatización de procesos, consultoría en IA, desarrollo de aplicaciones
              inteligentes y plataformas de Business Intelligence.{' '}
              <span className="text-white font-medium">Resultados reales, escalables y medibles.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <a href="#cta" className="btn-primary text-lg px-8 py-4 inline-flex items-center gap-2">
                <span>Solicita tu Diagnóstico Gratis</span>
                <ArrowRight size={20} />
              </a>
              <a
                href="#como-funciona"
                className="btn-outline text-lg px-8 py-4 inline-flex items-center gap-2"
              >
                <Play size={18} />
                ¿Cómo funciona?
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex items-center gap-6 text-sm text-gray-500"
            >
              <div className="flex items-center gap-2">
                <Zap size={14} className="text-brand-green" />
                <span>Sin compromiso</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp size={14} className="text-brand-cyan" />
                <span>ROI en 30 días</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-brand-purple" />
                <span>Soporte 24/7</span>
              </div>
            </motion.div>
          </div>

          {/* Right — Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block relative"
          >
            {/* Branding Image Showcase */}
            <div className="relative w-full max-w-lg mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20 blur-[60px] animate-pulse" />
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-brand-cyan/30 to-brand-purple/30 opacity-50" />
              <div className="relative rounded-3xl overflow-hidden border border-brand-cyan/20 backdrop-blur-sm">
                <img
                  src="/branding.svg"
                  alt="SmartGrowth AI — Automatización y Consultoría en IA"
                  className="w-full h-auto"
                  loading="eager"
                />
                {/* Overlay glow */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
              </div>
              {/* Floating accent dots */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-brand-cyan/30 blur-sm"
              />
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 w-6 h-6 rounded-full bg-brand-purple/30 blur-sm"
              />
            </div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-20 glass-card rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <StatCounter end={150} suffix="+" label="Empresas transformadas" />
          <StatCounter end={98} suffix="%" label="Satisfacción del cliente" />
          <StatCounter end={40} suffix="%" label="Reducción de costos" />
          <StatCounter end={3} suffix="x" label="Aumento en eficiencia" />
        </motion.div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-dark to-transparent" />
    </section>
  )
}
