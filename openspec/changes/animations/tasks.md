# Tasks: Animations System Implementation

## Phase 1: Fix and Foundation

### Task 1.1: Fix useIntersectionObserver hook [x]
**File**: `src/hooks/useIntersectionObserver.ts`
- Remove opacity:0 approach
- Return ref and isInView state only
- Do NOT manage opacity in the hook—CSS handles animation

### Task 1.2: Add CSS keyframes [x]
**File**: `src/styles/animations.css`
- Add keyframes that start from opacity:1 (no opacity:0)
- fadeUp: from translateY(30px), to translateY(0)
- fadeInLeft: from translateX(-30px), to translateX(0)
- fadeInRight: from translateX(30px), to translateX(0)
- scaleIn: from scale(0.95), to scale(1)

### Task 1.3: Add prefers-reduced-motion support [x]
**File**: `src/styles/animations.css`
- Add media query for prefers-reduced-motion: reduce
- Disable all animations when enabled

---

## Phase 2: Create AnimatedSection Component

### Task 2.1: Create AnimatedSection component [x]
**File**: `src/components/ui/AnimatedSection/AnimatedSection.tsx`
- Props: children, animation (fade-up|fade-left|fade-right|scale|none), delay, duration, threshold, once, className
- Use useIntersectionObserver hook internally
- Apply animation classes based on isInView state

### Task 2.2: Create AnimatedSection styles [x]
**File**: `src/components/ui/AnimatedSection/AnimatedSection.module.css`
- Base .animatedSection with opacity:1 and will-change
- Animation classes (.fade-up, .fade-left, .fade-right, .scale)
- .visible state for triggered animations
- prefers-reduced-motion media query

### Task 2.3: Create barrel export [x]
**File**: `src/components/ui/AnimatedSection/index.ts`
- Export AnimatedSection component
- Export types

### Task 2.4: Add stagger delay CSS classes [x]
**File**: `src/components/ui/AnimatedSection/AnimatedSection.module.css`
- Add utility classes for stagger delays: .delay-100, .delay-200, .delay-300, .delay-400

---

## Phase 3: Implement Hero Animations

### Task 3.1: Modify Hero component [x]
**File**: `src/components/sections/Hero/Hero.tsx`
- Import AnimatedSection
- Wrap greeting with AnimatedSection (fade-up, delay: 0, duration: 400)
- Wrap name with AnimatedSection (fade-up, delay: 100, duration: 500)
- Wrap tagline with AnimatedSection (fade-up, delay: 200, duration: 400)
- Wrap CTA button with AnimatedSection (fade-up, delay: 300, duration: 400)
- Wrap photo with AnimatedSection (scale, delay: 400, duration: 600)

### Task 3.2: Modify Hero styles [x]
**File**: `src/components/sections/Hero/Hero.module.css`
- Add animation-related CSS if needed
- Ensure proper z-index and positioning for animated elements

---

## Phase 4: Implement Section Animations

### Task 4.1: About section animations [x]
**Files**: `src/components/sections/About/About.tsx`, `src/components/sections/About/About.module.css`
- Wrap title with AnimatedSection (fade-up)
- Wrap description with AnimatedSection (fade-up, delay: 100)
- Wrap stats with AnimatedSection (fade-up, delay: 200, stagger for each stat)

### Task 4.2: Projects section animations [x]
**Files**: `src/components/sections/Projects/Projects.tsx`, `src/components/sections/Projects/Projects.module.css`
- Wrap each ProjectCard with AnimatedSection
- Use stagger delay: index * 100ms for each card

### Task 4.3: Skills section animations [x]
**Files**: `src/components/sections/Skills/Skills.tsx`, `src/components/sections/Skills/Skills.module.css`
- Wrap each skill category with AnimatedSection
- Use stagger delay for categories

### Task 4.4: Experience section animations [x]
**Files**: `src/components/sections/Experience/Experience.tsx`, `src/components/sections/Experience/Experience.module.css`
- Wrap each timeline item with AnimatedSection
- Use stagger delay for timeline entries

### Task 4.5: Contact section animations [x]
**Files**: `src/components/sections/Contact/Contact.tsx`, `src/components/sections/Contact/Contact.module.css`
- Wrap contact links with AnimatedSection
- Use stagger delay for links

---

## Phase 5: Testing and Verification

### Task 5.1: Run build [x]
- Run `npm run build` or equivalent
- Verify no build errors
- Verify TypeScript compilation passes

### Task 5.2: Scroll testing [ ]
- Open in browser
- Scroll through all sections
- Verify animations trigger correctly at viewport threshold
- Verify animation timing and stagger effects

### Task 5.3: Reduced motion testing [ ]
- Open browser devtools
- Toggle prefers-reduced-motion: reduce
- Verify all animations disabled
- Verify content remains visible

### Task 5.4: Lighthouse performance check [ ]
- Run Lighthouse audit
- Verify performance score acceptable
- Verify no layout shift issues

---

## Task Count Summary

| Phase | Tasks |
|-------|-------|
| Phase 1: Fix and Foundation | 3 |
| Phase 2: AnimatedSection Component | 4 |
| Phase 3: Hero Animations | 2 |
| Phase 4: Section Animations | 5 |
| Phase 5: Testing and Verification | 4 |
| **Total** | **18** |