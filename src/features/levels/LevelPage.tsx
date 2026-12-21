import { Link, useParams } from 'react-router'
import { useDocumentTitle } from '../../app/useDocumentTitle'
import { CheckIcon } from '../../components/CheckIcon'
import { CHARACTERS } from '../../course/characters'
import { LEVELS, lessonPath, taskPath } from '../../course/levels'
import { LevelIcon } from '../../course/LevelIcon'
import { kindOf, pick, type Lesson, type Level, type Task } from '../../course/types'
import { useI18n } from '../../i18n/context'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { useProgress, type Progress } from '../../progress/progress'
import { levelProgress, nextStepInLevel, stepPath } from '../../progress/stats'
import styles from './LevelPage.module.css'
import { ProgressBar } from './ProgressBar'

/** /levels/:level */
export function LevelPage() {
  const params = useParams()
  const level = LEVELS.find((l) => String(l.id) === params.level)
  if (!level) return <NotFoundPage />
  return <LevelView level={level} />
}

type Item =
  { kind: 'lesson'; lesson: Lesson; number: number } | { kind: 'task'; task: Task; number: number }

/** Lessons sit right before the tasks that practise them. */
function itemsOf(level: Level): Item[] {
  const items: Item[] = []
  const lessonsBefore = (taskNumber: number) =>
    level.lessons.forEach((lesson, i) => {
      if (lesson.beforeTask === taskNumber) items.push({ kind: 'lesson', lesson, number: i + 1 })
    })
  level.tasks.forEach((task, i) => {
    lessonsBefore(i + 1)
    items.push({ kind: 'task', task, number: i + 1 })
  })
  level.lessons.forEach((lesson, i) => {
    if (lesson.beforeTask > level.tasks.length)
      items.push({ kind: 'lesson', lesson, number: i + 1 })
  })
  return items
}

function primaryAction(level: Level, progress: Progress, status: string) {
  if (status === 'coming-soon') return null
  if (status === 'done') {
    const to =
      level.lessons.length > 0 ? lessonPath({ level, number: 1 }) : taskPath({ level, number: 1 })
    return { to, key: 'action.review' as const }
  }
  const next = nextStepInLevel(level, progress)
  return {
    to: next ? stepPath(next) : taskPath({ level, number: 1 }),
    key: status === 'in-progress' ? ('action.continue' as const) : ('action.start' as const),
  }
}

function LevelView({ level }: { level: Level }) {
  const { language, t, tn } = useI18n()
  const progressData = useProgress()
  const { solved, lessons } = progressData
  const title = pick(level.title, language)
  useDocumentTitle(`${title} · ${t('app.name')}`)

  const progress = levelProgress(level, solved)
  const next = nextStepInLevel(level, progressData)
  const action = primaryAction(level, progressData, progress.status)
  const primary = action && { to: action.to, label: t(action.key) }
  const previousLevel = LEVELS.find((l) => l.id === level.id - 1)
  const nextLevel = LEVELS.find((l) => l.id === level.id + 1)
  const isNext = (item: Item) => next?.kind === item.kind && next.location.number === item.number

  return (
    <div className={styles.page} data-status={progress.status}>
      <Link to="/levels" className={styles.back}>
        <span aria-hidden="true">←</span> {t('level.back')}
      </Link>

      <header className={styles.header}>
        <span className={styles.icon}>
          <LevelIcon level={level.id} size={36} />
        </span>
        <div className={styles.heading}>
          <p className={styles.number}>{t('level.number', { number: level.id })}</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.summary}>{pick(level.summary, language)}</p>
          {level.concepts.length > 0 && (
            <ul className={styles.concepts}>
              {level.concepts.map((concept) => (
                <li key={concept}>{concept}</li>
              ))}
            </ul>
          )}
          {level.newTables.length > 0 && (
            <p className={styles.tables}>
              {t('level.newTables', { tables: level.newTables.join(', ') })}
            </p>
          )}
        </div>
      </header>

      {primary && (
        <div className={styles.progress}>
          <ProgressBar
            solved={progress.solved}
            total={progress.total}
            tone={progress.status === 'in-progress' ? 'fig' : 'leaf'}
            className={styles.bar}
          />
          <span className={styles.counts}>
            {t('sidebar.done', { solved: progress.solved, total: progress.total })}
          </span>
          <Link to={primary.to} className={styles.primary}>
            {primary.label}
            {/* Read out as "Start: Connecting the dots", not just "Start". */}
            <span className="visually-hidden">: {title}</span>
          </Link>
        </div>
      )}

      <section aria-labelledby="tasks-title">
        <h2 id="tasks-title" className={styles.sectionTitle}>
          {t('level.tasks')}
        </h2>
        {level.tasks.length === 0 ? (
          <p className={styles.comingSoon}>{t('level.comingSoon')}</p>
        ) : (
          <ol className={styles.tasks}>
            {itemsOf(level).map((item) => {
              const current = isNext(item)
              if (item.kind === 'lesson') {
                const read = Boolean(lessons[item.lesson.id])
                return (
                  <li key={item.lesson.id}>
                    <Link
                      to={lessonPath({ level, number: item.number })}
                      className={styles.task}
                      data-lesson
                      data-done={read || undefined}
                      data-next={current || undefined}
                    >
                      <span className={styles.lessonMark} aria-hidden="true">
                        {read ? <CheckIcon /> : <BookIcon />}
                      </span>
                      <span className={styles.taskText}>
                        <span className={styles.taskTitle}>
                          <span className={styles.lessonLabel}>{t('lesson.row')}:</span>{' '}
                          {pick(item.lesson.title, language)}
                        </span>
                        <span className={styles.taskFrom}>
                          {pick(CHARACTERS.olena.name, language)} ·{' '}
                          {tn('count.steps', item.lesson.steps.length)}
                        </span>
                      </span>
                      {read && <span className="visually-hidden">, {t('lesson.read')}</span>}
                      {current && <span className={styles.nextBadge}>{t('level.nextUp')}</span>}
                    </Link>
                  </li>
                )
              }
              const done = Boolean(solved[item.task.id])
              const kind = kindOf(item.task)
              return (
                <li key={item.task.id}>
                  <Link
                    to={taskPath({ level, number: item.number })}
                    className={styles.task}
                    data-done={done || undefined}
                    data-next={current || undefined}
                  >
                    <span className={styles.mark} aria-hidden="true">
                      {done ? <CheckIcon /> : item.number}
                    </span>
                    <span className={styles.taskText}>
                      <span className={styles.taskTitle}>
                        {pick(item.task.title, language)}
                        {kind !== 'write' && (
                          <span className={styles.kindChip} data-kind={kind}>
                            {t(`kind.${kind}`)}
                          </span>
                        )}
                      </span>
                      <span className={styles.taskFrom}>
                        {pick(CHARACTERS[item.task.from].name, language)}
                      </span>
                    </span>
                    {done && <span className="visually-hidden">, {t('level.solved')}</span>}
                    {current && <span className={styles.nextBadge}>{t('level.nextUp')}</span>}
                  </Link>
                </li>
              )
            })}
          </ol>
        )}
      </section>

      <nav className={styles.pager} aria-label={t('nav.levels')}>
        {previousLevel ? (
          <Link to={`/levels/${previousLevel.id}`} className={styles.pagerLink}>
            <span className={styles.pagerHint}>← {t('level.previous')}</span>
            {pick(previousLevel.title, language)}
          </Link>
        ) : (
          <span />
        )}
        {nextLevel && (
          <Link to={`/levels/${nextLevel.id}`} className={styles.pagerLink} data-next>
            <span className={styles.pagerHint}>{t('level.next')} →</span>
            {pick(nextLevel.title, language)}
          </Link>
        )}
      </nav>
    </div>
  )
}

function BookIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z" />
      <path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z" />
    </svg>
  )
}
