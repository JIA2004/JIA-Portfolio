import { useTranslation } from 'react-i18next';
import styles from './About.module.css';
import { Card } from '../../ui/Card';
import { AnimatedSection } from '../../ui/AnimatedSection';

export function About() {
  const { t } = useTranslation();

  const stats = [
    { value: '3+', label: t('about.stats.years') },
    { value: '4', label: t('about.stats.projects') },
    { value: '15+', label: t('about.stats.technologies') },
  ];

  const highlights = [
    t('about.highlights.highlight1'),
    t('about.highlights.highlight2'),
    t('about.highlights.highlight3'),
  ];

  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.header}>
          <AnimatedSection animation="fade-up">
            <h2 className={styles.title}>{t('about.title')}</h2>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={100}>
            <p className={styles.subtitle}>{t('about.subtitle')}</p>
          </AnimatedSection>
        </div>

        <div className={styles.content}>
          <div className={styles.text}>
            <AnimatedSection animation="fade-up" delay={200}>
              <p className={styles.description}>{t('about.description')}</p>
            </AnimatedSection>
            
            <ul className={styles.highlights}>
              <AnimatedSection animation="fade-up" delay={300}>
                {highlights.map((highlight, index) => (
                  <li key={index} className={styles.highlightItem}>
                    <span className={styles.checkIcon}>✓</span>
                    {highlight}
                  </li>
                ))}
              </AnimatedSection>
            </ul>
          </div>

          <div className={styles.stats}>
            {stats.map((stat, index) => (
              <AnimatedSection key={index} animation="fade-up" delay={index * 150}>
                <Card className={styles.statCard}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
