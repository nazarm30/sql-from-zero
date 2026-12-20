import styles from './ProgressBar.module.css'

interface Props {
  solved: number
  total: number
  tone?: 'leaf' | 'fig'
  className?: string
}

/** A thin bar; the numbers next to it carry the meaning for screen readers. */
export function ProgressBar({ solved, total, tone = 'leaf', className }: Props) {
  const share = total > 0 ? Math.round((solved / total) * 100) : 0
  return (
    <span
      className={[styles.track, className].filter(Boolean).join(' ')}
      data-tone={tone}
      aria-hidden="true"
    >
      <span className={styles.fill} style={{ width: `${share}%` }} />
    </span>
  )
}
