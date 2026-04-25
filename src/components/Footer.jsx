import React from 'react'
import { Logo } from './UI'
import { ArrowUp } from 'lucide-react'

const links = {
  Servicios: [
    { label: 'Automatización IA', href: '#servicios' },
    { label: 'Consultoría', href: '#servicios' },
    { label: 'Desarrollo de Apps', href: '#servicios' },
    { label: 'Business Intelligence', href: '#servicios' },
  ],
  Empresa: [
    { label: 'Cómo Funciona', href: '#como-funciona' },
    { label: 'Beneficios', href: '#beneficios' },
    { label: 'Testimonios', href: '#testimonios' },
    { label: 'Planes', href: '#pricing' },
  ],
  Recursos: [
    { label: 'Blog', href: '#' },
    { label: 'Casos de Éxito', href: '#' },
    { label: 'Documentación', href: '#' },
    { label: 'Centro de Ayuda', href: '#' },
  ],
}

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer id="contacto" className="relative bg-brand-darker border-t border-brand-border">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Logo className="mb-6" />
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Transformamos empresas colombianas con soluciones de inteligencia artificial
              de clase mundial. Automatización, consultoría, desarrollo y BI.
            </p>
            <div className="flex gap-4">
              {['LinkedIn', 'Twitter', 'GitHub', 'YouTube'].map((social, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-brand-dark border border-brand-border flex items-center justify-center text-gray-500 hover:text-brand-cyan hover:border-brand-cyan/30 transition-all"
                  aria-label={social}
                >
                  <span className="text-xs font-bold">{social[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-white font-bold font-heading mb-4">{title}</h4>
              <ul className="space-y-3">
                {items.map((item, i) => (
                  <li key={i}>
                    <a
                      href={item.href}
                      className="text-sm text-gray-500 hover:text-brand-cyan transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-600">
            © {new Date().getFullYear()} SmartGrowth AI. Todos los derechos reservados.
          </div>
          <div className="flex items-center gap-6 text-sm text-gray-600">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacidad</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Términos</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Cookies</a>
          </div>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl border border-brand-border flex items-center justify-center text-gray-500 hover:text-brand-cyan hover:border-brand-cyan/30 transition-all"
            aria-label="Volver arriba"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}
