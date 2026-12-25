import { useMemo, type CSSProperties } from 'react'
import type { UnionDemo as Demo } from '../../course/types'
import { useI18n } from '../../i18n/context'
import { StagedDemo, type Stage } from './StagedDemo'
import styles from './UnionDemo.module.css'

const ROW = 38 // px from one row to the next
const HEADER = 40 // px for the names above the rows

/**
 * UNION ALL and UNION, animated: two results side by side, then one on top of the other.
 * UNION goes on to a third stage, where the repeated rows drop out.
 */
export function UnionDemo({ demo }: { demo: Demo }) {
  const { t } = useI18n()
  const rows = useMemo(() => {
    const { first, second } = demo
    const all = [
      ...first.values.map((value, i) => ({ value, i, source: 0, repeat: false })),
      ...second.values.map((value, i) => ({
        value,
        i,
        source: 1,
        repeat: demo.repeats === 'removed' && first.values.includes(value),
      })),
    ]
    let slot = 0
    // Where each row stands once the repeats are gone; a repeat stays put while it fades.
    return all.map((row, stacked) => ({ ...row, stacked, final: row.repeat ? slot : slot++ }))
  }, [demo])
  const kept = rows.filter((row) => !row.repeat).length

  const stages: Stage[] = [
    {
      name: t('demo.results'),
      caption: demo.captions[0],
      height: HEADER + Math.max(demo.first.values.length, demo.second.values.length) * ROW,
    },
    { name: t('demo.stacked'), caption: demo.captions[1], height: HEADER + rows.length * ROW },
  ]
  const last = demo.captions[2]
  if (last) stages.push({ name: t('demo.unique'), caption: last, height: HEADER + kept * ROW })

  return (
    <StagedDemo
      title={t('demo.title', { sql: demo.repeats === 'removed' ? 'UNION' : 'UNION ALL' })}
      stages={stages}
    >
      {(stage) => (
        <>
          {[demo.first, demo.second].map((result, source) => (
            <div key={source} className={styles.name} data-source={source}>
              {result.table}
            </div>
          ))}
          <div className={styles.column}>{demo.column}</div>
          {rows.map((row) => (
            <div
              key={`${row.source}-${row.i}`}
              className={styles.row}
              data-source={row.source}
              data-repeat={row.repeat || undefined}
              style={
                {
                  '--i': row.stacked,
                  top: HEADER + (stage === 0 ? row.i : stage === 1 ? row.stacked : row.final) * ROW,
                } as CSSProperties
              }
            >
              {row.value}
            </div>
          ))}
        </>
      )}
    </StagedDemo>
  )
}
