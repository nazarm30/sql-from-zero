import { useState } from 'react'
import { Choices } from '../../components/Choices'
import { RichText } from '../../components/RichText'
import { pick, type QuickCheck as Check } from '../../course/types'
import { useI18n } from '../../i18n/context'
import styles from './QuickCheck.module.css'

/** A one-question check with instant, explained feedback. It never blocks moving on. */
export function QuickCheck({ check }: { check: Check }) {
  const { language, t } = useI18n()
  const [picked, setPicked] = useState<number | null>(null)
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
      <Choices
        labels={check.options.map((option) => option.label)}
        picked={picked}
        answer={check.answer}
        onPick={setPicked}
      />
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
