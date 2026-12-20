import { Link } from 'react-router'
import { useDocumentTitle } from '../app/useDocumentTitle'
import { lessonPath, taskPath } from '../course/levels'
import { pick } from '../course/types'
import { useI18n } from '../i18n/context'
import { useProgress } from '../progress/progress'
import { courseProgress, nextStep } from '../progress/stats'
import styles from './HomePage.module.css'

export function HomePage() {
  const { language, t } = useI18n()
  useDocumentTitle(t('app.name'))
  const progress = useProgress()
  const started =
    courseProgress(progress.solved).solved > 0 || Object.keys(progress.lessons).length > 0
  const next = nextStep(progress)
  const nextPath =
    next && (next.kind === 'lesson' ? lessonPath(next.location) : taskPath(next.location))
  const where =
    next &&
    (next.kind === 'lesson'
      ? t('home.whereLesson', {
          level: next.location.level.id,
          title: pick(next.location.lesson.title, language),
        })
      : t('home.where', { level: next.location.level.id, number: next.location.number }))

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
            {nextPath && where && (
              <Link className={styles.start} to={nextPath}>
                {started ? t('home.continue', { where }) : t('home.start')}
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
