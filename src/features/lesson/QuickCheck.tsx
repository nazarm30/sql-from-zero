import { useState } from 'react'
import { RichText } from '../../components/RichText'
import { pick, type Localized, type QuickCheck as Check } from '../../course/types'
import { useI18n } from '../../i18n/context'
import styles from './QuickCheck.module.css'

type LabelKind = 'number' | 'code' | 'text'

const kindOf = (label: string | Localized): LabelKind =>
  typeof label !== 'string' ? 'text' : /^[\d.]+$/.test(label) ? 'number' : 'code'

/** A one-question check with instant, explained feedback. It never blocks moving on. */
export function QuickCheck({ check }: { check: Check }) {
  const { language, t } = useI18n()
  const [picked, setPicked] = useState<number | null>(null)
  const label = (value: string | Localized) =>
    typeof value === 'string' ? value : pick(value, language)
  const allNumbers = check.options.every((option) => kindOf(option.label) === 'number')
  const correct = picked === check.answer
  const chosen = picked === null ? null : check.options[picked]
  const feedback = correct
    ? pick(check.right, language)
    : chosen
      ? pick(chosen.why ?? check.wrong, language)
      : null

  return (
    <section className={styles.check} aria-labelledby="quick-check-title">
      <p id="quick-check-title" className={styles.kicker}>
        {t('lesson.check')}
      </p>
      <p className={styles.question}>
        <RichText text={pick(check.question, language)} />
      </p>
      <div className={styles.options} data-layout={allNumbers ? 'grid' : 'list'}>
        {check.options.map((option, i) => (
          <button
            key={i}
            type="button"
            className={styles.option}
            data-kind={kindOf(option.label)}
            data-state={picked === i ? (i === check.answer ? 'right' : 'wrong') : undefined}
            aria-pressed={picked === i}
            onClick={() => setPicked(i)}
          >
            {label(option.label)}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {feedback && (
          <p className={styles.feedback} data-state={correct ? 'right' : 'wrong'}>
            <RichText text={feedback} />
          </p>
        )}
      </div>
    </section>
  )
}
