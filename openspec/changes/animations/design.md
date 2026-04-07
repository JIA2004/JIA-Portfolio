# Design: Animations System

## Overview

This design document outlines the implementation of scroll-triggered section animations using IntersectionObserver with a reusable AnimatedSection wrapper component.

## Architecture Decisions

### 1. AnimatedSection Component

**Decision**: Create a wrapper component that encapsulates animation logic.

**Alternatives considered**:
- Direct hook usage in each component (leads to repeated boilerplate)
- HOC pattern (overkill for this use case)

**Rationale**: Cleaner JSX, reusable API, encapsulated logic, easier to maintain.

```typescript
// src/components/ui/AnimatedSection/AnimatedSection.tsx
interface AnimatedSectionProps {
  children: React.ReactNode;
  animation?: 'fade-up' | 'fade-left' | 'fade-right' | 'scale' | 'none';
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
  className?: string;
}
```

### 2. Animation Timing via CSS Custom Properties

**Decision**: Use CSS custom properties for timing configuration.

**Rationale**: Easy to adjust globally, consistent timing across components, CSS handles performance.

```css
--animation-duration: 400ms;
--animation-easing: ease-out;
--animation-delay: var(--delay, 0ms);
```

### 3. No opacity:0 Approach

**Decision**: Elements visible by default, animate to final state when visible.

**Rationale**:
- No FOUC (Flash of Unstyled Content)
- No layout shift on initial render
- Better accessibility (content visible immediately if JS fails)
- Simpler CSS (no need to reset initial state)

**Implementation**:
- Start at `opacity: 1` with final transform
- Animate to `opacity: 1` + different transform when visible
- Actually, the spec says NO opacity:0, so we need to reverse: start at opacity:1 + transform, animate to opacity:1 + no transform

### 4. CSS + IntersectionObserver (No External Libraries)

**Decision**: Native CSS animations driven by IntersectionObserver hook.

**Alternatives considered**:
- Framer Motion (adds ~30kb bundle)
- GSAP (adds ~60kb bundle)
- React Spring (adds ~15kb)

**Rationale**: Zero bundle impact, good performance, compositor-only properties.

---

## Implementation Details

### File: src/hooks/useIntersectionObserver.ts (FIX)

Current issue: The hook starts with `opacity: 0` when `animate=true` because `isVisible` starts as `false`.

Fix: Return a ref and `isInView` state. Don't manage opacity in the hook—the component handles its own animation state via CSS classes.

```typescript
// FIXED: Returns ref and inView state only
// Does NOT manage opacity—CSS handles animation
interface UseIntersectionObserverOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export function useIntersectionObserver(
  options: UseIntersectionObserverOptions = {}
): [RefObject<HTMLElement | null>, boolean] {
  const { threshold = 0.1, rootMargin = '50px', triggerOnce = true } = options;
  const elementRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnce) observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);

  return [elementRef, isInView];
}
```

### File: src/components/ui/AnimatedSection/AnimatedSection.tsx (NEW)

```typescript
import { useRef, type ReactNode } from 'react';
import { useIntersectionObserver } from '../../../hooks/useIntersectionObserver';
import styles from './AnimatedSection.module.css';

export type AnimationType = 'fade-up' | 'fade-left' | 'fade-right' | 'scale' | 'none';

export interface AnimatedSectionProps {
  children: ReactNode;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  threshold?: number;
  once?: boolean;
  className?: string;
}

export function AnimatedSection({
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 400,
  threshold = 0.1,
  once = true,
  className = '',
}: AnimatedSectionProps) {
  const [ref, isInView] = useIntersectionObserver({
    threshold,
    triggerOnce: once,
  });

  if (animation === 'none') {
    return <div className={className}>{children}</div>;
  }

  const animationClasses = [
    styles.animatedSection,
    styles[animation],
    isInView ? styles.visible : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      ref={ref}
      className={animationClasses}
      style={{
        '--animation-duration': `${duration}ms`,
        '--animation-delay': `${delay}ms`,
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
```

### File: src/components/ui/AnimatedSection/AnimatedSection.module.css (NEW)

```css
.animatedSection {
  opacity: 1;
  will-change: opacity, transform;
  animation-fill-mode: forwards;
}

.fade-up {
  transform: translateY(30px);
}

.fade-up.visible {
  animation: fadeUp var(--animation-duration) ease-out var(--animation-delay) forwards;
}

.fade-left {
  transform: translateX(-30px);
}

.fade-left.visible {
  animation: fadeInLeft var(--animation-duration) ease-out var(--animation-delay) forwards;
}

.fade-right {
  transform: translateX(30px);
}

.fade-right.visible {
  animation: fadeInRight var(--animation-duration) ease-out var(--animation-delay) forwards;
}

.scale {
  transform: scale(0.95);
}

.scale.visible {
  animation: scaleIn var(--animation-duration) ease-out var(--animation-delay) forwards;
}

@keyframes fadeUp {
  from {
    opacity: 1;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInLeft {
  from {
    opacity: 1;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 1;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 1;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .animatedSection {
    animation: none !important;
    transform: none !important;
    opacity: 1 !important;
  }
}
```

### File: src/styles/animations.css (MODIFY)

Add new keyframes that work with the NO opacity:0 approach:

```css
/* NEW: Animation keyframes that start from visible state */
@keyframes fadeUp {
  from {
    opacity: 1;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInLeft {
  from {
    opacity: 1;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 1;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 1;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
```

---

## Section Integration

### Hero Section (src/components/sections/Hero/Hero.tsx)

Entrance animations on page load (not scroll-triggered):

```tsx
import { AnimatedSection } from '../../ui/AnimatedSection';

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <AnimatedSection animation="fade-up" delay={0} duration={400}>
            <p className={styles.greeting}>{t('hero.greeting')}</p>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={100} duration={500}>
            <h1 className={styles.name}>{t('hero.name')}</h1>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={200} duration={400}>
            <p className={styles.tagline}>{t('hero.tagline')}</p>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={300} duration={400}>
            <Button variant="primary" size="lg" onClick={handleScrollToProjects}>
              {t('hero.cta')}
            </Button>
          </AnimatedSection>
        </div>

        <AnimatedSection animation="scale" delay={400} duration={600}>
          <div className={styles.imageWrapper}>
            <div className={styles.imageBorder}></div>
            <img src="/photo.jpg" alt="Juan Ignacio Aguirre" className={styles.image} />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
```

### About Section (src/components/sections/About/About.tsx)

```tsx
import { AnimatedSection } from '../../ui/AnimatedSection';

<AnimatedSection animation="fade-up">
  <h2>{t('about.title')}</h2>
</AnimatedSection>
<AnimatedSection animation="fade-up" delay={100}>
  <p>{t('about.description')}</p>
</AnimatedSection>
```

### Projects Section (src/components/sections/Projects/Projects.tsx)

Staggered animations for project cards:

```tsx
{projects.map((project, index) => (
  <AnimatedSection 
    key={project.id} 
    animation="fade-up" 
    delay={index * 100}
  >
    <ProjectCard project={project} />
  </AnimatedSection>
))}
```

### Skills, Experience, Contact Sections

Similar pattern: wrap each section's content with AnimatedSection.

---

## File Changes Summary

| File | Action | Description |
|------|--------|-------------|
| `src/hooks/useIntersectionObserver.ts` | MODIFY | Fix to not manage opacity; return ref + isInView only |
| `src/styles/animations.css` | MODIFY | Add new keyframes for no-opacity:0 approach |
| `src/components/ui/AnimatedSection/AnimatedSection.tsx` | NEW | Wrapper component with animation API |
| `src/components/ui/AnimatedSection/AnimatedSection.module.css` | NEW | Component styles |
| `src/components/ui/AnimatedSection/index.ts` | NEW | Barrel export |
| `src/components/sections/Hero/Hero.tsx` | MODIFY | Add AnimatedSection wrappers |
| `src/components/sections/Hero/Hero.module.css` | MODIFY | Add animation-related styles if needed |
| `src/components/sections/About/About.tsx` | MODIFY | Add AnimatedSection wrappers |
| `src/components/sections/Projects/Projects.tsx` | MODIFY | Add AnimatedSection with stagger |
| `src/components/sections/Skills/Skills.tsx` | MODIFY | Add AnimatedSection wrappers |
| `src/components/sections/Experience/Experience.tsx` | MODIFY | Add AnimatedSection wrappers |
| `src/components/sections/Contact/Contact.tsx` | MODIFY | Add AnimatedSection wrappers |

---

## Testing Strategy

### Manual Testing
- Scroll through all sections and verify animations trigger at correct threshold
- Test on mobile viewport
- Test with slow scroll to verify animation timing

### Visual Checks
- No FOUC (flash of unstyled content)
- Smooth 60fps animations
- No layout shift when sections become visible

### Accessibility
- Test with `prefers-reduced-motion: reduce` — all animations disabled
- Verify content visible without JavaScript

### Performance
- Lighthouse performance score check
- DevTools: verify only `opacity` and `transform` are animating
- Check compositor-only properties in DevTools > Layers

---

## Dependencies

- No new npm packages required
- Uses existing:
  - `useIntersectionObserver` hook (to be fixed)
  - CSS animations
  - CSS custom properties
