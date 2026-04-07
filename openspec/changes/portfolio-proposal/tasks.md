# Tasks: Portfolio Juan Ignacio Aguirre

## Phase 1: Project Setup & Foundation

- [ ] 1.1 Initialize Vite + React + TypeScript project with `npm create vite@latest . -- --template react-ts`
- [ ] 1.2 Install dependencies: `npm install react-i18next i18next`
- [ ] 1.3 Create `src/types/index.ts` with TypeScript interfaces (Project, Experience, Skill interfaces)
- [ ] 1.4 Create `src/styles/variables.css` with all CSS custom properties
- [ ] 1.5 Create `src/styles/global.css` with CSS reset and base styles
- [ ] 1.6 Create `src/styles/animations.css` with keyframes for fade-in, etc.
- [ ] 1.7 Configure `index.html` with Google Fonts (Inter, JetBrains Mono), meta tags, favicon
- [ ] 1.8 Update `tsconfig.json` with path aliases (`@/` → `src/`)
- [ ] 1.9 Copy CV files to `public/` folder (cv-es.pdf, cv-en.pdf)
- [ ] 1.10 Optimize and copy photo to `public/photo.jpg`

## Phase 2: Data Layer

- [ ] 2.1 Create `src/data/projects.ts` with Project interface and 4 project entries
- [ ] 2.2 Create `src/data/experience.ts` with Experience entries from CV
- [ ] 2.3 Create `src/data/skills.ts` with Skills grouped by category

## Phase 3: i18n Setup

- [ ] 3.1 Create `src/i18n/index.ts` with i18next configuration
- [ ] 3.2 Create `src/i18n/es.json` with all Spanish translations
- [ ] 3.3 Create `src/i18n/en.json` with all English translations
- [ ] 3.4 Test language switching works and persists to localStorage

## Phase 4: UI Components (Atomic)

- [ ] 4.1 Create `src/components/ui/Button/Button.tsx` with variants (primary, secondary, outline)
- [ ] 4.2 Create `src/components/ui/Button/Button.module.css`
- [ ] 4.3 Create `src/components/ui/Card/Card.tsx` with hover effects
- [ ] 4.4 Create `src/components/ui/Card/Card.module.css`
- [ ] 4.5 Create `src/components/ui/Badge/Badge.tsx` for tech stack tags
- [ ] 4.6 Create `src/components/ui/Badge/Badge.module.css`
- [ ] 4.7 Create `src/components/ui/LanguageToggle/LanguageToggle.tsx` with ES/EN flags
- [ ] 4.8 Create `src/components/ui/LanguageToggle/LanguageToggle.module.css`

## Phase 5: Layout Components

- [ ] 5.1 Create `src/components/layout/SEO/SEO.tsx` with meta tags (title, description, OG)
- [ ] 5.2 Create `src/components/layout/Header/Header.tsx` with nav links and LanguageToggle
- [ ] 5.3 Create `src/components/layout/Header/Header.module.css` (sticky positioning)
- [ ] 5.4 Create `src/components/layout/Footer/Footer.tsx` with social links
- [ ] 5.5 Create `src/components/layout/Footer/Footer.module.css`

## Phase 6: Hooks (Reusable Logic)

- [ ] 6.1 Create `src/hooks/useIntersectionObserver.ts` custom hook
- [ ] 6.2 Create `src/hooks/useScrollAnimation.ts` custom hook using IntersectionObserver

## Phase 7: Section Components

### Hero
- [ ] 7.1 Create `src/components/sections/Hero/Hero.tsx` (name, tagline, photo, CTA)
- [ ] 7.2 Create `src/components/sections/Hero/Hero.module.css` (responsive layout)
- [ ] 7.3 Add entrance animation

### About
- [ ] 7.4 Create `src/components/sections/About/About.tsx` (bio, stats)
- [ ] 7.5 Create `src/components/sections/About/About.module.css`

### Projects
- [ ] 7.6 Create `src/components/sections/Projects/Projects.tsx` (4 project cards)
- [ ] 7.7 Create `src/components/sections/Projects/Projects.module.css` (grid layout)
- [ ] 7.8 Create `src/components/sections/Projects/ProjectCard.tsx` (individual card)
- [ ] 7.9 Create `src/components/sections/Projects/ProjectCard.module.css`
- [ ] 7.10 Add link to OldLearn verification URL

### Skills
- [ ] 7.11 Create `src/components/sections/Skills/Skills.tsx` (categorized badges)
- [ ] 7.12 Create `src/components/sections/Skills/Skills.module.css` (visual categories)

### Experience
- [ ] 7.13 Create `src/components/sections/Experience/Experience.tsx` (timeline)
- [ ] 7.14 Create `src/components/sections/Experience/Experience.module.css` (timeline styling)

### Contact
- [ ] 7.15 Create `src/components/sections/Contact/Contact.tsx` (links, CV download)
- [ ] 7.16 Create `src/components/sections/Contact/Contact.module.css`

## Phase 8: Main App Assembly

- [ ] 8.1 Update `src/App.tsx` with all sections in correct order
- [ ] 8.2 Update `src/App.css` with layout styles
- [ ] 8.3 Update `src/main.tsx` with i18n provider
- [ ] 8.4 Create `AnimatedSection` wrapper component for scroll animations

## Phase 9: Animations & Polish

- [ ] 9.1 Add fade-in animations on scroll using IntersectionObserver
- [ ] 9.2 Add hover effects on project cards (scale, shadow)
- [ ] 9.3 Add smooth scroll to sections
- [ ] 9.4 Add focus-visible styles for accessibility
- [ ] 9.5 Test animations on mobile (reduced motion preference)

## Phase 10: SEO & Meta

- [ ] 10.1 Add Open Graph meta tags (og:title, og:description, og:image, og:url)
- [ ] 10.2 Add Twitter Card meta tags
- [ ] 10.3 Add canonical URL
- [ ] 10.4 Test with social media debuggers

## Phase 11: Accessibility Audit

- [ ] 11.1 Verify color contrast (4.5:1 minimum)
- [ ] 11.2 Test keyboard navigation (Tab order)
- [ ] 11.3 Add aria-labels where needed
- [ ] 11.4 Test with screen reader (VoiceOver/NVDA)

## Phase 12: Performance Optimization

- [ ] 12.1 Optimize images (WebP conversion, compression)
- [ ] 12.2 Add lazy loading for images below fold
- [ ] 12.3 Minimize CSS bundle
- [ ] 12.4 Run Lighthouse audit (target: ≥90 all categories)

## Phase 13: Vercel Deployment

- [ ] 13.1 Create `vercel.json` configuration
- [ ] 13.2 Connect to Vercel and deploy preview
- [ ] 13.3 Test production build locally (`npm run build && npm run preview`)
- [ ] 13.4 Deploy to production
- [ ] 13.5 Verify live site works correctly

## Phase 14: Final Verification

- [ ] 14.1 Test all links (internal and external)
- [ ] 14.2 Test language toggle (ES ↔ EN)
- [ ] 14.3 Test CV download (ES and EN)
- [ ] 14.4 Test responsive on mobile (375px)
- [ ] 14.5 Test responsive on tablet (768px)
- [ ] 14.6 Test responsive on desktop (1440px)
- [ ] 14.7 Verify no console errors
- [ ] 14.8 Final Lighthouse audit on production

---

## Implementation Order

```
Phase 1 (Setup) → Phase 2 (Data) → Phase 3 (i18n) → Phase 4 (UI Atoms)
    → Phase 5 (Layout) → Phase 6 (Hooks) → Phase 7 (Sections)
    → Phase 8 (Assembly) → Phase 9 (Polish) → Phase 10-11 (Audit)
    → Phase 12 (Performance) → Phase 13-14 (Deploy & Verify)
```

---

## Estimated Total: 68 tasks

**Priority order for MVP:**
1. Phases 1-8 (core functionality)
2. Phase 3 (i18n - critical for requirements)
3. Phase 7 sections (content visible)
4. Phase 9 (animations - polish)
5. Phases 10-14 (SEO, a11y, perf, deploy)
