# Proposal: Portfolio Personal Juan Ignacio Aguirre

## Intent

Crear un portfolio web profesional de alto impacto que demuestre las habilidades técnicas de Juan como developer senior, orientando el mensaje hacia **resultados de negocio** (no solo técnica) para captar la atención de CTOs y founders. El sitio debe funcionar como carta de presentación técnica y herramienta de adquisición de clientes/empleo.

## Scope

### In Scope
- **Hero Section**: Nombre, tagline profesional ("Full-Stack Developer. Results First."), foto circular, CTA a contacto
- **About Section**: Bio de 2-3 párrafos enfocada en valor de negocio, no solo skills técnicos
- **Proyectos Destacados**: 4 casos de estudio (E-commerce Full-Stack, Carpooling, OldLearn, Proyectos Personales) con métricas de resultado
- **Skills/Stack**: Visualización de tecnologías (no lista aburrida) con categorías claras
- **Experiencia**: Timeline de roles con énfasis en achievements medibles
- **Contacto**: Links a LinkedIn, GitHub, email, descarga de CV (ES/EN)
- **i18n**: Toggle español/inglés con persistencia en localStorage
- **Responsive**: Mobile-first, desktop-optimized
- **Animaciones sutiles**: Micro-interacciones que demuestren atención al detalle (sin ser excesivo)

### Out of Scope
- Blog o sección de artículos
- Sistema de comentarios
- Panel de admin o CMS
- Integración con CRM o email marketing
- Multi-idioma más allá de ES/EN

## Approach

### Tech Stack
- **Framework**: React 18 + TypeScript
- **Bundler**: Vite (rápido, moderno)
- **Styling**: CSS Modules con variables CSS (no Tailwind - demuestra CSS vanilla mastery)
- **i18n**: react-i18next
- **Animaciones**: CSS transitions + Intersection Observer para scroll animations
- **Build**: GitHub Pages o Vercel-ready

### Arquitectura de Componentes
```
src/
├── components/
│   ├── layout/
│   │   ├── Header/
│   │   ├── Footer/
│   │   └── SEO/
│   ├── sections/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Projects/
│   │   ├── Skills/
│   │   ├── Experience/
│   │   └── Contact/
│   └── ui/
│       ├── Button/
│       ├── Card/
│       ├── Badge/
│       └── LanguageToggle/
├── hooks/
│   └── useScrollAnimation.ts
├── i18n/
│   ├── es.json
│   └── en.json
├── styles/
│   ├── variables.css
│   └── global.css
└── data/
    ├── projects.ts
    ├── experience.ts
    └── skills.ts
```

### Estrategia de Diseño

**Paleta de Color**:
- Primary: `#7C3AED` (violet-600)
- Primary Dark: `#5B21B6` (violet-800)
- Background: `#09090B` (zinc-950)
- Surface: `#18181B` (zinc-900)
- Text Primary: `#FAFAFA` (zinc-50)
- Text Secondary: `#A1A1AA` (zinc-400)
- Accent: `#A78BFA` (violet-400)

**Tipografía**:
- Headings: Inter (weight 700-800) - bold, moderno, técnico
- Body: Inter (weight 400-500)
- Monospace accents: JetBrains Mono para labels técnicos

**Layout**:
- Grid de 12 columnas con gap consistente
- Máximo 1200px de contenido
- Padding generoso para respiración visual
- Secciones alternadas (dark/surface) para ritmo

**Animaciones** (sutiles, profesionales):
- Fade-in on scroll (opacity + translateY)
- Hover states en cards (scale 1.02 + shadow)
- Smooth scroll entre secciones
- Language toggle con transición suave
- Sin animaciones distractoras ni loading spinners

## Affected Areas

| Área | Impacto | Descripción |
|------|---------|-------------|
| `src/` | Nuevo | Código fuente completo del portfolio |
| `public/` | Nuevo | Assets estáticos (foto optimizada) |
| `index.html` | Modificado | Meta tags para SEO |
| `.github/workflows/` | Nuevo | Deploy a GitHub Pages |

## Risks

| Riesgo | Probabilidad | Mitigación |
|--------|--------------|------------|
| Contenido de CV desactualizado | Bajo | Verificar info con Juan antes de deploy |
| Foto no optimizada para web | Bajo | Usar imagen con quality >80, lazy loading |
| i18n incompleto | Medio | Review exhaustivo de ambos idiomas |
| Performance en mobile | Medio | Lighthouse audit antes de deploy |

## Rollback Plan

1. Mantener backup del commit anterior en Git
2. Si hay problemas post-deploy: `git revert HEAD`
3. Si el diseño no convence: feature branch permite iteración sin afectar main
4. Despliegue atómico en Vercel/GitHub Pages permite rollback instantáneo

## Dependencies

- React 18
- TypeScript 5
- Vite 5
- react-i18next

## Success Criteria

- [ ] Lighthouse score ≥ 90 en Performance, Accessibility, Best Practices, SEO
- [ ] Portfolio visible en móvil sin scroll horizontal
- [ ] Toggle de idioma funciona instantáneamente (<100ms)
- [ ] Todos los links externos funcionan (LinkedIn, GitHub, email)
- [ ] CV descargable en ambos idiomas
- [ ] Animaciones suaves sin jank (60fps)
- [ ] Sin errores en consola
- [ ] SEO meta tags correctos (Open Graph, Twitter cards)
