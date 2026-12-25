import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { BONUS_PLACE, type Summary } from '../../analytics/schema'
import { setOwnerKey, useAnalyticsSettings } from '../../analytics/settings'
import { useDocumentTitle } from '../../app/useDocumentTitle'
import { ScrollBox } from '../../components/ScrollBox'
import { BarList } from './BarList'
import { DailyChart } from './DailyChart'
import {
  countryName,
  DAILY_METRICS,
  downloadCsv,
  fetchSummary,
  bonusNumbers,
  failureRows,
  fillDays,
  formatNumber,
  funnelRows,
  lessonRows,
  percent,
  sortTasks,
  taskPlace,
  taskRows,
  toCsv,
  type DailyMetric,
  type TaskOrder,
} from './statsData'
import styles from './StatsPage.module.css'

type Load =
  { state: 'loading' } | { state: 'ready'; summary: Summary } | { state: 'error'; message: string }

/** /stats: the owner's private dashboard. English only; unlocked with the STATS_KEY secret. */
export function StatsPage() {
  useDocumentTitle('Course statistics · SQL from Zero')
  useNoIndex()
  const { ownerKey } = useAnalyticsSettings()
  const [load, setLoad] = useState<Load>({ state: 'loading' })
  const [keyError, setKeyError] = useState(false)
  // Refresh bumps the version; the numbers on screen stay until the new ones arrive.
  const [version, setVersion] = useState(0)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    if (!ownerKey) return
    let cancelled = false
    fetchSummary(ownerKey).then(
      (summary) => {
        if (cancelled) return
        setLoad({ state: 'ready', summary })
        setRefreshing(false)
      },
      (error: unknown) => {
        if (cancelled) return
        setRefreshing(false)
        if (error instanceof Error && error.message === 'wrong-key') {
          setKeyError(true)
          setLoad({ state: 'loading' })
          setOwnerKey(null)
        } else {
          setLoad({
            state: 'error',
            message: error instanceof Error ? error.message : String(error),
          })
        }
      },
    )
    return () => {
      cancelled = true
    }
  }, [ownerKey, version])

  if (!ownerKey) {
    return (
      <KeyForm
        wrongKey={keyError}
        onKey={(key) => {
          setKeyError(false)
          setOwnerKey(key)
        }}
      />
    )
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Course statistics</h1>
          {load.state === 'ready' && (
            <p className={styles.meta}>
              {load.summary.firstDay ? `Since ${load.summary.firstDay}` : 'No visits yet'} · updated{' '}
              {new Date(load.summary.generatedAt).toLocaleString('en-GB', {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            </p>
          )}
        </div>
        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.button}
            disabled={refreshing}
            onClick={() => {
              setRefreshing(true)
              setVersion((v) => v + 1)
            }}
          >
            {refreshing ? 'Refreshing…' : 'Refresh'}
          </button>
          <button
            type="button"
            className={styles.quiet}
            onClick={() => {
              setLoad({ state: 'loading' })
              setOwnerKey(null)
            }}
          >
            Lock
          </button>
        </div>
      </header>

      {load.state === 'loading' && <p className={styles.empty}>Loading…</p>}
      {load.state === 'error' && (
        <p className={styles.error} role="alert">
          Couldn't load the statistics. {load.message}
        </p>
      )}
      {load.state === 'ready' && (
        <div className={refreshing ? `${styles.dashboard} ${styles.stale}` : styles.dashboard}>
          <Dashboard summary={load.summary} />
        </div>
      )}
    </div>
  )
}

function KeyForm({ wrongKey, onKey }: { wrongKey: boolean; onKey(key: string): void }) {
  const [value, setValue] = useState('')
  function submit(event: FormEvent) {
    event.preventDefault()
    if (value.trim()) onKey(value.trim())
  }
  return (
    <form className={styles.gate} onSubmit={submit}>
      <h1 className={styles.title}>Course statistics</h1>
      <p>Enter the dashboard key (the STATS_KEY secret) to see the numbers.</p>
      <label className={styles.field}>
        <span>Dashboard key</span>
        <input
          type="password"
          autoComplete="current-password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-invalid={wrongKey || undefined}
          aria-describedby={wrongKey ? 'key-error' : undefined}
        />
      </label>
      {wrongKey && (
        <p id="key-error" className={styles.error} role="alert">
          That key didn't work. Check it and try again.
        </p>
      )}
      <button type="submit" className={styles.button}>
        Unlock
      </button>
      <p className={styles.note}>
        The key is kept in this browser, and visits from this browser stop being counted.
      </p>
    </form>
  )
}

function Tile({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className={styles.tile}>
      <span className={styles.tileLabel}>{label}</span>
      <span className={styles.tileValue}>{value}</span>
      {note && <span className={styles.tileNote}>{note}</span>}
    </div>
  )
}

function Dashboard({ summary }: { summary: Summary }) {
  const { totals } = summary
  const [metric, setMetric] = useState<DailyMetric>('sessions')
  const [order, setOrder] = useState<TaskOrder>('course')
  const days = useMemo(() => fillDays(summary.daily, new Date(summary.generatedAt)), [summary])
  const tasks = useMemo(() => taskRows(summary), [summary])
  const sortedTasks = useMemo(() => sortTasks(tasks, order), [tasks, order])
  const lessons = useMemo(() => lessonRows(summary), [summary])
  const bonus = useMemo(() => bonusNumbers(summary), [summary])
  const metricLabel = DAILY_METRICS.find((m) => m.key === metric)!.label

  return (
    <>
      <section className={styles.heroRow} aria-label="Totals">
        <div className={styles.hero}>
          <span className={styles.tileLabel}>Learners</span>
          <span className={styles.heroValue}>{formatNumber(totals.learners)}</span>
          <span className={styles.tileNote}>read a first lesson or solved a first task</span>
        </div>
        <div className={styles.tiles}>
          <Tile
            label="Finished the course"
            value={formatNumber(totals.courseCompletions)}
            note="solved all of Level 8"
          />
          <Tile
            label="Tasks solved"
            value={formatNumber(totals.tasksSolved)}
            note={`${formatNumber(bonus.solves)} in the bonus, finished by ${formatNumber(bonus.finished)}`}
          />
          <Tile label="Lessons finished" value={formatNumber(totals.lessonsCompleted)} />
          <Tile label="Countries" value={formatNumber(totals.countries)} />
          <Tile label="Visits" value={formatNumber(totals.sessions)} />
          <Tile
            label="Visits with learning"
            value={formatNumber(totals.learningSessions)}
            note={`${percent(totals.learningSessions, totals.sessions)} of visits`}
          />
          <Tile
            label="Answers checked"
            value={formatNumber(totals.checks)}
            note={`${percent(totals.passes, totals.checks)} correct`}
          />
          <Tile
            label="Hints · solutions opened"
            value={`${formatNumber(totals.hints)} · ${formatNumber(totals.solutions)}`}
          />
        </div>
      </section>

      <section className={styles.card} aria-labelledby="daily-title">
        <div className={styles.cardHeader}>
          <h2 id="daily-title" className={styles.cardTitle}>
            {metricLabel} per day
          </h2>
          <fieldset className={styles.segments}>
            <legend className="visually-hidden">Measure</legend>
            {DAILY_METRICS.map((m) => (
              <button
                key={m.key}
                type="button"
                aria-pressed={m.key === metric}
                className={styles.segment}
                onClick={() => setMetric(m.key)}
              >
                {m.label}
              </button>
            ))}
          </fieldset>
        </div>
        <DailyChart rows={days} metric={metric} label={metricLabel} />
        <div className={styles.cardFooter}>
          <details>
            <summary>Show as table</summary>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Day (UTC)</th>
                  {DAILY_METRICS.map((m) => (
                    <th key={m.key} scope="col" className={styles.num}>
                      {m.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...days].reverse().map((row) => (
                  <tr key={row.day}>
                    <td>{row.day}</td>
                    {DAILY_METRICS.map((m) => (
                      <td key={m.key} className={styles.num}>
                        {formatNumber(row[m.key])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
          <button
            type="button"
            className={styles.quiet}
            onClick={() =>
              downloadCsv(
                'sfz-daily.csv',
                toCsv(
                  ['day', ...DAILY_METRICS.map((m) => m.key)],
                  days.map((row) => [row.day, ...DAILY_METRICS.map((m) => row[m.key])]),
                ),
              )
            }
          >
            Download CSV
          </button>
        </div>
      </section>

      <section className={styles.card} aria-labelledby="funnel-title">
        <h2 id="funnel-title" className={styles.cardTitle}>
          How far learners get
        </h2>
        <p className={styles.cardNote}>
          Hover a row for its share of learners who started. Finishing Level 8 counts as finishing
          the course, because earlier levels may have been done on another device.
        </p>
        <BarList rows={funnelRows(summary)} of={totals.learners} empty="No learners yet." />
      </section>

      <div className={styles.grid}>
        <section className={styles.card} aria-labelledby="countries-title">
          <h2 id="countries-title" className={styles.cardTitle}>
            Countries
          </h2>
          <p className={styles.cardNote}>Visits by country, top 12.</p>
          <BarList
            rows={summary.countries.map((c) => ({
              label: countryName(c.country),
              value: c.sessions,
            }))}
            of={totals.sessions}
            limit={12}
          />
        </section>
        <section className={styles.card} aria-labelledby="sources-title">
          <h2 id="sources-title" className={styles.cardTitle}>
            Where visits come from
          </h2>
          <p className={styles.cardNote}>The linking site, or utm_source from a tagged link.</p>
          <BarList
            rows={summary.referrers.map((r) => ({ label: r.source, value: r.sessions }))}
            of={totals.sessions}
            limit={12}
          />
        </section>
        <section className={styles.card} aria-labelledby="languages-title">
          <h2 id="languages-title" className={styles.cardTitle}>
            Language at the start of a visit
          </h2>
          <BarList
            rows={summary.languages.map((l) => ({
              label: l.lang === 'uk' ? 'Ukrainian' : 'English',
              value: l.sessions,
            }))}
            of={totals.sessions}
          />
        </section>
        <section className={styles.card} aria-labelledby="devices-title">
          <h2 id="devices-title" className={styles.cardTitle}>
            Devices
          </h2>
          <BarList
            rows={summary.devices.map((d) => ({
              label: d.device === 'mobile' ? 'Phone' : 'Computer or tablet',
              value: d.sessions,
            }))}
            of={totals.sessions}
          />
        </section>
      </div>

      <section className={styles.card} aria-labelledby="tasks-title">
        <div className={styles.cardHeader}>
          <h2 id="tasks-title" className={styles.cardTitle}>
            Tasks
          </h2>
          <label className={styles.inlineField}>
            <span>Order</span>
            <select value={order} onChange={(e) => setOrder(e.target.value as TaskOrder)}>
              <option value="course">Course order</option>
              <option value="hardest">Hardest first</option>
              <option value="skipped">Most skipped</option>
            </select>
          </label>
        </div>
        <ScrollBox className={styles.tableWrap} label="Tasks table">
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Task</th>
                <th scope="col" className={styles.num}>
                  Opened
                </th>
                <th scope="col" className={styles.num}>
                  Checks
                </th>
                <th scope="col" className={styles.num}>
                  Correct
                </th>
                <th scope="col" className={styles.num}>
                  Solved
                </th>
                <th scope="col" className={styles.num}>
                  First try
                </th>
                <th scope="col" className={styles.num}>
                  Skipped
                </th>
                <th scope="col" className={styles.num}>
                  Hints
                </th>
                <th scope="col" className={styles.num}>
                  Solutions
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedTasks.map((row) => (
                <tr key={row.id}>
                  <th scope="row">
                    <span className={styles.taskPlace}>{taskPlace(row)}</span> {row.title}
                    {row.kind !== 'write' && <span className={styles.kind}>{row.kind}</span>}
                  </th>
                  <td className={styles.num}>{formatNumber(row.opens)}</td>
                  <td className={styles.num}>{formatNumber(row.checks)}</td>
                  <td className={styles.num}>
                    {row.passRate === null ? '–' : percent(row.passes, row.checks)}
                  </td>
                  <td className={styles.num}>{formatNumber(row.solves)}</td>
                  <td className={styles.num}>{percent(row.firstTry, row.solves)}</td>
                  <td className={styles.num}>{formatNumber(row.skips)}</td>
                  <td className={styles.num}>{formatNumber(row.hints)}</td>
                  <td className={styles.num}>{formatNumber(row.solutions)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollBox>
        <div className={styles.cardFooter}>
          <span className={styles.cardNote}>
            Hardest first ranks tasks with at least 5 checks by their share of correct answers.
          </span>
          <button
            type="button"
            className={styles.quiet}
            onClick={() =>
              downloadCsv(
                'sfz-tasks.csv',
                toCsv(
                  [
                    'level',
                    'number',
                    'id',
                    'title',
                    'kind',
                    'opens',
                    'checks',
                    'passes',
                    'solves',
                    'first_try',
                    'skips',
                    'hints',
                    'solutions',
                  ],
                  tasks.map((r) => [
                    r.level === BONUS_PLACE ? 'bonus' : r.level,
                    r.number,
                    r.id,
                    r.title,
                    r.kind,
                    r.opens,
                    r.checks,
                    r.passes,
                    r.solves,
                    r.firstTry,
                    r.skips,
                    r.hints,
                    r.solutions,
                  ]),
                ),
              )
            }
          >
            Download CSV
          </button>
        </div>
      </section>

      <div className={styles.grid}>
        <section className={styles.card} aria-labelledby="lessons-title">
          <h2 id="lessons-title" className={styles.cardTitle}>
            Lessons
          </h2>
          <ScrollBox className={styles.tableWrap} label="Lessons table">
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Lesson</th>
                  <th scope="col" className={styles.num}>
                    Opened
                  </th>
                  <th scope="col" className={styles.num}>
                    Finished
                  </th>
                </tr>
              </thead>
              <tbody>
                {lessons.map((row) => (
                  <tr key={row.id}>
                    <th scope="row">
                      <span className={styles.taskPlace}>
                        L{row.level} · {row.number}
                      </span>{' '}
                      {row.title}
                    </th>
                    <td className={styles.num}>{formatNumber(row.opens)}</td>
                    <td className={styles.num}>{formatNumber(row.completions)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollBox>
        </section>
        <section className={styles.card} aria-labelledby="failures-title">
          <h2 id="failures-title" className={styles.cardTitle}>
            Why answers fail
          </h2>
          <p className={styles.cardNote}>Across all tasks; hover for the share of failed checks.</p>
          <BarList
            rows={failureRows(summary)}
            of={totals.checks - totals.passes}
            empty="No failed checks yet."
          />
        </section>
      </div>

      <p className={styles.footnote}>
        Learners, first solves and finished levels are counted once per browser, from the progress
        the site keeps for each student. Someone using two devices counts twice; people who started
        before {summary.firstDay ?? 'tracking began'} aren't counted as learners. Countries come
        from Cloudflare; no IP addresses are stored. Raw events are in the Cloudflare D1 database
        sfz-events.
      </p>
    </>
  )
}

/** Asks search engines not to list this page, for as long as it's open. */
function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])
}
