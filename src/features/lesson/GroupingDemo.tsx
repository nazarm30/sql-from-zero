import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { RichText } from '../../components/RichText'
import { pick, type GroupingDemo as Demo } from '../../course/types'
import { useI18n } from '../../i18n/context'
import styles from './GroupingDemo.module.css'

type Stage = 0 | 1 | 2

const ROW = 38 // px from one card to the next
const HEADER = 40 // px for the group labels above each pile
const RESULT = 64 // px for the result card of a group
const HOLD: Record<Stage, number> = { 0: 1300, 1: 2200, 2: 0 }

const reducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * GROUP BY, animated: rows slide into one pile per value, then each pile shrinks into a
 * single row holding its count. Plays once when it comes into view; the stage buttons and
 * Play again let students watch it at their own pace. Without motion, it simply steps.
 */
export function GroupingDemo({ demo }: { demo: Demo }) {
  const { language, t } = useI18n()
  const [stage, setStage] = useState<Stage>(0)
  const [playing, setPlaying] = useState(false)
  // While rows move, the frame keeps the taller of the two layouts, so nothing spills out.
  const [lingering, setLingering] = useState(0)
  const frame = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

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
  const heights = useMemo(
    () => [cards.length * ROW, HEADER + Math.max(...sizes) * ROW, HEADER + RESULT] as const,
    [cards.length, sizes],
  )

  function goTo(next: Stage) {
    setLingering(heights[stage])
    setStage(next)
  }

  useEffect(() => {
    if (!lingering) return
    const id = setTimeout(() => setLingering(0), 1300)
    return () => clearTimeout(id)
  }, [lingering, stage])

  // Play through the stages, one after another.
  useEffect(() => {
    if (!playing || stage === 2) return
    timer.current = setTimeout(() => {
      const next = (stage + 1) as Stage
      setLingering(heights[stage])
      setStage(next)
      if (next === 2) setPlaying(false)
    }, HOLD[stage])
    return () => clearTimeout(timer.current)
  }, [playing, stage, heights])

  // Start once, the first time most of it is on screen.
  useEffect(() => {
    const element = frame.current
    if (!element || typeof IntersectionObserver === 'undefined' || reducedMotion()) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPlaying(true)
          observer.disconnect()
        }
      },
      { threshold: 0.6 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  function show(next: Stage) {
    clearTimeout(timer.current)
    setPlaying(false)
    goTo(next)
  }

  function play() {
    clearTimeout(timer.current)
    goTo(0)
    // Let the rows settle back into a list before they start moving again.
    timer.current = setTimeout(() => setPlaying(true), 400)
  }

  const height = Math.max(heights[stage], lingering)
  const stageNames = [t('demo.rows'), t('demo.groups'), t('demo.result')]

  return (
    <div className={styles.demo} data-stage={stage}>
      <div className={styles.bar}>
        <span className={styles.title}>{t('demo.title', { column: demo.by })}</span>
        <fieldset className={styles.stages}>
          <legend className="visually-hidden">{t('demo.stages')}</legend>
          {stageNames.map((name, s) => (
            <button
              key={s}
              type="button"
              className={styles.stage}
              aria-pressed={stage === s}
              onClick={() => show(s as Stage)}
            >
              <span className={styles.stageNumber}>{s + 1}</span>
              {name}
            </button>
          ))}
        </fieldset>
        <button type="button" className={styles.play} onClick={play} disabled={playing}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M7 4l13 8-13 8z" />
          </svg>
          {t('demo.play')}
        </button>
      </div>

      <div
        ref={frame}
        className={styles.frame}
        style={{ height, '--groups': groups.length } as CSSProperties}
        aria-hidden="true"
      >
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
      </div>

      <p className={styles.caption} aria-live="polite">
        <span className={styles.captionStage}>
          {stage + 1}/3 · {stageNames[stage]}
        </span>{' '}
        <RichText text={pick(demo.captions[stage], language)} />
      </p>
    </div>
  )
}
