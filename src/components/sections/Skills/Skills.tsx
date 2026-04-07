import { useTranslation } from 'react-i18next';
import styles from './Skills.module.css';
import { skillCategories } from '../../../data/skills';
import { Badge } from '../../ui/Badge';
import { AnimatedSection } from '../../ui/AnimatedSection';

export function Skills() {
  const { t, i18n } = useTranslation();

  const isEnglish = i18n.language === 'en';

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <div className={styles.header}>
          <AnimatedSection animation="fade-up">
            <h2 className={styles.title}>{t('skills.title')}</h2>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={100}>
            <p className={styles.subtitle}>{t('skills.subtitle')}</p>
          </AnimatedSection>
        </div>

        <div className={styles.categories}>
          {skillCategories.map((category, index) => (
            <AnimatedSection key={category.id} animation="fade-up" delay={index * 150}>
              <div className={styles.category}>
                <h3 className={styles.categoryTitle}>
                  {isEnglish ? category.nameEn : category.name}
                </h3>
                <div className={styles.skillsGrid}>
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className={styles.skillBadge}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
