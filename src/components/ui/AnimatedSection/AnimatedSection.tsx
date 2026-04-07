import { type ReactNode } from 'react';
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
    rootMargin: '50px',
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
      ref={ref as React.RefObject<HTMLDivElement>}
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