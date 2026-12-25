import { useEffect, useMemo, useRef } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router'
import { lessonLevel } from '../../analytics/milestones'
import { track } from '../../analytics/track'
import { Layout } from '../../app/Layout'
import { useDocumentTitle } from '../../app/useDocumentTitle'
import { LanguageSwitch } from '../../components/LanguageSwitch'
import { RichText } from '../../components/RichText'
import { CHARACTERS } from '../../course/characters'
import {
  BONUS,
  findLesson,
  findTask,
  levelPath,
  tablesFor,
  taskPath,
  type LessonLocation,
} from '../../course/levels'
import { pick } from '../../course/types'
import { useI18n } from '../../i18n/context'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { markLessonRead } from '../../progress/progress'
import { LessonExample } from './LessonExample'
import styles from './LessonPage.module.css'
import { QuickCheck } from './QuickCheck'
import { SyntaxCard } from './SyntaxCard'

/** /levels/:level/lessons/:number?step=2 */
export function LessonPage() {
  const params = useParams()
  const location = findLesson(Number(params.level), Number(params.number))
  if (!location) {
    return (
      <Layout>
        <NotFoundPage />
      </Layout>
    )
  }
  return <LessonScreen key={location.lesson.id} location={location} />
}

interface ReturnState {
  /** Where Close leads: the task that opened the lesson, or the level page. */
  returnTo?: string
}

function LessonScreen({ location }: { location: LessonLocation }) {
  const { level, lesson } = location
  const { language, t } = useI18n()
  const routerLocation = useLocation()
  const [search, setSearch] = useSearchParams()
  const heading = useRef<HTMLHeadingElement>(null)
  const firstRender = useRef(true)

  const total = lesson.steps.length
  const requested = Number(search.get('step'))
  const stepNumber = Number.isInteger(requested) ? Math.min(Math.max(requested, 1), total) : 1
  const step = lesson.steps[stepNumber - 1]!
  const nextStep = lesson.steps[stepNumber]
  const isLast = stepNumber === total

  const state = (routerLocation.state ?? {}) as ReturnState
  const closeTo = state.returnTo ?? levelPath(level)
  const practice = findTask(level.id, lesson.beforeTask)
  // Opened as a reminder from a bonus task: the way on is back to that task.
  const bonusTask = state.returnTo?.startsWith(`${levelPath(BONUS)}/`) ? state.returnTo : null
  const tables = useMemo(() => tablesFor(level), [level])
  const olena = CHARACTERS.olena

  const lessonTitle = pick(lesson.title, language)
  useDocumentTitle(`${lessonTitle} · ${t('app.name')}`)

  useEffect(() => {
    track({ name: 'lesson_open', lesson: lesson.id, level: lessonLevel(lesson.id) })
  }, [lesson.id])

  useEffect(() => {
    if (isLast) markLessonRead(lesson.id)
  }, [isLast, lesson.id])

  // Moving to another step puts focus on its title, so screen readers announce it.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    heading.current?.focus()
  }, [stepNumber])

  const goTo = (number: number) => setSearch({ step: String(number) }, { state })

  return (
    <div className={styles.shell}>
      <a href="#main" className={styles.skip}>
        {t('app.skipToContent')}
      </a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to={closeTo} className={styles.close} aria-label={t('lesson.close')}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </Link>
          <div className={styles.where}>
            <p className={styles.whereText}>
              {t('lesson.label', { level: level.id })} · {lessonTitle} ·{' '}
              <strong>{t('lesson.step', { number: stepNumber, total })}</strong>
            </p>
            <div
              className={styles.segments}
              style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
              aria-hidden="true"
            >
              {lesson.steps.map((_, i) => (
                <span
                  key={i}
                  data-state={
                    i + 1 < stepNumber ? 'done' : i + 1 === stepNumber ? 'current' : undefined
                  }
                />
              ))}
            </div>
          </div>
          <LanguageSwitch />
        </div>
      </header>

      <main id="main" className={styles.main} tabIndex={-1}>
        <h1 ref={heading} className={styles.title} tabIndex={-1}>
          {keepTogether(pick(step.title, language))}
        </h1>

        <div className={styles.explain}>
          <span className={styles.avatar} aria-hidden="true">
            {olena.initials}
          </span>
          <div className={styles.bubble}>
            {pick(step.text, language)
              .split('\n\n')
              .map((paragraph, i) => (
                <p key={i}>
                  {i === 0 && (
                    <span className="visually-hidden">{pick(olena.name, language)}: </span>
                  )}
                  <RichText text={paragraph} />
                </p>
              ))}
          </div>
        </div>

        {step.syntax && <SyntaxCard syntax={step.syntax} />}

        {step.example && <LessonExample example={step.example} tables={tables} />}

        {step.check && <QuickCheck key={stepNumber} check={step.check} />}

        <nav className={styles.pager} aria-label={t('lesson.step', { number: stepNumber, total })}>
          {stepNumber > 1 ? (
            <button type="button" className={styles.back} onClick={() => goTo(stepNumber - 1)}>
              <Chevron direction="left" />
              {t('lesson.back')}
            </button>
          ) : (
            <span />
          )}
          {nextStep ? (
            <button type="button" className={styles.next} onClick={() => goTo(stepNumber + 1)}>
              {t('lesson.next', { title: pick(nextStep.title, language) })}
              <Chevron direction="right" />
            </button>
          ) : bonusTask ? (
            <Link to={bonusTask} className={styles.next}>
              {t('lesson.backToTask')}
              <Chevron direction="right" />
            </Link>
          ) : practice ? (
            <Link to={taskPath(practice)} className={styles.next}>
              {t('lesson.practise')}
              <Chevron direction="right" />
            </Link>
          ) : (
            <Link to={levelPath(level)} className={styles.next}>
              {t('lesson.finish')}
            </Link>
          )}
        </nav>
      </main>
    </div>
  )
}

/** Keeps two-word SQL like LEFT JOIN on one line when a title wraps. */
const keepTogether = (title: string) =>
  title.replace(
    /\b(?:(?:LEFT|RIGHT|FULL|CROSS|INNER) JOIN|(?:GROUP|ORDER) BY|UNION ALL|JOIN … ON|IS NULL)\b/g,
    (words) => words.replaceAll(' ', '\u00a0'),
  )

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={direction === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
    </svg>
  )
}
