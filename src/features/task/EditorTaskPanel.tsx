import { useCallback, useEffect, useId, useMemo, useRef, useState, type RefObject } from 'react'
import { taskInfo } from '../../analytics/milestones'
import { track } from '../../analytics/track'
import { RichText } from '../../components/RichText'
import { SqlCode } from '../../components/SqlCode'
import type { TaskLocation } from '../../course/levels'
import { hintsOf, pick, starterOf, type EditorTask } from '../../course/types'
import { checkAnswer } from '../../engine/checker'
import { explainError } from '../../engine/errors'
import type { EngineStatus } from '../../engine/hooks'
import type { ResultSet, RunOutcome } from '../../engine/types'
import { useI18n } from '../../i18n/context'
import { getProgress, saveDraft } from '../../progress/progress'
import { describeFeedback, type FeedbackState } from './feedback'
import { FeedbackBox } from './FeedbackBox'
import { ResultTable } from './ResultTable'
import { ATTEMPTS_BEFORE_SOLUTION, recordSolve, type SolveResult } from './solve'
import { SqlEditor, type SqlEditorHandle } from './SqlEditor'
import { SuccessPanel } from './SuccessPanel'
import styles from './TaskScreen.module.css'

const isMac = () =>
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

interface Props {
  location: TaskLocation
  task: EditorTask
  editor: RefObject<SqlEditorHandle | null>
  schema: Record<string, readonly string[]>
  run(sql: string): Promise<RunOutcome>
  status: EngineStatus
  retry(): void
}

/** Write, Fix and Challenge tasks: the editor, Run and Check, hints, feedback and results. */
export function EditorTaskPanel({ location, task, editor, schema, run, status, retry }: Props) {
  const { language, t, tn } = useI18n()
  const kind = task.kind ?? 'write'
  const starter = starterOf(task)
  const initialSql = useMemo(() => getProgress().drafts[task.id] ?? starter, [task.id, starter])

  const keysId = useId()
  const sql = useRef(initialSql)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<ResultSet | null>(null)
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)
  const [solved, setSolved] = useState<SolveResult | null>(null)
  const [failedChecks, setFailedChecks] = useState(0)
  const [hintsShown, setHintsShown] = useState(0)
  const [solutionShown, setSolutionShown] = useState(false)
  const [draftSaved, setDraftSaved] = useState(false)
  const ready = status === 'ready' && !busy
  const record = useCallback(
    (name: 'task_check' | 'hint_open' | 'solution_open', extra: { detail?: string; n?: number }) =>
      track({ name, task: task.id, ...taskInfo(task.id), ...extra }),
    [task.id],
  )

  // Save the draft shortly after the student stops typing.
  const draftTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const onChange = useCallback(
    (value: string) => {
      sql.current = value
      setDraftSaved(false)
      clearTimeout(draftTimer.current)
      draftTimer.current = setTimeout(() => {
        saveDraft(task.id, value === starter ? '' : value)
        setDraftSaved(value.trim() !== '' && value !== starter)
      }, 500)
    },
    [task.id, starter],
  )
  useEffect(() => () => clearTimeout(draftTimer.current), [])

  function show(feedbackState: FeedbackState | null, table: ResultSet | null = null) {
    setSolved(null)
    setFeedback(feedbackState)
    setResult(table)
  }

  function explain(outcome: Exclude<RunOutcome, { kind: 'result' }>) {
    if (outcome.kind === 'error') show({ kind: 'error', message: outcome.message })
    else if (outcome.kind === 'timeout') show({ kind: 'timeout' })
    else show({ kind: 'no-table' })
  }

  const onRun = useCallback(async () => {
    if (!ready) return
    const text = sql.current.trim()
    if (!text) return show({ kind: 'empty' })
    setBusy(true)
    const outcome = await run(text)
    if (outcome.kind === 'result') show(null, outcome.result)
    else explain(outcome)
    setBusy(false)
  }, [ready, run])

  const onCheck = useCallback(async () => {
    if (!ready) return
    const text = sql.current.trim()
    if (!text) return show({ kind: 'empty' })
    setBusy(true)
    const outcome = await run(text)
    const fail = () => setFailedChecks((n) => n + 1)

    if (outcome.kind === 'error' || outcome.kind === 'timeout') {
      explain(outcome)
      fail()
      record('task_check', {
        detail:
          outcome.kind === 'timeout' ? 'timeout' : `error:${explainError(outcome.message).kind}`,
      })
    } else {
      const reference = await run(task.solution)
      if (reference.kind !== 'result') {
        show({ kind: 'broken' })
      } else {
        const got = outcome.kind === 'result' ? outcome.result : null
        const verdict = checkAnswer(got, reference.result, text, task.check)
        if (verdict.correct) {
          record('task_check', { detail: 'pass' })
          show(null, got)
          setSolved(recordSolve(location, failedChecks === 0))
        } else {
          record('task_check', { detail: `wrong:${verdict.reason}` })
          show({ kind: 'wrong', verdict }, got)
          fail()
        }
      }
    }
    setBusy(false)
  }, [ready, run, task, failedChecks, location, record])

  const hints = hintsOf(task)
  const solutionOffered =
    !solutionShown &&
    (failedChecks >= ATTEMPTS_BEFORE_SOLUTION[kind] ||
      (kind !== 'challenge' && hintsShown >= hints.length))

  function resetEditor() {
    editor.current?.setValue(starter)
    editor.current?.focus()
    show(null)
  }

  return (
    <>
      <section className={styles.editorPanel} aria-label={t('editor.title')}>
        <div className={styles.editorBar}>
          <span>{t('editor.title')}</span>
          <span>{t('editor.shortcut', { key: isMac() ? '⌘' : 'Ctrl' })}</span>
        </div>
        <SqlEditor
          ref={editor}
          initialValue={initialSql}
          schema={schema}
          label={t('editor.label')}
          describedBy={keysId}
          placeholder={t('editor.placeholder')}
          onChange={onChange}
          onRun={() => void onRun()}
          onCheck={() => void onCheck()}
        />
        {/* Tab indents inside the editor, so keyboard users need the way out. */}
        <p id={keysId} className={styles.keysHint}>
          {t('editor.keys', { key: isMac() ? '⌘' : 'Ctrl' })}
        </p>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.runButton}
            onClick={() => void onRun()}
            // While a query runs the buttons only look disabled: a truly disabled button
            // drops keyboard focus to the top of the page.
            disabled={status !== 'ready'}
            aria-disabled={busy || undefined}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 4l13 8-13 8z" />
            </svg>
            {t('action.run')}
          </button>
          <button
            type="button"
            className={styles.checkButton}
            onClick={() => void onCheck()}
            disabled={status !== 'ready'}
            aria-disabled={busy || undefined}
          >
            {t('action.check')}
          </button>
          {hintsShown < hints.length && (
            <button
              type="button"
              className={styles.quietButton}
              onClick={() => {
                record('hint_open', { n: hintsShown + 1 })
                setHintsShown((n) => n + 1)
              }}
            >
              {t('action.hint', { number: hintsShown + 1, total: hints.length })}
            </button>
          )}
          {solutionOffered && (
            <button
              type="button"
              className={styles.quietButton}
              onClick={() => {
                record('solution_open', {})
                setSolutionShown(true)
              }}
            >
              {t('action.solution')}
            </button>
          )}
          <output className={styles.status}>
            {status === 'loading' && t('engine.loading')}
            {status === 'ready' && draftSaved && t('editor.draftSaved')}
          </output>
          <button type="button" className={styles.resetButton} onClick={resetEditor}>
            {t('action.reset')}
          </button>
        </div>
      </section>

      {status === 'failed' && (
        <div className={styles.feedback} data-tone="wrong" role="alert">
          <div className={styles.feedbackText}>
            <strong className={styles.feedbackTitle}>{t('engine.failed')}</strong>
          </div>
          <button type="button" className={styles.runButton} onClick={retry}>
            {t('engine.retry')}
          </button>
        </div>
      )}

      {(hintsShown > 0 || solutionShown) && (
        <section className={styles.hints} aria-label={t('hints.title')}>
          <ol className={styles.hintList}>
            {hints.slice(0, hintsShown).map((hint, i) => (
              <li key={i}>
                <strong>{t('hints.item', { number: i + 1 })}.</strong>{' '}
                <RichText text={pick(hint, language)} />
              </li>
            ))}
          </ol>
          {solutionShown && (
            <div className={styles.solution}>
              <strong>{t('solution.title')}</strong>
              <SqlCode sql={task.solution} className={styles.solutionCode} />
              <p className={styles.solutionNote}>{t('solution.note')}</p>
            </div>
          )}
        </section>
      )}

      <div aria-live="polite" className={styles.outcome}>
        {solved ? (
          <SuccessPanel location={location} result={solved} />
        ) : (
          feedback && <FeedbackBox text={describeFeedback(feedback, { t, tn })} />
        )}
      </div>

      {result && <ResultTable result={result} title={t('result.title')} />}
    </>
  )
}
