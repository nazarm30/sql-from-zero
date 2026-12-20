import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useDocumentTitle } from '../../app/useDocumentTitle'
import { RichText } from '../../components/RichText'
import { SqlCode } from '../../components/SqlCode'
import { CHARACTERS } from '../../course/characters'
import {
  lessonForTask,
  lessonPath,
  nextTask,
  tablesFor,
  taskPath,
  type TaskLocation,
} from '../../course/levels'
import { TABLES } from '../../course/tables'
import { pick, type TableName } from '../../course/types'
import { checkAnswer } from '../../engine/checker'
import { useEngine, useEngineStatus } from '../../engine/hooks'
import type { ResultSet, RunOutcome } from '../../engine/types'
import { useI18n } from '../../i18n/context'
import { getProgress, markSolved, saveDraft, useProgress } from '../../progress/progress'
import { describeFeedback, type FeedbackState } from './feedback'
import { ResultTable } from './ResultTable'
import { SchemaDialog, TableIcon } from './SchemaDialog'
import { SqlEditor, type SqlEditorHandle } from './SqlEditor'
import { StoryMessage } from './StoryMessage'
import styles from './TaskScreen.module.css'

const isMac = () =>
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

/** Failed checks before the solution is offered (it is also offered once every hint is used). */
const ATTEMPTS_BEFORE_SOLUTION = 2

export function TaskScreen({ location }: { location: TaskLocation }) {
  const { level, task, number } = location
  const { language, t, tn } = useI18n()
  const engine = useEngine()
  const { status, retry } = useEngineStatus(engine)
  const progress = useProgress()
  const editor = useRef<SqlEditorHandle>(null)

  const tables = useMemo(() => tablesFor(level), [level])
  const schema = useMemo(
    () => Object.fromEntries(tables.map((name) => [name, TABLES[name].columns.map((c) => c.name)])),
    [tables],
  )
  const initialSql = useMemo(() => getProgress().drafts[task.id] ?? task.starter ?? '', [task])

  const sql = useRef(initialSql)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<ResultSet | null>(null)
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)
  const [failedChecks, setFailedChecks] = useState(0)
  const [hintsShown, setHintsShown] = useState(0)
  const [solutionShown, setSolutionShown] = useState(false)
  const [draftSaved, setDraftSaved] = useState(false)
  const [openTable, setOpenTable] = useState<TableName | null>(null)

  const title = pick(task.title, language)
  useDocumentTitle(`${title} · ${t('app.name')}`)

  const run = useCallback((text: string) => engine.run(text, tables), [engine, tables])
  const ready = status === 'ready' && !busy

  // Save the draft shortly after the student stops typing.
  const draftTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const onChange = useCallback(
    (value: string) => {
      sql.current = value
      setDraftSaved(false)
      clearTimeout(draftTimer.current)
      draftTimer.current = setTimeout(() => {
        saveDraft(task.id, value)
        setDraftSaved(value.trim() !== '')
      }, 500)
    },
    [task.id],
  )
  useEffect(() => () => clearTimeout(draftTimer.current), [])

  function showOutcome(outcome: RunOutcome): boolean {
    if (outcome.kind === 'result') {
      setResult(outcome.result)
      return true
    }
    setResult(null)
    if (outcome.kind === 'error') setFeedback({ kind: 'error', message: outcome.message })
    else if (outcome.kind === 'timeout') setFeedback({ kind: 'timeout' })
    else setFeedback({ kind: 'no-table' })
    return false
  }

  const onRun = useCallback(async () => {
    if (!ready) return
    const text = sql.current.trim()
    if (!text) return setFeedback({ kind: 'empty' })
    setBusy(true)
    setFeedback(null)
    showOutcome(await run(text))
    setBusy(false)
  }, [ready, run])

  const onCheck = useCallback(async () => {
    if (!ready) return
    const text = sql.current.trim()
    if (!text) return setFeedback({ kind: 'empty' })
    setBusy(true)
    setFeedback(null)
    const outcome = await run(text)
    const fail = () => setFailedChecks((n) => n + 1)

    if (outcome.kind === 'error' || outcome.kind === 'timeout') {
      showOutcome(outcome)
      fail()
    } else {
      const reference = await run(task.solution)
      if (reference.kind !== 'result') {
        setFeedback({ kind: 'broken' })
      } else {
        const got = outcome.kind === 'result' ? outcome.result : null
        setResult(got)
        const verdict = checkAnswer(got, reference.result, text, task.check)
        if (verdict.correct) {
          const firstTry = failedChecks === 0
          markSolved(task.id, firstTry)
          setFeedback({ kind: 'correct', firstTry })
        } else {
          setFeedback({ kind: 'wrong', verdict })
          fail()
        }
      }
    }
    setBusy(false)
  }, [ready, run, task, failedChecks])

  const hints = task.hints
  const solutionOffered =
    !solutionShown && (failedChecks >= ATTEMPTS_BEFORE_SOLUTION || hintsShown >= hints.length)

  function resetEditor() {
    editor.current?.setValue(task.starter ?? '')
    editor.current?.focus()
    setFeedback(null)
    setResult(null)
  }

  const solved = Boolean(progress.solved[task.id])
  const next = nextTask(location)
  const character = CHARACTERS[task.from]
  const lesson = lessonForTask(location)

  return (
    <article className={styles.screen}>
      <header>
        <p className={styles.position}>
          <span>
            <Link to={`/levels/${level.id}`} className={styles.levelLink}>
              {t('task.levelLink', { level: level.id, levelTitle: pick(level.title, language) })}
            </Link>
            {' · '}
            {t('task.number', { number, total: level.tasks.length })}
          </span>
          {solved && <span className={styles.solvedBadge}>{t('task.solved')}</span>}
        </p>
        <h1 className={styles.title}>{title}</h1>
      </header>

      <StoryMessage from={task.from} message={task.message} />

      {lesson && (
        <div className={styles.lessonBanner}>
          <span className={styles.lessonWho}>
            <span className={styles.lessonAvatar} aria-hidden="true">
              {CHARACTERS.olena.initials}
            </span>
            <span>
              <strong>{t('lesson.banner')}</strong> {pick(lesson.lesson.title, language)}
            </span>
          </span>
          <Link
            to={lessonPath(lesson)}
            state={{ returnTo: taskPath(location) }}
            className={styles.lessonLink}
          >
            {t('lesson.open')}
          </Link>
        </div>
      )}

      <div className={styles.tables}>
        <span className={styles.tablesLabel}>{t('task.tables')}</span>
        {tables.map((name) => (
          <button
            key={name}
            type="button"
            className={styles.tableButton}
            aria-haspopup="dialog"
            onClick={() => setOpenTable(name)}
          >
            <span className={styles.tableIcon}>
              <TableIcon />
            </span>
            {name}
          </button>
        ))}
        <span className={styles.tablesHint}>{t('task.tablesHint')}</span>
      </div>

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
          placeholder={t('editor.placeholder')}
          onChange={onChange}
          onRun={() => void onRun()}
          onCheck={() => void onCheck()}
        />
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.runButton}
            onClick={() => void onRun()}
            disabled={!ready}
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
            disabled={!ready}
          >
            {t('action.check')}
          </button>
          {hintsShown < hints.length && (
            <button
              type="button"
              className={styles.quietButton}
              onClick={() => setHintsShown((n) => n + 1)}
            >
              {t('action.hint', { number: hintsShown + 1, total: hints.length })}
            </button>
          )}
          {solutionOffered && (
            <button
              type="button"
              className={styles.quietButton}
              onClick={() => setSolutionShown(true)}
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

      <div aria-live="polite">
        {feedback?.kind === 'correct' ? (
          <div className={styles.feedback} data-tone="correct">
            <span className={styles.feedbackIcon} aria-hidden="true">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12l5 5L19 7" />
              </svg>
            </span>
            <div className={styles.feedbackText}>
              <strong className={styles.feedbackTitle}>
                {t(feedback.firstTry ? 'feedback.correctFirstTry' : 'feedback.correct')}
              </strong>
              <span>
                {t('feedback.reply', {
                  name: pick(character.name, language).split(' ')[0] ?? '',
                  reply: pick(task.reply, language),
                })}
              </span>
            </div>
            {next ? (
              <Link className={styles.nextLink} to={taskPath(next)}>
                {t('action.next')}
              </Link>
            ) : (
              <span className={styles.lastOne}>
                {t('task.lastOne')} <Link to="/">{t('action.home')}</Link>
              </span>
            )}
          </div>
        ) : (
          feedback && <FeedbackBox text={describeFeedback(feedback, { t, tn })} />
        )}
      </div>

      {result && <ResultTable result={result} title={t('result.title')} />}

      {openTable && (
        <SchemaDialog
          table={TABLES[openTable]}
          onClose={() => setOpenTable(null)}
          onPickColumn={(name) => {
            setOpenTable(null)
            editor.current?.insert(name)
          }}
          runPreview={run}
        />
      )}
    </article>
  )
}

function FeedbackBox({ text }: { text: ReturnType<typeof describeFeedback> }) {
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
