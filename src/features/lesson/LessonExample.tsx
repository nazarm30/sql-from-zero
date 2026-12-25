import { useEffect, useState } from 'react'
import { RichText } from '../../components/RichText'
import { ScrollBox } from '../../components/ScrollBox'
import { SqlCode } from '../../components/SqlCode'
import { pick, type Illustration, type LessonStep } from '../../course/types'
import { useEngine } from '../../engine/hooks'
import type { RunOutcome } from '../../engine/types'
import { useI18n } from '../../i18n/context'
import { ResultTable } from '../task/ResultTable'
import { GroupingDemo } from './GroupingDemo'
import { JoinDemo } from './JoinDemo'
import { JoinDiagram } from './JoinDiagram'
import styles from './LessonExample.module.css'
import { UnionDemo } from './UnionDemo'

type Example = NonNullable<LessonStep['example']>

/** The example's SQL, with either its real result or a row-by-row illustration. */
export function LessonExample({
  example,
  tables,
}: {
  example: Example
  tables: readonly string[]
}) {
  const { language, t } = useI18n()
  return (
    <figure className={styles.example} aria-label={t('lesson.example')}>
      {example.lead && (
        <p className={styles.lead}>
          <RichText text={pick(example.lead, language)} />
        </p>
      )}
      <SqlCode sql={example.sql} className={styles.sql} />
      {example.demo && <Demo demo={example.demo} />}
      {example.diagram && <JoinDiagram diagram={example.diagram} />}
      {example.show === 'live' ? (
        <LiveResult sql={example.sql} tables={tables} rows={example.rows ?? 6} />
      ) : (
        <IllustrationTable illustration={example.show} />
      )}
    </figure>
  )
}

function Demo({ demo }: { demo: NonNullable<Example['demo']> }) {
  if (demo.kind === 'join') return <JoinDemo demo={demo} />
  if (demo.kind === 'union') return <UnionDemo demo={demo} />
  return <GroupingDemo demo={demo} />
}

function LiveResult({
  sql,
  tables,
  rows,
}: {
  sql: string
  tables: readonly string[]
  rows: number
}) {
  const { t } = useI18n()
  const engine = useEngine()
  const [outcome, setOutcome] = useState<RunOutcome | null>(null)
  const tablesKey = tables.join(',')

  useEffect(() => {
    let active = true
    engine.run(sql, tablesKey.split(',')).then(
      (result) => active && setOutcome(result),
      () => active && setOutcome({ kind: 'error', message: t('engine.failed') }),
    )
    return () => {
      active = false
    }
    // Run once per example; switching language doesn't need a new run.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engine, sql, tablesKey])

  if (!outcome) return <p className={styles.status}>{t('engine.loading')}</p>
  if (outcome.kind !== 'result') {
    return (
      <p className={styles.status}>
        {outcome.kind === 'error' ? outcome.message : t('engine.failed')}
      </p>
    )
  }
  return (
    <div className={styles.result}>
      <ResultTable result={outcome.result} title={t('result.title')} compact limit={rows} />
    </div>
  )
}

function IllustrationTable({ illustration }: { illustration: Illustration }) {
  const { language, t } = useI18n()
  const text = (value: string | { en: string; uk: string }) =>
    typeof value === 'string' ? value : pick(value, language)

  return (
    <ScrollBox className={styles.scroll} label={t('lesson.table')}>
      <table className={styles.table}>
        <thead>
          <tr>
            {illustration.columns.map((column, i) => (
              <th key={i} scope="col" data-code={column.code || undefined}>
                {text(column.label)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {illustration.rows.map((row, r) => (
            <tr key={r} data-highlight={row.highlight || undefined}>
              {row.cells.map((cell, c) =>
                typeof cell === 'object' && 'mark' in cell ? (
                  <td key={c} data-mark={cell.mark}>
                    {t(cell.mark === 'yes' ? 'lesson.yes' : 'lesson.no')}
                  </td>
                ) : (
                  <td key={c} data-code={illustration.columns[c]?.codeCells || undefined}>
                    {text(cell)}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollBox>
  )
}
