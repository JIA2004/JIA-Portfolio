# Proposal: Portfolio Animations

## Intent

Add professional, subtle scroll-triggered and entrance animations to enhance the portfolio UX without impacting bundle size. The current implementation has a broken `useIntersectionObserver` hook that hides elements with `opacity:0`, causing FOUC (Flash of Unstyled Content). This fix addresses accessibility concerns while improving perceived performance and polish.

## Scope

### In Scope
- Fix broken `useIntersectionObserver` hook (replace opacity:0 with proper IntersectionObserver)
- Create new `AnimatedSection` wrapper component
- Add new CSS keyframes in `src/styles/animations.css`
- Implement animations for all 6 sections: Hero, About, Projects, Skills, Experience, Contact
- Add `prefers-reduced-motion` support for accessibility
- Use `will-change` for compositor optimization

### Out of Scope
- Complex animation libraries (GSAP, Framer Motion)
- Parallax effects
- Mouse-following animations
- Animated background effects
- Performance testing with Lighthouse

## Approach

Use vanilla CSS animations + IntersectionObserver (zero bundle impact). The hook will toggle a `.visible` class when elements enter viewport instead of hiding with opacity. All animations use `ease-out` easing with durations between 400-600ms.

Key technical decisions:
1. NO `opacity:0` initial state - use proper visibility tracking
2. Add `prefers-reduced-motion` media query support
3. Use `will-change: transform, opacity` for compositor optimization
4. Threshold: 0.1 for early trigger
5. Stagger system: 100ms delay between list items

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `src/hooks/useIntersectionObserver.ts` | Modified | Fix broken hook - remove opacity:0 hiding |
| `src/components/ui/AnimatedSection/` | New | Wrapper component for scroll animations |
| `src/styles/animations.css` | Modified | Add new keyframes (fade-up, fade-left, scale-in) |
| `src/components/sections/Hero/Hero.tsx` | Modified | Add entrance animations on load |
| `src/components/sections/Hero/Hero.module.css` | Modified | Add animation delay classes |
| `src/components/sections/About/About.tsx` | Modified | Add scroll-triggered animations |
| `src/components/sections/About/About.module.css` | Modified | Add animation classes |
| `src/components/sections/Projects/Projects.tsx` | Modified | Add scroll-triggered animations |
| `src/components/sections/Projects/Projects.module.css` | Modified | Add animation + stagger classes |
| `src/components/sections/Skills/Skills.tsx` | Modified | Add scroll-triggered animations |
| `src/components/sections/Skills/Skills.module.css` | Modified | Add animation + stagger classes |
| `src/components/sections/Experience/Experience.tsx` | Modified | Add scroll-triggered animations |
| `src/components/sections/Experience/Experience.module.css` | Modified | Add animation + stagger classes |
| `src/components/sections/Contact/Contact.tsx` | Modified | Add scroll-triggered animations |
| `src/components/sections/Contact/Contact.module.css` | Modified | Add animation + stagger classes |

## Animation Details by Section

### Hero (on page load)
- Greeting: fade-up 400ms, delay 0ms
- Name: fade-up 500ms, delay 100ms
- Tagline: fade-up 400ms, delay 200ms
- CTA: fade-up 400ms, delay 300ms
- Photo: scale-in 600ms, delay 400ms

### About (on scroll)
- Title: fade-up 400ms
- Description: fade-up 400ms, delay 100ms
- Stats cards: stagger fade-up 400ms each, 0/150/300ms delays

### Projects (on scroll)
- Title: fade-up 400ms
- Cards: stagger fade-up 400ms, 0/100/200/300ms delays

### Skills (on scroll)
- Title: fade-up 400ms
- Categories: stagger fade-up 400ms, 0/150/300/450ms delays

### Experience (on scroll)
- Title: fade-up 400ms
- Timeline items: stagger fade-left 500ms, 0/200ms delays

### Contact (on scroll)
- Title: fade-up 400ms
- Links: stagger fade-up 400ms, 0/100/200ms delays
- CV buttons: fade-up 400ms, delay 300ms

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Animations cause jank on low-end devices | Medium | Use `will-change`, test on mobile |
| FOUC still occurs if JS fails to load | Low | CSS fallback state is visible by default |
| `prefers-reduced-motion` not respected | Low | Add media query check in CSS |
| Performance impact from too many animated elements | Low | Use transform/opacity only, no layout changes |

## Rollback Plan

1. Revert all CSS files to previous state
2. Revert `useIntersectionObserver.ts` to original (with opacity:0)
3. Remove `AnimatedSection` component
4. No changes needed to section JSX files - just remove animation classes

## Success Criteria

- [ ] Hero section animations play on page load without jank
- [ ] All scroll-triggered sections animate when entering viewport
- [ ] Staggered animations work correctly for lists (Projects, Skills, Experience)
- [ ] `prefers-reduced-motion: reduce` disables all animations
- [ ] No FOUC - content visible before JS loads
- [ ] Bundle size unchanged (CSS-only approach)
- [ ] All 6 sections have working animations
