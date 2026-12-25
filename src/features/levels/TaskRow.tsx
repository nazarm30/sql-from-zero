import { Link } from 'react-router'
import { CheckIcon } from '../../components/CheckIcon'
import { CHARACTERS } from '../../course/characters'
import { taskPath } from '../../course/levels'
import { kindOf, pick, type Level, type Task } from '../../course/types'
import { useI18n } from '../../i18n/context'
import styles from './LevelPage.module.css'

/** One task in a list: its number or a tick, its title and kind, and who asks. */
export function TaskRow({
  level,
  task,
  number,
  done,
  next,
}: {
  level: Level
  task: Task
  number: number
  done: boolean
  /** The first unsolved one, marked "Next up". */
  next: boolean
}) {
  const { language, t } = useI18n()
  const kind = kindOf(task)
  return (
    <Link
      to={taskPath({ level, number })}
      className={styles.task}
      data-done={done || undefined}
      data-next={next || undefined}
    >
      <span className={styles.mark} aria-hidden="true">
        {done ? <CheckIcon /> : number}
      </span>
      <span className={styles.taskText}>
        <span className={styles.taskTitle}>
          {pick(task.title, language)}
          {kind !== 'write' && (
            <span className={styles.kindChip} data-kind={kind}>
              {t(`kind.${kind}`)}
            </span>
          )}
        </span>
        <span className={styles.taskFrom}>{pick(CHARACTERS[task.from].name, language)}</span>
      </span>
      {done && <span className="visually-hidden">, {t('level.solved')}</span>}
      {next && <span className={styles.nextBadge}>{t('level.nextUp')}</span>}
    </Link>
  )
}
