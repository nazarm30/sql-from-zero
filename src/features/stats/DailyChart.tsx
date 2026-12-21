import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { formatNumber, niceScale, type DailyMetric, type DailyRow } from './statsData'
import styles from './StatsPage.module.css'

const HEIGHT = 220
const PAD = { top: 14, right: 14, bottom: 26, left: 44 }

const dayLabel = (day: string) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })

function useWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(720)
  useLayoutEffect(() => {
    const element = ref.current
    if (!element || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.max(280, Math.round(entry.contentRect.width)))
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return [ref, width] as const
}

/** One measure over time: a line with a light wash, a crosshair and a tooltip on hover or focus. */
export function DailyChart({
  rows,
  metric,
  label,
}: {
  rows: DailyRow[]
  metric: DailyMetric
  label: string
}) {
  const [ref, width] = useWidth()
  const [active, setActive] = useState<number | null>(null)
  const values = rows.map((row) => row[metric])
  const { top, step } = niceScale(Math.max(0, ...values))

  const plotW = width - PAD.left - PAD.right
  const plotH = HEIGHT - PAD.top - PAD.bottom
  const x = (i: number) =>
    PAD.left + (rows.length > 1 ? (i / (rows.length - 1)) * plotW : plotW / 2)
  const y = (v: number) => PAD.top + plotH - (v / top) * plotH

  const line = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(v)}`).join(' ')
  const area = `${line} L${x(values.length - 1)},${y(0)} L${x(0)},${y(0)} Z`
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step)
  const labelled = [...new Set([0, Math.floor((rows.length - 1) / 2), rows.length - 1])]

  function nearest(event: PointerEvent<SVGRectElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - box.left) / box.width
    setActive(Math.min(rows.length - 1, Math.max(0, Math.round(ratio * (rows.length - 1)))))
  }

  const focusIndex = active ?? Math.max(0, rows.length - 1)
  const current = active === null ? null : rows[active]
  const total = values.reduce((sum, v) => sum + v, 0)

  return (
    <div ref={ref} className={styles.chart}>
      <svg
        width={width}
        height={HEIGHT}
        role="img"
        aria-label={`${label} per day: ${formatNumber(total)} in total`}
      >
        {ticks.map((tick) => (
          <g key={tick}>
            <line
              className={styles.gridLine}
              x1={PAD.left}
              x2={width - PAD.right}
              y1={y(tick)}
              y2={y(tick)}
            />
            <text className={styles.tick} x={PAD.left - 8} y={y(tick)} dy="0.32em" textAnchor="end">
              {formatNumber(tick)}
            </text>
          </g>
        ))}
        {labelled.map((i) => (
          <text
            key={i}
            className={styles.tick}
            x={x(i)}
            y={HEIGHT - 6}
            textAnchor={i === 0 ? 'start' : i === rows.length - 1 ? 'end' : 'middle'}
          >
            {rows[i] && dayLabel(rows[i].day)}
          </text>
        ))}
        <path className={styles.area} d={area} />
        <path className={styles.line} d={line} />
        {/* The latest day is marked and labelled; the tooltip and table carry the rest. */}
        {rows.length > 0 && active !== rows.length - 1 && (
          <g>
            <circle
              className={styles.dot}
              cx={x(rows.length - 1)}
              cy={y(values.at(-1) ?? 0)}
              r={4}
            />
            <text
              className={styles.endLabel}
              x={x(rows.length - 1) - (rows.length > 1 ? 8 : -8)}
              y={y(values.at(-1) ?? 0) - 10}
              textAnchor={rows.length > 1 ? 'end' : 'start'}
            >
              {formatNumber(values.at(-1) ?? 0)}
            </text>
          </g>
        )}
        {current && active !== null && (
          <g>
            <line
              className={styles.crosshair}
              x1={x(active)}
              x2={x(active)}
              y1={PAD.top}
              y2={y(0)}
            />
            <circle className={styles.dot} cx={x(active)} cy={y(current[metric])} r={4} />
          </g>
        )}
        <rect
          className={styles.hit}
          x={PAD.left}
          y={PAD.top}
          width={plotW}
          height={plotH}
          aria-hidden="true"
          onPointerMove={nearest}
          onPointerLeave={() => setActive(null)}
        />
      </svg>
      {/* Keyboard and screen readers step through the days with a real range input. */}
      <input
        type="range"
        className="visually-hidden"
        min={0}
        max={Math.max(0, rows.length - 1)}
        value={focusIndex}
        aria-label={`${label} per day`}
        aria-valuetext={
          rows[focusIndex]
            ? `${dayLabel(rows[focusIndex].day)}: ${formatNumber(values[focusIndex] ?? 0)}`
            : ''
        }
        onChange={(event) => setActive(Number(event.target.value))}
        onFocus={() => setActive(focusIndex)}
        onBlur={() => setActive(null)}
      />
      {current && active !== null && (
        <output
          className={styles.tooltip}
          style={{
            left: Math.min(Math.max(x(active), 70), width - 70),
            top: Math.max(0, y(current[metric]) - 58),
          }}
        >
          <strong>{formatNumber(current[metric])}</strong>
          <span>{dayLabel(current.day)}</span>
        </output>
      )}
    </div>
  )
}
