import { useTranslation } from 'react-i18next';
import styles from './Experience.module.css';
import { AnimatedSection } from '../../ui/AnimatedSection';
import { experiences } from '../../../data/experience';

export function Experience() {
  const { t, i18n } = useTranslation();

  const isEnglish = i18n.language === 'en';

  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.container}>
        <div className={styles.header}>
          <AnimatedSection animation="fade-up">
            <h2 className={styles.title}>{t('experience.title')}</h2>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={100}>
            <p className={styles.subtitle}>{t('experience.subtitle')}</p>
          </AnimatedSection>
        </div>

        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <AnimatedSection key={exp.id} animation="fade-up" delay={index * 200}>
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineHeader}>
                    <h3 className={styles.role}>
                      {isEnglish ? exp.roleEn : exp.role}
                    </h3>
                    <span className={styles.period}>{exp.period}</span>
                  </div>
                  <p className={styles.company}>{exp.company}</p>
                  <ul className={styles.achievements}>
                    {(isEnglish ? exp.achievementsEn : exp.achievements).map((achievement, i) => (
                      <li key={i} className={styles.achievement}>
                        <span className={styles.checkIcon}>→</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
