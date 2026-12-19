import { Link } from 'react-router'
import { useDocumentTitle } from '../app/useDocumentTitle'
import { LEVELS, taskPath } from '../course/levels'
import { useI18n } from '../i18n/context'
import styles from './HomePage.module.css'

export function HomePage() {
  const { t } = useI18n()
  useDocumentTitle(t('app.name'))
  const firstLevel = LEVELS.find((level) => level.tasks.length > 0)

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>{t('home.eyebrow')}</p>
        <h1 className={styles.title}>{t('home.title')}</h1>
        <p className={styles.lead}>{t('home.lead')}</p>
        <ul className={styles.facts}>
          <li>{t('home.fact.levels')}</li>
          <li>{t('home.fact.tasks')}</li>
          <li>{t('home.fact.languages')}</li>
        </ul>
      </section>

      <section className={styles.status} aria-labelledby="status-title">
        <span className={styles.statusIcon} aria-hidden="true">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 20v-6" />
            <path d="M12 14c0-3 2-5 5-5 0 3-2 5-5 5z" />
            <path d="M5 20h14" />
          </svg>
        </span>
        <div>
          <h2 id="status-title" className={styles.statusTitle}>
            {t('home.status.title')}
          </h2>
          <p className={styles.statusBody}>{t('home.status.body')}</p>
          {firstLevel && (
            <Link className={styles.start} to={taskPath({ level: firstLevel, number: 1 })}>
              {t('home.start')}
            </Link>
          )}
        </div>
      </section>
    </div>
  )
}
