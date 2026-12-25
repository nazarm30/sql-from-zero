import { Link } from 'react-router'
import { useDocumentTitle } from '../app/useDocumentTitle'
import { BONUS, LEVELS, levelPath } from '../course/levels'
import { pick } from '../course/types'
import { useI18n } from '../i18n/context'
import { useProgress } from '../progress/progress'
import { courseProgress, levelProgress, nextStep, stepPath } from '../progress/stats'
import { ExampleCard } from './ExampleCard'
import styles from './HomePage.module.css'

const STEPS = [
  { title: 'home.steps.lesson.title', body: 'home.steps.lesson.body' },
  { title: 'home.steps.question.title', body: 'home.steps.question.body' },
  { title: 'home.steps.check.title', body: 'home.steps.check.body' },
] as const

/** The landing page. Newcomers get "Start the course"; everyone else continues where they were. */
export function HomePage() {
  const { t, tn } = useI18n()
  useDocumentTitle(t('app.name'))
  const main = useMainLink()
  const totalTasks = LEVELS.reduce((sum, level) => sum + level.tasks.length, 0)

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{t('home.eyebrow')}</p>
          <h1 className={styles.title}>{t('home.title')}</h1>
          <p className={styles.lead}>{t('home.lead')}</p>
          {main.allDone && <p className={styles.done}>{t('home.allDone')}</p>}
          <div className={styles.actions}>
            <Link className={styles.start} to={main.to}>
              {main.label}
            </Link>
            {main.to !== '/levels' && (
              <Link className={styles.secondary} to="/levels">
                {t('home.allLevels')}
              </Link>
            )}
          </div>
          <p className={styles.facts}>
            {tn('count.levels', LEVELS.length)} · {tn('count.tasks', totalTasks)} ·{' '}
            {t('home.noSignUp')}
          </p>
        </div>
        <ExampleCard />
      </section>

      <section aria-labelledby="steps-title">
        <h2 id="steps-title" className={styles.sectionTitle}>
          {t('home.steps.title')}
        </h2>
        <ol className={styles.steps}>
          {STEPS.map((step, i) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.stepNumber} aria-hidden="true">
                {i + 1}
              </span>
              <h3 className={styles.stepTitle}>{t(step.title)}</h3>
              <p className={styles.stepBody}>{t(step.body)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.band} aria-labelledby="band-title">
        <div className={styles.bandText}>
          <h2 id="band-title" className={styles.bandTitle}>
            {t('home.band.title')}
          </h2>
          <p className={styles.bandBody}>{t('home.band.body')}</p>
        </div>
        <Link className={styles.bandLink} to={main.to}>
          {main.label}
        </Link>
      </section>
    </div>
  )
}

/** Where the big button leads: the first lesson, the student's next step, then the bonus. */
function useMainLink(): { to: string; label: string; allDone: boolean } {
  const { language, t } = useI18n()
  const progress = useProgress()
  const next = nextStep(progress)
  if (!next) {
    return levelProgress(BONUS, progress.solved).status === 'done'
      ? { to: '/levels', label: t('home.allLevels'), allDone: true }
      : { to: levelPath(BONUS), label: t('bonus.try'), allDone: true }
  }

  const started =
    courseProgress(progress.solved).solved > 0 || Object.keys(progress.lessons).length > 0
  if (!started) return { to: stepPath(next), label: t('home.start'), allDone: false }

  const level = next.location.level.id
  const where =
    next.kind === 'lesson'
      ? t('home.whereLesson', { level, title: pick(next.location.lesson.title, language) })
      : t('home.where', { level, number: next.location.number })
  return { to: stepPath(next), label: t('home.continue', { where }), allDone: false }
}
