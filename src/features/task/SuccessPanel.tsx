import { Link } from 'react-router'
import { CheckIcon } from '../../components/CheckIcon'
import { CHARACTERS } from '../../course/characters'
import { BONUS, LEVELS, levelPath, type TaskLocation } from '../../course/levels'
import { LevelIcon } from '../../course/LevelIcon'
import { pick } from '../../course/types'
import { useI18n } from '../../i18n/context'
import { useProgress } from '../../progress/progress'
import type { SolveResult } from './solve'
import { useNextLabel, useStepAfter } from './stepAfter'
import { StepAfterLink } from './StepAfterLink'
import styles from './TaskScreen.module.css'

/** "Correct", the character's reply, and where to go next, or the level-complete card. */
export function SuccessPanel({
  location,
  result,
}: {
  location: TaskLocation
  result: SolveResult
}) {
  const { language, t } = useI18n()
  const { task } = location
  const next = useStepAfter(location)
  const nextLabel = useNextLabel(next)
  const name = pick(CHARACTERS[task.from].name, language).split(' ')[0] ?? ''

  return (
    <>
      <div className={styles.feedback} data-tone="correct">
        <span className={styles.feedbackIcon} aria-hidden="true">
          <CheckIcon size={18} />
        </span>
        <div className={styles.feedbackText}>
          <strong className={styles.feedbackTitle}>
            {t(result.firstTry ? 'feedback.correctFirstTry' : 'feedback.correct')}
          </strong>
          <span>{t('feedback.reply', { name, reply: pick(task.reply, language) })}</span>
        </div>
        {!result.levelCompleted &&
          (next ? (
            <StepAfterLink step={next} className={styles.nextLink}>
              {nextLabel}
            </StepAfterLink>
          ) : (
            <span className={styles.lastOne}>
              {t(location.level.bonus ? 'bonus.lastOne' : 'task.lastOne')}{' '}
              <Link to={levelPath(BONUS)}>
                {t(location.level.bonus ? 'bonus.all' : 'bonus.try')}
              </Link>
            </span>
          ))}
      </div>
      {result.levelCompleted && <LevelComplete location={location} />}
    </>
  )
}

function LevelComplete({ location }: { location: TaskLocation }) {
  const { language, t, tn } = useI18n()
  const { solved } = useProgress()
  const { level } = location
  const firstTry = level.tasks.filter((task) => solved[task.id]?.firstTry).length
  const nextLevel = LEVELS.find((l) => l.id === level.id + 1)

  return (
    <section className={styles.complete} aria-labelledby="level-complete-title">
      <span className={styles.completeIcon}>
        <LevelIcon level={level.id} size={34} />
      </span>
      <div className={styles.completeText}>
        <h2 id="level-complete-title" className={styles.completeTitle}>
          {level.bonus ? t('bonus.complete.title') : t('complete.title', { level: level.id })}
        </h2>
        <p className={styles.completeBody}>
          {t('complete.body', { tasks: tn('count.tasks', level.tasks.length), firstTry })}
          {!nextLevel && ` ${t(level.bonus ? 'bonus.complete.final' : 'complete.final')}`}
        </p>
        <div className={styles.completeActions}>
          {nextLevel && (
            <Link className={styles.nextLink} to={`/levels/${nextLevel.id}`}>
              {t('complete.nextLevel', { title: pick(nextLevel.title, language) })}
            </Link>
          )}
          {level.final && (
            <Link className={styles.nextLink} to={levelPath(BONUS)}>
              {t('bonus.try')}
            </Link>
          )}
          <Link className={styles.completeSecondary} to="/levels">
            {t('home.allLevels')}
          </Link>
        </div>
      </div>
    </section>
  )
}
