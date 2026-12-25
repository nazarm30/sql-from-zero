import { Link } from 'react-router'
import { BONUS, levelPath } from '../../course/levels'
import { LevelIcon } from '../../course/LevelIcon'
import { pick } from '../../course/types'
import { useI18n } from '../../i18n/context'
import type { LevelProgress } from '../../progress/stats'
import styles from './BonusCard.module.css'
import { ProgressBar } from './ProgressBar'

/** The bonus practice under the level map: wide, so it doesn't read as a tenth level. */
export function BonusCard({ progress }: { progress: LevelProgress }) {
  const { language, t, tn } = useI18n()
  const { solved, total, status } = progress

  return (
    <Link to={levelPath(BONUS)} className={styles.card} data-status={status}>
      <span className={styles.icon}>
        <LevelIcon level={BONUS.id} />
      </span>
      <span className={styles.text}>
        <span className={styles.label}>
          {t('bonus.label', { tasks: tn('count.tasks', total) })}
        </span>
        <span className={styles.title}>{pick(BONUS.title, language)}</span>
        <span className={styles.summary}>{pick(BONUS.summary, language)}</span>
      </span>
      <span className={styles.action}>
        {status === 'not-started' ? (
          t('action.start')
        ) : (
          <>
            <ProgressBar solved={solved} total={total} tone={status === 'done' ? 'leaf' : 'fig'} />
            <span>
              {t('level.solvedOf', { solved, total })} ·{' '}
              {t(status === 'done' ? 'action.review' : 'action.continue')}
            </span>
          </>
        )}
      </span>
    </Link>
  )
}
