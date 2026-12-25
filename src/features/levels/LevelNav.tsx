import { Link } from 'react-router'
import { CheckIcon } from '../../components/CheckIcon'
import { BONUS, LEVELS, levelPath } from '../../course/levels'
import { pick, type Level } from '../../course/types'
import { useI18n } from '../../i18n/context'
import { useProgress } from '../../progress/progress'
import { levelProgress } from '../../progress/stats'
import styles from './LevelNav.module.css'

/** The list of levels beside the task screen, with the bonus set apart below them. */
export function LevelNav({ current: currentLevel }: { current: Level }) {
  const { language, t, tn } = useI18n()
  const { solved } = useProgress()
  const bonus = levelProgress(BONUS, solved)

  return (
    <nav className={styles.nav} aria-labelledby="level-nav-title">
      <p id="level-nav-title" className={styles.heading}>
        {t('nav.levels')}
      </p>
      <ol className={styles.list}>
        {LEVELS.map((level) => {
          const progress = levelProgress(level, solved)
          const started = progress.status === 'done' || progress.status === 'in-progress'
          const current = level.id === currentLevel.id
          return (
            <li key={level.id}>
              <Link
                to={`/levels/${level.id}`}
                className={styles.item}
                data-status={progress.status}
                aria-current={current ? 'true' : undefined}
              >
                <span className={styles.mark} aria-hidden="true">
                  {progress.status === 'done' ? <CheckIcon size={13} /> : level.id}
                </span>
                <span className={styles.text}>
                  <span className={styles.title}>
                    {started ? (
                      `${level.id} · `
                    ) : (
                      <span className="visually-hidden">{level.id} · </span>
                    )}
                    {pick(level.title, language)}
                  </span>
                  {started && (
                    <span className={styles.sub}>
                      {t('sidebar.done', { solved: progress.solved, total: progress.total })}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          )
        })}
      </ol>
      <p className={styles.note}>{t('sidebar.note')}</p>
      <Link
        to={levelPath(BONUS)}
        className={`${styles.item} ${styles.bonus}`}
        data-status={bonus.status}
        aria-current={currentLevel.bonus ? 'true' : undefined}
      >
        <span className={styles.mark} aria-hidden="true">
          {bonus.status === 'done' ? <CheckIcon size={13} /> : '★'}
        </span>
        <span className={styles.text}>
          <span className={styles.title}>{pick(BONUS.title, language)}</span>
          <span className={styles.sub}>
            {bonus.status === 'not-started'
              ? tn('count.tasks', bonus.total)
              : t('sidebar.done', { solved: bonus.solved, total: bonus.total })}
          </span>
        </span>
      </Link>
    </nav>
  )
}
