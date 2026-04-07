import { useTranslation } from 'react-i18next';
import styles from './Projects.module.css';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { AnimatedSection } from '../../ui/AnimatedSection';
import { projects } from '../../../data/projects';

export function Projects() {
  const { t, i18n } = useTranslation();

  const isEnglish = i18n.language === 'en';

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <div className={styles.header}>
          <AnimatedSection animation="fade-up">
            <h2 className={styles.title}>{t('projects.title')}</h2>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={100}>
            <p className={styles.subtitle}>{t('projects.subtitle')}</p>
          </AnimatedSection>
        </div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <AnimatedSection key={project.id} animation="fade-up" delay={index * 100}>
              <Card className={styles.card}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.projectTitle}>
                    {isEnglish ? project.titleEn : project.title}
                  </h3>
                  {project.verificationUrl && (
                    <a
                      href={project.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.verificationLink}
                    >
                      {isEnglish ? project.verificationLabelEn : project.verificationLabel}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                      </svg>
                    </a>
                  )}
                </div>

                <p className={styles.description}>
                  {isEnglish ? project.descriptionEn : project.description}
                </p>

                <div className={styles.stackSection}>
                  <span className={styles.stackLabel}>{t('projects.stack')}</span>
                  <div className={styles.stack}>
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="primary">{tech}</Badge>
                    ))}
                  </div>
                </div>

                <div className={styles.impactSection}>
                  <span className={styles.impactLabel}>{t('projects.impact')}</span>
                  <p className={styles.impact}>
                    {isEnglish ? project.impactEn : project.impact}
                  </p>
                </div>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
