import { Link, useParams } from 'react-router'
import { useDocumentTitle } from '../../app/useDocumentTitle'
import { CheckIcon } from '../../components/CheckIcon'
import { CHARACTERS } from '../../course/characters'
import { LEVELS, taskPath } from '../../course/levels'
import { LevelIcon } from '../../course/LevelIcon'
import { pick, type Level } from '../../course/types'
import { useI18n } from '../../i18n/context'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { useProgress } from '../../progress/progress'
import { levelProgress, nextInLevel } from '../../progress/stats'
import styles from './LevelPage.module.css'
import { ProgressBar } from './ProgressBar'

/** /levels/:level */
export function LevelPage() {
  const params = useParams()
  const level = LEVELS.find((l) => String(l.id) === params.level)
  if (!level) return <NotFoundPage />
  return <LevelView level={level} />
}

function LevelView({ level }: { level: Level }) {
  const { language, t } = useI18n()
  const { solved } = useProgress()
  const title = pick(level.title, language)
  useDocumentTitle(`${title} · ${t('app.name')}`)

  const progress = levelProgress(level, solved)
  const next = nextInLevel(level, solved)
  const previousLevel = LEVELS.find((l) => l.id === level.id - 1)
  const nextLevel = LEVELS.find((l) => l.id === level.id + 1)

  const primary =
    progress.status === 'coming-soon'
      ? null
      : progress.status === 'done'
        ? { to: taskPath({ level, number: 1 }), label: t('action.review') }
        : {
            to: next ? taskPath(next) : taskPath({ level, number: 1 }),
            label: t(progress.status === 'in-progress' ? 'action.continue' : 'action.start'),
          }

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
            {level.tasks.map((task, i) => {
              const done = Boolean(solved[task.id])
              const isNext = next?.task.id === task.id
              return (
                <li key={task.id}>
                  <Link
                    to={taskPath({ level, number: i + 1 })}
                    className={styles.task}
                    data-done={done || undefined}
                    data-next={isNext || undefined}
                  >
                    <span className={styles.mark} aria-hidden="true">
                      {done ? <CheckIcon /> : i + 1}
                    </span>
                    <span className={styles.taskText}>
                      <span className={styles.taskTitle}>{pick(task.title, language)}</span>
                      <span className={styles.taskFrom}>
                        {pick(CHARACTERS[task.from].name, language)}
                      </span>
                    </span>
                    {done && <span className="visually-hidden">, {t('level.solved')}</span>}
                    {isNext && <span className={styles.nextBadge}>{t('level.nextUp')}</span>}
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
