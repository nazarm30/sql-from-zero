import { useState } from 'react'
import { taskInfo } from '../../analytics/milestones'
import { track } from '../../analytics/track'
import { Choices } from '../../components/Choices'
import { RichText } from '../../components/RichText'
import { SqlCode } from '../../components/SqlCode'
import type { TaskLocation } from '../../course/levels'
import { pick, type PredictTask } from '../../course/types'
import type { RunOutcome } from '../../engine/types'
import { useI18n } from '../../i18n/context'
import { ResultTable } from './ResultTable'
import { recordSolve, type SolveResult } from './solve'
import { SuccessPanel } from './SuccessPanel'
import styles from './TaskScreen.module.css'

interface Props {
  location: TaskLocation
  task: PredictTask
  run(sql: string): Promise<RunOutcome>
}

/** Predict: read a query, pick an answer, learn why, then see what it really returns. */
export function PredictTaskPanel({ location, task, run }: Props) {
  const { language, t } = useI18n()
  const [picked, setPicked] = useState<number | null>(null)
  const [wrongPicks, setWrongPicks] = useState(0)
  const [solved, setSolved] = useState<SolveResult | null>(null)
  const [actual, setActual] = useState<RunOutcome | null>(null)

  function onPick(index: number) {
    setPicked(index)
    if (!solved) {
      const detail = index === task.answer ? 'pass' : `wrong:option-${index + 1}`
      track({ name: 'task_check', task: task.id, ...taskInfo(task.id), detail })
    }
    if (index !== task.answer) {
      setWrongPicks((n) => n + 1)
      return
    }
    if (!solved) {
      setSolved(recordSolve(location, wrongPicks === 0))
      if (!task.queryHidden) void run(task.query).then(setActual)
    }
  }

  const chosen = picked === null ? null : task.options[picked]
  const right = picked === task.answer

  return (
    <>
      <section className={styles.predict} aria-labelledby="predict-question">
        {!task.queryHidden && (
          <figure className={styles.predictQuery} aria-label={t('predict.query')}>
            <SqlCode sql={task.query} />
          </figure>
        )}
        <p id="predict-question" className={styles.predictQuestion}>
          <RichText text={pick(task.question, language)} />
        </p>
        <Choices
          labels={task.options.map((option) => option.label)}
          details={task.options.map((option) => option.detail)}
          picked={picked}
          answer={task.answer}
          onPick={onPick}
        />
        <div aria-live="polite">
          {chosen && (
            <p className={styles.predictWhy} data-state={right ? 'right' : 'wrong'}>
              <RichText text={pick(chosen.why, language)} />
            </p>
          )}
        </div>
      </section>

      {solved && <SuccessPanel location={location} result={solved} />}

      {solved && actual?.kind === 'result' && (
        <ResultTable result={actual.result} title={t('predict.result')} />
      )}
    </>
  )
}
