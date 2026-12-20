import { Link } from 'react-router'
import { ProgressBar } from '../features/levels/ProgressBar'
import { useI18n } from '../i18n/context'
import { useProgress } from '../progress/progress'
import { courseProgress } from '../progress/stats'
import styles from './ProgressMeter.module.css'

/** "2 of 5 tasks" in the header; leads to the level map. */
export function ProgressMeter() {
  const { t, tn } = useI18n()
  const { solved } = useProgress()
  const progress = courseProgress(solved)
  if (progress.total === 0) return null
  const text = tn('progress.tasks', progress.total, { solved: progress.solved })

  return (
    <Link
      to="/levels"
      className={styles.meter}
      aria-label={t('progress.label', { progress: text })}
    >
      <span className={styles.text}>{text}</span>
      <ProgressBar solved={progress.solved} total={progress.total} className={styles.bar} />
    </Link>
  )
}
