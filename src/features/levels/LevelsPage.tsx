import { useState } from 'react'
import { useDocumentTitle } from '../../app/useDocumentTitle'
import { BONUS, LEVELS } from '../../course/levels'
import { useI18n } from '../../i18n/context'
import { useProgress } from '../../progress/progress'
import { levelProgress, nextUp, type LevelStatus } from '../../progress/stats'
import { BonusCard } from './BonusCard'
import { LevelCard } from './LevelCard'
import styles from './LevelsPage.module.css'

type Filter = 'all' | 'in-progress' | 'not-started'

const SHOWN: Record<Filter, (status: LevelStatus) => boolean> = {
  all: () => true,
  'in-progress': (status) => status === 'in-progress',
  'not-started': (status) => status === 'not-started' || status === 'coming-soon',
}

/** The level map: every level is open, in the order we suggest. */
export function LevelsPage() {
  const { t } = useI18n()
  const { solved } = useProgress()
  const [filter, setFilter] = useState<Filter>('all')
  useDocumentTitle(`${t('levels.title')} · ${t('app.name')}`)

  const next = nextUp(solved)
  const levels = LEVELS.map((level) => ({ level, progress: levelProgress(level, solved) })).filter(
    ({ progress }) => SHOWN[filter](progress.status),
  )

  const bonus = levelProgress(BONUS, solved)
  const showBonus = SHOWN[filter](bonus.status)

  const filters: Array<[Filter, string]> = [
    ['all', t('levels.filter.all', { count: LEVELS.length })],
    ['in-progress', t('levels.filter.inProgress')],
    ['not-started', t('levels.filter.notStarted')],
  ]

  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <div>
          <h1 className={styles.title}>{t('levels.title')}</h1>
          <p className={styles.lead}>{t('levels.lead')}</p>
        </div>
        <fieldset className={styles.filters}>
          <legend className="visually-hidden">{t('levels.filter.label')}</legend>
          {filters.map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={styles.filter}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </fieldset>
      </div>

      {levels.length === 0 && !showBonus && (
        <p className={styles.empty}>{t('levels.filter.empty')}</p>
      )}
      {levels.length > 0 && (
        <ol className={styles.grid}>
          {levels.map(({ level, progress }) => (
            <li key={level.id}>
              <LevelCard level={level} progress={progress} current={next?.level.id === level.id} />
            </li>
          ))}
        </ol>
      )}
      {showBonus && <BonusCard progress={bonus} />}
    </div>
  )
}
