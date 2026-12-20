import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { LevelIcon } from '../../course/LevelIcon'
import { pick, type Level } from '../../course/types'
import { useI18n } from '../../i18n/context'
import type { LevelProgress } from '../../progress/stats'
import styles from './LevelCard.module.css'
import { ProgressBar } from './ProgressBar'

interface Props {
  level: Level
  progress: LevelProgress
  /** The level holding the next recommended task. */
  current: boolean
}

/** One shelf on the level map. */
export function LevelCard({ level, progress, current }: Props) {
  const { language, t, tn } = useI18n()
  const { status, solved, total } = progress
  const tasks = tn('count.tasks', total)
  const counts = t('level.solvedOf', { solved, total })

  const badge = level.final
    ? t('level.final')
    : status === 'done'
      ? t('level.status.done')
      : status === 'in-progress'
        ? t('level.status.inProgress')
        : status === 'coming-soon'
          ? t('level.status.comingSoon')
          : tasks

  let footer: ReactNode = null
  if (status === 'done') {
    footer = (
      <span className={styles.footer}>
        <ProgressBar solved={solved} total={total} />
        {counts} · {t('action.review')}
      </span>
    )
  } else if (status === 'in-progress') {
    footer = (
      <span className={styles.footer} data-strong>
        <ProgressBar solved={solved} total={total} tone={level.final ? 'leaf' : 'fig'} />
        {counts} · {t('action.continue')}
      </span>
    )
  } else if (status === 'not-started') {
    footer = (
      <span className={styles.start}>
        {level.final ? t('level.finalNote', { tasks }) : t('action.start')}
      </span>
    )
  } else if (level.final) {
    footer = <span className={styles.start}>{t('level.status.comingSoon')}</span>
  }

  return (
    <Link
      to={`/levels/${level.id}`}
      className={styles.card}
      data-status={status}
      data-final={level.final || undefined}
      aria-current={current ? 'step' : undefined}
    >
      <span className={styles.top}>
        <span className={styles.icon}>
          <LevelIcon level={level.id} />
        </span>
        <span className={styles.badge}>{badge}</span>
      </span>
      <span>
        <span className={styles.number}>{t('level.number', { number: level.id })}</span>
        <span className={styles.title}>{pick(level.title, language)}</span>
      </span>
      <span className={styles.summary}>{pick(level.summary, language)}</span>
      {level.concepts.length > 0 && (
        <span className={styles.concepts}>
          {level.concepts.map((concept) => (
            <span key={concept} className={styles.concept}>
              {concept}
            </span>
          ))}
        </span>
      )}
      {footer}
    </Link>
  )
}
