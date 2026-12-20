import { Link } from 'react-router'
import { CheckIcon } from '../../components/CheckIcon'
import { LEVELS } from '../../course/levels'
import { pick } from '../../course/types'
import { useI18n } from '../../i18n/context'
import { useProgress } from '../../progress/progress'
import { levelProgress } from '../../progress/stats'
import styles from './LevelNav.module.css'

/** The list of levels beside the task screen. */
export function LevelNav({ currentLevel }: { currentLevel: number }) {
  const { language, t } = useI18n()
  const { solved } = useProgress()

  return (
    <nav className={styles.nav} aria-labelledby="level-nav-title">
      <p id="level-nav-title" className={styles.heading}>
        {t('nav.levels')}
      </p>
      <ol className={styles.list}>
        {LEVELS.map((level) => {
          const progress = levelProgress(level, solved)
          const started = progress.status === 'done' || progress.status === 'in-progress'
          const current = level.id === currentLevel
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
    </nav>
  )
}
