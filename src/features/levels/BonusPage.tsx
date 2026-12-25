import { Link } from 'react-router'
import { useDocumentTitle } from '../../app/useDocumentTitle'
import { BONUS, taskPath } from '../../course/levels'
import { LevelIcon } from '../../course/LevelIcon'
import { BONUS_PARTS } from '../../course/tasks/bonus'
import { pick } from '../../course/types'
import { useI18n } from '../../i18n/context'
import { useProgress } from '../../progress/progress'
import { levelProgress, nextInLevel } from '../../progress/stats'
import styles from './LevelPage.module.css'
import { ProgressBar } from './ProgressBar'
import { TaskRow } from './TaskRow'

/** Each part with the number its first task has in the whole section. */
const PARTS = BONUS_PARTS.map((part, i) => ({
  ...part,
  from: BONUS_PARTS.slice(0, i).reduce((sum, { tasks }) => sum + tasks.length, 0) + 1,
}))

/** /bonus: extra practice across every level, outside the course and its progress. */
export function BonusPage() {
  const { language, t, tn } = useI18n()
  const { solved } = useProgress()
  const title = pick(BONUS.title, language)
  useDocumentTitle(`${title} · ${t('app.name')}`)

  const progress = levelProgress(BONUS, solved)
  const next = nextInLevel(BONUS, solved)
  const action =
    progress.status === 'done'
      ? t('action.review')
      : progress.status === 'in-progress'
        ? t('action.continue')
        : t('action.start')

  return (
    <div className={styles.page} data-status={progress.status}>
      <Link to="/levels" className={styles.back}>
        <span aria-hidden="true">←</span> {t('level.back')}
      </Link>

      <header className={styles.header}>
        <span className={styles.icon}>
          <LevelIcon level={BONUS.id} size={36} />
        </span>
        <div className={styles.heading}>
          <p className={styles.number}>
            {t('bonus.label', { tasks: tn('count.tasks', progress.total) })}
          </p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.summary}>{pick(BONUS.summary, language)}</p>
          <p className={styles.tables}>{t('bonus.note')}</p>
        </div>
      </header>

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
        <Link to={taskPath(next ?? { level: BONUS, number: 1 })} className={styles.primary}>
          {action}
          <span className="visually-hidden">: {title}</span>
        </Link>
      </div>

      {PARTS.map((part) => (
        <section key={part.from} aria-labelledby={`bonus-${part.from}`}>
          <div className={styles.partHeading}>
            <h2 id={`bonus-${part.from}`} className={styles.sectionTitle}>
              {pick(part.title, language)}
            </h2>
            <span className={styles.partNote}>{pick(part.note, language)}</span>
          </div>
          <ol className={styles.tasks} start={part.from}>
            {part.tasks.map((task, i) => (
              <li key={task.id}>
                <TaskRow
                  level={BONUS}
                  task={task}
                  number={part.from + i}
                  done={Boolean(solved[task.id])}
                  next={next?.task.id === task.id}
                />
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
