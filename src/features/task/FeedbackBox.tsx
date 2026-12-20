import { RichText } from '../../components/RichText'
import type { FeedbackText } from './feedback'
import styles from './TaskScreen.module.css'

/** A titled message under the editor: info, or something to fix. */
export function FeedbackBox({ text }: { text: FeedbackText }) {
  return (
    <div className={styles.feedback} data-tone={text.tone}>
      <span className={styles.feedbackIcon} aria-hidden="true">
        {text.tone === 'info' ? 'i' : '!'}
      </span>
      <div className={styles.feedbackText}>
        <strong className={styles.feedbackTitle}>{text.title}</strong>
        {text.body && (
          <span>
            <RichText text={text.body} />
          </span>
        )}
        {text.detail && <span className={styles.feedbackDetail}>{text.detail}</span>}
      </div>
    </div>
  )
}
