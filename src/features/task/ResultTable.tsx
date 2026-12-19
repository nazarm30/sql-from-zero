import { formatCell, isNumericColumn } from '../../engine/format'
import type { ResultSet } from '../../engine/types'
import { useI18n } from '../../i18n/context'
import styles from './ResultTable.module.css'

/** Rows drawn on screen. Checking always uses the whole result. */
export const SHOWN_ROWS = 200

interface Props {
  result: ResultSet
  /** Words before the row and column counts, e.g. "Result". */
  title: string
  compact?: boolean
}

export function ResultTable({ result, title, compact = false }: Props) {
  const { t, tn } = useI18n()
  const rowCount = tn('count.rows', result.rows.length)
  const rows = result.truncated ? t('result.moreThan', { rows: rowCount }) : rowCount
  const shown = result.rows.slice(0, SHOWN_ROWS)
  const meta = [title, `${rows} × ${tn('count.columns', result.columns.length)}`]
  if (result.rows.length > SHOWN_ROWS) meta.push(t('result.firstRows', { count: SHOWN_ROWS }))

  return (
    <section className={styles.panel} data-compact={compact || undefined} aria-label={title}>
      <p className={styles.meta}>{meta.join(' · ')}</p>
      {shown.length === 0 ? (
        <p className={styles.empty}>{t('result.empty')}</p>
      ) : (
        <div className={styles.scroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {result.columns.map((column, i) => (
                  <th
                    key={i}
                    scope="col"
                    data-numeric={isNumericColumn(result.columnTypes[i] ?? 'mixed') || undefined}
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((row, r) => (
                <tr key={r}>
                  {row.map((value, c) => {
                    const type = result.columnTypes[c] ?? 'mixed'
                    return (
                      <td
                        key={c}
                        data-numeric={
                          (typeof value === 'number' && isNumericColumn(type)) || undefined
                        }
                        data-null={value === null || undefined}
                      >
                        {formatCell(value, type)}
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
