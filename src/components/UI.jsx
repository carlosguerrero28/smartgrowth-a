import { useEffect, useRef, useState } from 'react'

export function useInView(options = {}) {
  const ref = useRef(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true)
        if (!options.repeat) observer.disconnect()
      } else if (options.repeat) {
        setIsInView(false)
      }
    }, { threshold: options.threshold || 0.1, ...options })

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return [ref, isInView]
}

export function AnimatedSection({ children, className = '', delay = 0 }) {
  const [ref, isInView] = useInView()

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export function Logo({ className = '', useImage = false }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {useImage ? (
        <img
          src="/branding.svg"
          alt="SmartGrowth AI"
          className="h-10 w-auto rounded-lg"
          loading="eager"
        />
      ) : (
        <div className="relative w-10 h-10">
          <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
            <defs>
              <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00D4FF" />
                <stop offset="100%" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
            <path d="M32 4L56 18V46L32 60L8 46V18L32 4Z" stroke="url(#logo-grad)" strokeWidth="3" fill="none" />
            <path d="M32 20L32 44M24 28L32 20L40 28" stroke="url(#logo-grad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
      <div>
        <span className="text-xl font-bold text-white font-heading tracking-tight">
          Smart<span className="gradient-text">Growth</span>
        </span>
        <span className="text-xl font-bold gradient-text ml-1">AI</span>
      </div>
    </div>
  )
}

export function SectionLabel({ children }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-cyan/30 bg-brand-cyan/5 mb-6">
      <div className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
      <span className="text-brand-cyan text-sm font-medium tracking-wider uppercase">{children}</span>
    </div>
  )
}

export function SectionTitle({ children, subtitle }) {
  return (
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-4">{children}</h2>
      {subtitle && <p className="text-lg text-gray-400 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  )
}
