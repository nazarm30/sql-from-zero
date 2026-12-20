import { pick, type Localized } from '../course/types'
import { useI18n } from '../i18n/context'
import styles from './Choices.module.css'

type LabelKind = 'number' | 'code' | 'text'

const kindOf = (label: string | Localized): LabelKind =>
  typeof label !== 'string' ? 'text' : /^[\d.]+$/.test(label) ? 'number' : 'code'

interface Props {
  labels: Array<string | Localized>
  picked: number | null
  answer: number
  onPick(index: number): void
}

/**
 * Answer buttons for quick checks and Predict tasks. Numbers sit side by side; SQL and
 * sentences get a row each. A picked button turns green if right, fig if not.
 */
export function Choices({ labels, picked, answer, onPick }: Props) {
  const { language } = useI18n()
  const allNumbers = labels.every((label) => kindOf(label) === 'number')
  return (
    <div className={styles.options} data-layout={allNumbers ? 'grid' : 'list'}>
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
          {typeof label === 'string' ? label : pick(label, language)}
        </button>
      ))}
    </div>
  )
}
