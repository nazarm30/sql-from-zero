import { formatNumber, percent } from './statsData'
import styles from './StatsPage.module.css'

/**
 * A ranked list with a bar per row: the name, a bar from a shared baseline, and the value at
 * its tip. `of` sets what 100% means for the share shown on hover (defaults to the largest).
 */
export function BarList({
  rows,
  of,
  empty = 'Nothing yet.',
  limit,
}: {
  rows: { label: string; value: number }[]
  of?: number
  empty?: string
  limit?: number
}) {
  const shown = limit ? rows.slice(0, limit) : rows
  const max = Math.max(1, ...shown.map((r) => r.value))
  const whole = of ?? max
  if (shown.every((r) => r.value === 0)) return <p className={styles.empty}>{empty}</p>

  return (
    <ul className={styles.bars}>
      {shown.map((row) => (
        <li
          key={row.label}
          className={styles.barRow}
          title={`${row.label}: ${formatNumber(row.value)} (${percent(row.value, whole)})`}
        >
          <span className={styles.barLabel}>{row.label}</span>
          <span className={styles.barTrack}>
            <span
              className={styles.bar}
              style={{
                width: row.value > 0 ? `max(4px, calc((100% - 56px) * ${row.value / max}))` : 0,
              }}
            />
            <span className={styles.barValue}>{formatNumber(row.value)}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
