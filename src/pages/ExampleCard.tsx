import { CheckIcon } from '../components/CheckIcon'
import { SqlCode } from '../components/SqlCode'
import { CHARACTERS } from '../course/characters'
import { pick } from '../course/types'
import { StoryMessage } from '../features/task/StoryMessage'
import { useI18n } from '../i18n/context'
import styles from './ExampleCard.module.css'
import { EXAMPLE, EXAMPLE_MESSAGE, EXAMPLE_RESULT } from './exampleTask'

/** A real task from the course, already solved: the question, the query, its result, the reply. */
export function ExampleCard() {
  const { language, t, tn } = useI18n()
  const { level, task, number } = EXAMPLE
  const { rowCount, columns, firstRows } = EXAMPLE_RESULT
  const firstName = pick(CHARACTERS[task.from].name, language).split(' ')[0] ?? ''

  return (
    <figure className={styles.card} aria-label={t('home.example')}>
      <p className={styles.place}>
        {t('home.where', { level: level.id, number })} ·{' '}
        <strong>{pick(task.title, language)}</strong>
      </p>

      <StoryMessage from={task.from} message={EXAMPLE_MESSAGE} />

      <div className={styles.query}>
        <SqlCode sql={task.solution} />
      </div>

      <div className={styles.result}>
        <p className={styles.counts}>
          {tn('count.rows', rowCount)} × {tn('count.columns', columns.length)} ·{' '}
          {t('result.firstRows', { count: firstRows.length })}
        </p>
        <table className={styles.table}>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {firstRows.map((row) => (
              <tr key={row.join(' ')}>
                {row.map((value, i) => (
                  <td key={columns[i]}>{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.correct}>
        <span className={styles.check} aria-hidden="true">
          <CheckIcon size={14} />
        </span>
        <p>
          <strong>{t('feedback.correct')}.</strong>{' '}
          {t('feedback.reply', { name: firstName, reply: pick(task.reply, language) })}
        </p>
      </div>
    </figure>
  )
}
