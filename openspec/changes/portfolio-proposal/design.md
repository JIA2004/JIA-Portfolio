# Design: Portfolio Juan Ignacio Aguirre

## Technical Approach

Portfolio SPA (Single Page Application) construido con React 18 + TypeScript + Vite. Arquitectura basada en componentes con separación clara entre presentación y lógica. i18n con react-i18next, estilos con CSS Modules, animaciones nativas con CSS + Intersection Observer.

---

## Architecture Decisions

### Decision: React + TypeScript sobre Vanilla HTML/CSS

**Choice**: React 18 + TypeScript como framework principal
**Alternatives considered**: Vanilla HTML/CSS/JS, Next.js
**Rationale**: 
- Demuestra habilidades técnicas reales (React/TS es el stack que Juan quiere mostrar)
- TypeScript proporciona type safety para evitar bugs
- Componentes reutilizables reducen duplicación
- Vite ofrece hot-reload rápido durante desarrollo

### Decision: CSS Modules sobre Tailwind CSS

**Choice**: CSS Modules con variables CSS custom properties
**Alternatives considered**: Tailwind CSS, Styled Components, CSS-in-JS
**Rationale**:
- Demuestra mastery de CSS vanilla (no依赖 de framework de utilidades)
- Variables CSS permiten theming consistente y fácilmente modificable
- CSS Modules evitan conflictos de nombres en producción
- Scope lokal pada setiap component

### Decision: react-i18next sobre implementación manual

**Choice**: react-i18next para internacionalización
**Alternatives considered**: Implementación manual con context, next-i18next
**Rationale**:
- Librería madurada y testeada en producción
- Separación limpia entre archivos de traducción y código
- Lazy loading de idiomas
- Soporte para pluralización y interpolation

### Decision: Animaciones CSS nativas sobre librería externa

**Choice**: CSS transitions + Intersection Observer API
**Alternatives considered**: Framer Motion, GSAP, React Spring
**Rationale**:
- Zero dependencies adicionales
- 60fps nativo del navegador
- Intersection Observer para scroll animations sin scroll listeners
- Reduce bundle size

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        App.tsx                               │
│  ┌─────────────────────────────────────────────────────────┐│
│  │                    Header                               ││
│  │  [Logo]        [Nav Links]              [Lang Toggle]  ││
│  └─────────────────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────┐│
│  │                    Main Content                        ││
│  │  ┌───────────┐ ┌───────────┐ ┌───────────┐             ││
│  │  │   Hero    │ │   About   │ │  Projects │             ││
│  │  └───────────┘ └───────────┘ └───────────┘             ││
│  │  ┌───────────┐ ┌───────────┐                          ││
│  │  │  Skills   │ │Experience │                          ││
│  │  └───────────┘ └───────────┘                          ││
│  │  ┌───────────┐                                        ││
│  │  │  Contact  │                                        ││
│  │  └───────────┘                                        ││
│  └─────────────────────────────────────────────────────────┘│
│  ┌─────────────────────────────────────────────────────────┐│
│  │                    Footer                               ││
│  │  [Social Links]              [Copyright]                ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

---

## File Structure

```
portfolio/
├── public/
│   ├── cv-es.pdf              # CV en español
│   ├── cv-en.pdf              # CV en inglés
│   └── photo.jpg              # Foto optimizada (<100KB)
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header/
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Header.module.css
│   │   │   │   └── index.ts
│   │   │   ├── Footer/
│   │   │   │   ├── Footer.tsx
│   │   │   │   ├── Footer.module.css
│   │   │   │   └── index.ts
│   │   │   └── SEO/
│   │   │       ├── SEO.tsx
│   │   │       └── index.ts
│   │   ├── sections/
│   │   │   ├── Hero/
│   │   │   │   ├── Hero.tsx
│   │   │   │   ├── Hero.module.css
│   │   │   │   └── index.ts
│   │   │   ├── About/
│   │   │   ├── Projects/
│   │   │   ├── Skills/
│   │   │   ├── Experience/
│   │   │   └── Contact/
│   │   └── ui/
│   │       ├── Button/
│   │       │   ├── Button.tsx
│   │       │   ├── Button.module.css
│   │       │   └── index.ts
│   │       ├── Card/
│   │       ├── Badge/
│   │       ├── LanguageToggle/
│   │       └── AnimatedSection/
│   ├── hooks/
│   │   ├── useScrollAnimation.ts
│   │   └── useIntersectionObserver.ts
│   ├── i18n/
│   │   ├── index.ts
│   │   ├── es.json
│   │   └── en.json
│   ├── data/
│   │   ├── projects.ts
│   │   ├── experience.ts
│   │   └── skills.ts
│   ├── styles/
│   │   ├── variables.css      # CSS custom properties
│   │   ├── global.css         # Reset + base styles
│   │   └── animations.css     # Keyframes
│   ├── types/
│   │   └── index.ts           # TypeScript interfaces
│   ├── App.tsx
│   ├── App.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .eslintrc.cjs
└── .prettierrc
```

---

## Component Specifications

### Header

```tsx
// Header.tsx
interface HeaderProps {
  currentLang: 'es' | 'en';
  onLanguageChange: (lang: 'es' | 'en') => void;
}

// Comportamiento:
// - Sticky en desktop (position: sticky)
// - Fixed en mobile durante scroll
// - Nav links con smooth scroll a secciones
// - Language toggle con flag icons
```

### Hero

```tsx
// Hero.tsx
interface HeroProps {
  name: string;          // "Juan Ignacio Aguirre"
  tagline: string;      // "Full-Stack Developer. Results First."
  photoUrl: string;     // "/photo.jpg"
  ctaText: string;      // "Contáctame" / "Contact Me"
  onCTAClick: () => void; // Scroll to contact
}

// Comportamiento:
// - Layout: horizontal desktop, vertical mobile
// - Foto circular con border accent
// - Animación de entrada (fade-in + translateY)
```

### Projects

```tsx
// projects.ts
interface Project {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  stack: string[];
  impact: string;
  impactEn: string;
  verificationUrl?: string;
}

const projects: Project[] = [
  {
    id: 'ecommerce',
    title: 'E-commerce Full-Stack',
    titleEn: 'Full-Stack E-commerce',
    stack: ['React', 'Spring Boot', 'PostgreSQL', 'JWT'],
    // ...
  },
  // ... más proyectos
];
```

### Language Toggle

```tsx
// LanguageToggle.tsx
interface LanguageToggleProps {
  currentLang: 'es' | 'en';
  onChange: (lang: 'es' | 'en') => void;
}

// Comportamiento:
// - Muestra flag actual (🇦🇷 o 🇺🇸)
// - Click alterna entre ES/EN
// - Persiste en localStorage
// - Transición suave (no flash)
```

---

## Data Flow

```
┌──────────────┐
│   i18n.json  │ (archivos de traducción)
└──────┬───────┘
       │
       ▼
┌──────────────┐     ┌──────────────┐
│   useTranslation  │────▶│  Components  │
│   (react-i18next) │     │  (render)    │
└──────────────────┘     └──────────────┘

┌──────────────┐
│  localStorage │ (persistencia idioma)
└──────────────┘
       │
       ▼
┌──────────────┐
│  App.tsx    │ (lee idioma inicial)
└──────────────┘
```

---

## CSS Variables (variables.css)

```css
:root {
  /* Colors */
  --color-primary: #7C3AED;
  --color-primary-dark: #5B21B6;
  --color-primary-light: #A78BFA;
  
  --color-background: #09090B;
  --color-surface: #18181B;
  --color-surface-elevated: #27272A;
  
  --color-text-primary: #FAFAFA;
  --color-text-secondary: #A1A1AA;
  --color-text-muted: #71717A;
  
  --color-accent: #A78BFA;
  --color-success: #22C55E;
  --color-error: #EF4444;
  
  /* Spacing */
  --space-xs: 0.25rem;   /* 4px */
  --space-sm: 0.5rem;    /* 8px */
  --space-md: 1rem;      /* 16px */
  --space-lg: 2rem;      /* 32px */
  --space-xl: 4rem;      /* 64px */
  --space-2xl: 6rem;     /* 96px */
  
  /* Typography */
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;
  --text-5xl: 3rem;
  
  /* Layout */
  --max-width: 1200px;
  --header-height: 80px;
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 200ms ease;
  --transition-slow: 300ms ease;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.5);
  --shadow-glow: 0 0 20px rgba(124, 58, 237, 0.3);
}
```

---

## SEO Implementation

```tsx
// SEO.tsx
interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

// In index.html:
// <link rel="preconnect" href="https://fonts.googleapis.com">
// <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
// <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">

// Meta tags:
// - title: "Juan Ignacio Aguirre | Full-Stack Developer"
// - description: "Full-Stack Developer especializado en React y Spring Boot. Resultados comprobados en proyectos de e-commerce y aplicaciones full-stack."
// - og:image: "/og-image.jpg" (1200x630)
// - twitter:card: "summary_large_image"
```

---

## Testing Strategy

| Layer | What to Test | Approach |
|-------|-------------|----------|
| Unit | Componentes UI individually | Testing Library + Jest |
| Integration | i18n switching, data flow | Testing Library |
| Accessibility | Keyboard nav, screen reader | axe-core |
| Visual | Responsiveness | Manual + browser DevTools |
| E2E | Full user flow | Playwright |

**Para MVP inicial**: Testing manual focus. Testing automatizado post-MVP.

---

## Deployment Configuration

### Vercel (vercel.json)

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### GitHub Actions (deploy.yml)

```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

---

## Migration / Rollout

**No migration required** - Static site, no database.

Rollout plan:
1. Deploy a preview URL para review
2. Testing manual en staging
3. Deploy a producción cuando aprobado
4. DNS switch si usa dominio custom

---

## Open Questions

- [x] ~~¿Dominio custom o subdominio de Vercel?~~ → User confirmó Vercel
- [x] ~~¿CVs como PDFs locales o links externos?~~ → User confirmó copiar al proyecto
- [x] ~~¿Gentleman.Dots incluido?~~ → User confirmó NO, usar E-commerce/Carpooling/OldLearn/Personal

---

## Build Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint

# Format
npm run format
```
