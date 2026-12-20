import { pick, type Localized } from '../course/types'
import { useI18n } from '../i18n/context'
import styles from './Choices.module.css'

type LabelKind = 'number' | 'code' | 'text'

/** Short values such as 30, 4.14, 04 or 2026-04: shown big, bold and centred. */
const isValue = (label: string | Localized) =>
  typeof label === 'string' && /^-?[\d.,:/-]+$/.test(label)

interface Props {
  labels: Array<string | Localized>
  /** Shown beside each label, e.g. a price. */
  details?: Array<string | undefined>
  picked: number | null
  answer: number
  onPick(index: number): void
}

/**
 * Answer buttons for quick checks and Predict tasks. Numbers sit side by side; SQL and
 * sentences get a row each. A picked button turns green if right, fig if not.
 */
export function Choices({ labels, details, picked, answer, onPick }: Props) {
  const { language } = useI18n()
  // One style per question, so options can be compared at a glance: values when every
  // option is a value, otherwise SQL in code font and sentences in text.
  const allValues = labels.every(isValue)
  const kindOf = (label: string | Localized): LabelKind =>
    allValues ? 'number' : typeof label === 'string' ? 'code' : 'text'
  return (
    <div className={styles.options} data-layout={allValues ? 'grid' : 'list'}>
      {labels.map((label, i) => (
        <button
          key={i}
          type="button"
          className={styles.option}
          data-kind={kindOf(label)}
          data-state={picked === i ? (i === answer ? 'right' : 'wrong') : undefined}
          aria-pressed={picked === i}
          onClick={() => onPick(i)}
        >
          <span>{typeof label === 'string' ? label : pick(label, language)}</span>
          {details?.[i] && <span className={styles.detail}>{details[i]}</span>}
        </button>
      ))}
    </div>
  )
}
