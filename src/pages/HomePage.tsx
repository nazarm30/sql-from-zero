import { Link } from 'react-router'
import { useDocumentTitle } from '../app/useDocumentTitle'
import { taskPath } from '../course/levels'
import { useI18n } from '../i18n/context'
import { useProgress } from '../progress/progress'
import { courseProgress, firstTask, nextUp } from '../progress/stats'
import styles from './HomePage.module.css'

export function HomePage() {
  const { t } = useI18n()
  useDocumentTitle(t('app.name'))
  const { solved } = useProgress()
  const started = courseProgress(solved).solved > 0
  const next = started ? nextUp(solved) : firstTask()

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
          {started && !next && <p className={styles.statusBody}>{t('home.allDone')}</p>}
          <div className={styles.actions}>
            {next && (
              <Link className={styles.start} to={taskPath(next)}>
                {started
                  ? t('home.continue', {
                      where: t('home.where', { level: next.level.id, number: next.number }),
                    })
                  : t('home.start')}
              </Link>
            )}
            <Link className={styles.secondary} to="/levels">
              {t('home.allLevels')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
