import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'
import { taskInfo } from '../../analytics/milestones'
import { track } from '../../analytics/track'
import { useDocumentTitle } from '../../app/useDocumentTitle'
import { CHARACTERS } from '../../course/characters'
import {
  BONUS,
  lessonForTask,
  lessonPath,
  levelPath,
  previousTask,
  tablesFor,
  taskPath,
  type TaskLocation,
} from '../../course/levels'
import { TABLES } from '../../course/tables'
import { kindOf, pick, type TableName } from '../../course/types'
import { useEngine, useEngineStatus } from '../../engine/hooks'
import { useI18n } from '../../i18n/context'
import { useProgress } from '../../progress/progress'
import { EditorTaskPanel } from './EditorTaskPanel'
import { PredictTaskPanel } from './PredictTaskPanel'
import { SchemaDialog, TableIcon } from './SchemaDialog'
import type { SqlEditorHandle } from './SqlEditor'
import { useNextLabel, useStepAfter } from './stepAfter'
import { StepAfterLink } from './StepAfterLink'
import { StoryMessage } from './StoryMessage'
import styles from './TaskScreen.module.css'

/** One task: who asks and what, the lesson behind it, the tables, and the task itself. */
export function TaskScreen({ location }: { location: TaskLocation }) {
  const { level, task, number } = location
  const { language, t } = useI18n()
  const engine = useEngine()
  const { status, retry } = useEngineStatus(engine)
  const progress = useProgress()
  const editor = useRef<SqlEditorHandle>(null)
  const [openTable, setOpenTable] = useState<TableName | null>(null)

  const kind = kindOf(task)
  const tables = useMemo(() => tablesFor(level), [level])
  const schema = useMemo(
    () => Object.fromEntries(tables.map((name) => [name, TABLES[name].columns.map((c) => c.name)])),
    [tables],
  )
  const run = useCallback((sql: string) => engine.run(sql, tables), [engine, tables])

  useEffect(() => {
    track({ name: 'task_open', task: task.id, ...taskInfo(task.id) })
  }, [task.id])

  const title = pick(task.title, language)
  useDocumentTitle(`${title} · ${t('app.name')}`)

  const solved = Boolean(progress.solved[task.id])
  const lesson = lessonForTask(location)
  const after = useStepAfter(location)
  const nextLabel = useNextLabel(after)
  const before = previousTask(location)
  const note =
    kind === 'fix'
      ? t('kind.fix.note')
      : task.kind === 'predict'
        ? t(task.queryHidden ? 'kind.predict.noteNoQuery' : 'kind.predict.note')
        : kind === 'challenge' && !task.tip
          ? t('kind.challenge.note')
          : null

  return (
    <article className={styles.screen}>
      <header>
        <p className={styles.position}>
          <span>
            <Link to={levelPath(level)} className={styles.levelLink}>
              {level.bonus
                ? pick(level.title, language)
                : t('task.levelLink', {
                    level: level.id,
                    levelTitle: pick(level.title, language),
                  })}
            </Link>
            {' · '}
            {t('task.number', { number, total: level.tasks.length })}
          </span>
          {solved && <span className={styles.solvedBadge}>{t('task.solved')}</span>}
          <span className={styles.moves}>
            {before && (
              <Link
                to={taskPath(before)}
                className={styles.moveLink}
                aria-label={t('task.previousLabel')}
              >
                <span aria-hidden="true">←</span>
                {t('task.previous')}
              </Link>
            )}
            {after && (
              // Skipping doesn't count as solving: the task stays next up on the level page.
              <StepAfterLink
                step={after}
                className={styles.moveLink}
                onClick={
                  solved
                    ? undefined
                    : () => track({ name: 'task_skip', task: task.id, ...taskInfo(task.id) })
                }
              >
                {solved ? nextLabel : t('task.skip')}
                <span aria-hidden="true">→</span>
              </StepAfterLink>
            )}
            {!after && level.final && (
              <Link to={levelPath(BONUS)} className={styles.moveLink}>
                {pick(BONUS.title, language)}
                <span aria-hidden="true">→</span>
              </Link>
            )}
          </span>
        </p>
        <h1 className={styles.title}>
          {kind !== 'write' && (
            <span className={styles.kindBadge} data-kind={kind}>
              {t(`kind.${kind}`)}
            </span>
          )}
          {title}
        </h1>
      </header>

      <StoryMessage from={task.from} message={task.message} tip={task.tip} />

      {note && (
        <p className={styles.kindNote} data-kind={kind}>
          {note}
        </p>
      )}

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

      {task.kind === 'predict' ? (
        <PredictTaskPanel location={location} task={task} run={run} />
      ) : (
        <EditorTaskPanel
          location={location}
          task={task}
          editor={editor}
          schema={schema}
          run={run}
          status={status}
          retry={retry}
        />
      )}

      {openTable && (
        <SchemaDialog
          table={TABLES[openTable]}
          onClose={() => setOpenTable(null)}
          onPickColumn={
            task.kind === 'predict'
              ? undefined
              : (name) => {
                  setOpenTable(null)
                  editor.current?.insert(name)
                }
          }
          runPreview={run}
        />
      )}
    </article>
  )
}
