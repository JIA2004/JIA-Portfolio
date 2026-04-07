import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './LanguageToggle.module.css';

export function LanguageToggle() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const currentLang = i18n.language;

  return (
    <button
      className={styles.toggle}
      onClick={toggleLanguage}
      aria-label={currentLang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
      title={currentLang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
    >
      <span className={`${styles.lang} ${currentLang === 'es' ? styles.active : ''}`}>
        ES
      </span>
      <span className={styles.divider}>/</span>
      <span className={`${styles.lang} ${currentLang === 'en' ? styles.active : ''}`}>
        EN
      </span>
    </button>
  );
}
