# SmartGrowth AI — Website

Landing page corporativa para SmartGrowth AI, empresa de automatización y consultoría en inteligencia artificial en Colombia.

## 🚀 Stack Tecnológico

- **React 19** — UI library
- **Vite 8** — Build tool & dev server
- **Tailwind CSS 4** — Utility-first CSS
- **Framer Motion** — Animaciones fluidas
- **Lucide React** — Iconografía moderna

## 📁 Estructura

```
smartgrowth-ai/
├── public/
│   ├── favicon.svg          # Favicon hexagonal con gradiente
│   ├── branding.jpeg        # Logo/branding oficial
│   └── hero-video.mp4       # (opcional) Video de fondo hero
├── src/
│   ├── components/
│   │   ├── UI.jsx           # Componentes reutilizables (Logo, SectionLabel, etc.)
│   │   ├── ScrollProgress.jsx # Barra de progreso de scroll
│   │   ├── Navbar.jsx       # Navegación responsive con blur
│   │   ├── Hero.jsx         # Hero con partículas, hexágonos flotantes, stats
│   │   ├── Services.jsx     # 4 cards de servicios con métricas
│   │   ├── HowItWorks.jsx   # Proceso en 4 pasos visual
│   │   ├── Benefits.jsx     # Beneficios + casos de uso
│   │   ├── Dashboard.jsx    # Mockup BI con KPIs animados
│   │   ├── TechStack.jsx    # Stack tecnológico por categoría
│   │   ├── Testimonials.jsx # Carrusel de testimonios
│   │   ├── Pricing.jsx      # 3 planes con toggle anual/mensual
│   │   ├── CTASection.jsx   # Formulario de captura de leads
│   │   ├── Footer.jsx       # Footer completo con links
│   │   └── Chatbot.jsx      # Chatbot flotante con respuestas predefinidas
│   ├── App.jsx              # Componente principal
│   ├── main.jsx             # Entry point
│   └── index.css            # Tailwind + animaciones personalizadas
├── index.html               # HTML con SEO optimizado
├── vite.config.js           # Configuración Vite + Tailwind
└── package.json
```

## 🎨 Branding

- **Fondo**: `#0A0A1A` (dark) / `#050510` (darker)
- **Cyan**: `#00D4FF` — Color primario
- **Púrpura**: `#7C3AED` — Acento secundario
- **Verde**: `#00FF88` — Éxito / datos
- **Magenta**: `#FF006E` — Destacados
- **Tipografía**: Space Grotesk (headings) / Inter (body)

## ▶️ Iniciar

```bash
npm install
npm run dev     # → http://localhost:5173
npm run build   # → dist/
npm run preview # → Preview de producción
```

## 🎬 Video de Fondo (Opcional)

Coloca un archivo `hero-video.mp4` en `/public/`. El componente Hero lo detecta automáticamente con:
- Autoplay, muted, loop
- Lazy loading (preload="none")
- Fallback: no afecta la carga si no existe
- Opacidad reducida (20%) para no competir con el contenido

### Recursos de video recomendados:
- [Pexels Videos](https://www.pexels.com/videos/) — Gratis, sin atribución
- [Coverr](https://coverr.co) — Videos de fondo gratuitos
- [Mixkit](https://mixkit.co) — Clips de tecnología/AI

## 📱 Responsive

Breakpoints: `sm:640px`, `md:768px`, `lg:1024px`, `xl:1280px`

## 🔧 Integraciones Pendientes

- [ ] Conectar formulario CTA con CRM (HubSpot, Salesforce)
- [ ] Implementar chatbot con API real (OpenAI, Dialogflow)
- [ ] Agregar Google Analytics / GTM
- [ ] Configurar dominio y SSL
- [ ] Agregar video hero real
- [ ] Integrar reCAPTCHA en formulario

## 🚀 Deploy

```bash
# Build para producción
npm run build

# Subir dist/ a cualquier hosting:
# - Vercel: vercel --prod
# - Netlify: netlify deploy --prod --dir=dist
# - AWS S3: aws s3 sync dist/ s3://tu-bucket
```
