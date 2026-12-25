import { Fragment, useMemo, type CSSProperties } from 'react'
import type { JoinDemo as Demo } from '../../course/types'
import { useI18n } from '../../i18n/context'
import styles from './JoinDemo.module.css'
import { StagedDemo } from './StagedDemo'

const ROW = 38 // px from one row to the next
const CHIP = 32 // px, a row's own height
const HEADER = 62 // px for the table's name and its column names

type Side = 'left' | 'right'
/** Half a joined row on its way: where it starts, and where it lands (null: it drops out). */
interface Half {
  key: string
  side: Side
  cells: readonly (string | number)[]
  from: number | null
  to: number | null
  tone: number | null
}

/**
 * JOIN and LEFT JOIN, animated: two tables side by side, a line between every pair of rows
 * with the same value in the ON column, then the pairs pulled together into single rows.
 * A row with several partners is copied for each of them, as it is in the result.
 */
export function JoinDemo({ demo }: { demo: Demo }) {
  const { t } = useI18n()
  const { left, right, on } = demo
  const keyAt = { left: left.columns.indexOf(on), right: right.columns.indexOf(on) }

  const { pairs, halves, count } = useMemo(() => {
    const leftKey = left.columns.indexOf(on)
    const rightKey = right.columns.indexOf(on)
    // One colour per value that has a partner; the rest stay grey.
    const matched = [...new Set(right.rows.map((row) => row[rightKey]!))].filter((value) =>
      left.rows.some((row) => row[leftKey] === value),
    )
    const tone = (value: string | number) => {
      const index = matched.indexOf(value)
      return index < 0 ? null : index
    }
    const pairs: { l: number; r: number; tone: number }[] = []
    const halves: Half[] = []
    let count = 0
    left.rows.forEach((row, l) => {
      const value = row[leftKey]!
      const partners = right.rows.flatMap((other, r) => (other[rightKey] === value ? [r] : []))
      const half = { side: 'left' as const, cells: row, from: l, tone: tone(value) }
      for (const r of partners) {
        pairs.push({ l, r, tone: matched.indexOf(value) })
        halves.push({ ...half, key: `l${l}-${r}`, to: count })
        halves.push({
          key: `r${l}-${r}`,
          side: 'right',
          cells: right.rows[r]!,
          from: r,
          to: count,
          tone: tone(value),
        })
        count++
      }
      if (partners.length === 0) {
        const kept = demo.join === 'left'
        halves.push({ ...half, key: `l${l}`, to: kept ? count : null })
        if (kept) {
          // Nobody to pair with, so NULLs appear in the other table's columns.
          halves.push({
            key: `null${l}`,
            side: 'right',
            cells: right.columns.map(() => 'NULL'),
            from: null,
            to: count,
            tone: null,
          })
          count++
        }
      }
    })
    right.rows.forEach((row, r) => {
      if (pairs.some((pair) => pair.r === r)) return
      halves.push({ key: `r${r}`, side: 'right', cells: row, from: r, to: null, tone: null })
    })
    return { pairs, halves, count }
  }, [left, right, on, demo.join])

  const tablesHeight = HEADER + Math.max(left.rows.length, right.rows.length) * ROW
  const middle = (row: number) => row * ROW + CHIP / 2

  return (
    <StagedDemo
      title={t('demo.title', { sql: `${demo.join === 'left' ? 'LEFT JOIN' : 'JOIN'} … ON ${on}` })}
      stages={[
        { name: t('demo.tables'), caption: demo.captions[0], height: tablesHeight },
        { name: t('demo.match'), caption: demo.captions[1], height: tablesHeight },
        { name: t('demo.joined'), caption: demo.captions[2], height: HEADER + count * ROW },
      ]}
    >
      {(stage) => (
        <>
          {(['left', 'right'] as const).map((side) => (
            <div key={side} className={styles.header} data-side={side}>
              <strong>{demo[side].table}</strong>
              <span className={styles.columns}>
                {demo[side].columns.map((column, c) => (
                  <span key={column} data-on={c === keyAt[side] || undefined}>
                    <Breakable name={column} />
                  </span>
                ))}
              </span>
            </div>
          ))}

          <svg
            className={styles.lines}
            style={{ top: HEADER, height: tablesHeight - HEADER }}
            viewBox={`0 0 100 ${tablesHeight - HEADER}`}
            preserveAspectRatio="none"
          >
            {pairs.map(({ l, r, tone }, i) => (
              <line
                key={i}
                x1="0"
                y1={middle(l)}
                x2="100"
                y2={middle(r)}
                pathLength={1}
                style={{ '--i': i, '--tone': `var(--demo-tone-${tone % 4})` } as CSSProperties}
              />
            ))}
          </svg>

          {halves.map((half) => {
            const slot = stage < 2 ? (half.from ?? half.to!) : (half.to ?? half.from!)
            const hidden = stage < 2 ? half.from === null : half.to === null
            return (
              <div
                key={half.key}
                className={styles.half}
                data-side={half.side}
                data-hidden={hidden || undefined}
                data-alone={half.tone === null || undefined}
                data-null={half.from === null || undefined}
                style={
                  {
                    top: HEADER + slot * ROW,
                    '--i': half.to ?? 0,
                    ...(half.tone === null
                      ? {}
                      : { '--tone': `var(--demo-tone-${half.tone % 4})` }),
                  } as CSSProperties
                }
              >
                {half.cells.map((cell, c) => (
                  <span key={c} data-on={c === keyAt[half.side] || undefined}>
                    {cell}
                  </span>
                ))}
              </div>
            )
          })}
        </>
      )}
    </StagedDemo>
  )
}

/** Lets customer_id break after the underscore on narrow screens. */
function Breakable({ name }: { name: string }) {
  const parts = name.split('_')
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <>
          _<wbr />
        </>
      )}
    </Fragment>
  ))
}
