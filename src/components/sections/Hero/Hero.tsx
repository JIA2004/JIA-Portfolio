import { useTranslation } from 'react-i18next';
import styles from './Hero.module.css';
import { Button } from '../../ui/Button';
import { AnimatedSection } from '../../ui/AnimatedSection';

export function Hero() {
  const { t } = useTranslation();

  const handleScrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
            <img
              src="/photo.jpg"
              alt="Juan Ignacio Aguirre"
              className={styles.image}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </AnimatedSection>
      </div>

      <div className={styles.scrollHint}>
        <span>{t('hero.scrollHint')}</span>
        <div className={styles.scrollArrow}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M19 12l-7 7-7-7"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
