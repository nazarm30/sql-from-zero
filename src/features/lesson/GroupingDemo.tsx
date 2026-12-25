import { useMemo, type CSSProperties } from 'react'
import type { GroupingDemo as Demo } from '../../course/types'
import { useI18n } from '../../i18n/context'
import styles from './GroupingDemo.module.css'
import { StagedDemo } from './StagedDemo'

const ROW = 38 // px from one card to the next
const HEADER = 40 // px for the group labels above each pile
const RESULT = 64 // px for the result card of a group

/**
 * GROUP BY, animated: rows slide into one pile per value, then each pile shrinks into a
 * single row holding its count.
 */
export function GroupingDemo({ demo }: { demo: Demo }) {
  const { t } = useI18n()

  // Groups in the order SQLite returns them: sorted by value.
  const groups = useMemo(
    () => [...new Set(demo.rows.map(([, value]) => value))].sort(),
    [demo.rows],
  )
  const cards = useMemo(() => {
    const seen = new Map<string, number>()
    return demo.rows.map(([key, value], i) => {
      const inGroup = seen.get(value) ?? 0
      seen.set(value, inGroup + 1)
      return { key: String(key), value, i, group: groups.indexOf(value), inGroup }
    })
  }, [demo.rows, groups])
  const sizes = useMemo(
    () => groups.map((g) => demo.rows.filter(([, value]) => value === g).length),
    [demo.rows, groups],
  )

  return (
    <StagedDemo
      title={t('demo.title', { sql: `GROUP BY ${demo.by}` })}
      stages={[
        { name: t('demo.rows'), caption: demo.captions[0], height: cards.length * ROW },
        {
          name: t('demo.groups'),
          caption: demo.captions[1],
          height: HEADER + Math.max(...sizes) * ROW,
        },
        { name: t('demo.result'), caption: demo.captions[2], height: HEADER + RESULT },
      ]}
      style={{ '--groups': groups.length } as CSSProperties}
    >
      {(stage) => (
        <>
          {groups.map((value, g) => (
            <div
              key={value}
              className={styles.header}
              style={{ '--g': g, '--tone': `var(--demo-tone-${g % 4})` } as CSSProperties}
            >
              {value}
            </div>
          ))}

          {cards.map((card) => (
            <div
              key={card.key}
              className={styles.card}
              style={
                {
                  '--i': card.i,
                  '--g': card.group,
                  '--k': card.inGroup,
                  '--tone': `var(--demo-tone-${card.group % 4})`,
                  top:
                    stage === 0
                      ? card.i * ROW
                      : stage === 1
                        ? HEADER + card.inGroup * ROW
                        : HEADER + Math.min(card.inGroup, 2) * 4,
                } as CSSProperties
              }
            >
              <span className={styles.key}>{card.key}</span>
              <span className={styles.value}>{card.value}</span>
            </div>
          ))}

          {groups.map((value, g) => (
            <div
              key={value}
              className={styles.result}
              style={
                { '--g': g, '--tone': `var(--demo-tone-${g % 4})`, top: HEADER } as CSSProperties
              }
            >
              <strong>{sizes[g]}</strong>
              <span>COUNT(*)</span>
            </div>
          ))}
        </>
      )}
    </StagedDemo>
  )
}
