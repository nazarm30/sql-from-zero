import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { RichText } from '../../components/RichText'
import { pick, type Localized } from '../../course/types'
import { useI18n } from '../../i18n/context'
import styles from './StagedDemo.module.css'

export interface Stage {
  /** The button's text. */
  name: string
  /** What the student sees at this stage, in words: the picture itself is hidden from screen readers. */
  caption: Localized
  /** The picture's height at this stage, in px. */
  height: number
}

/** How long Play stays on the first stage, and on each one after it: long enough to read. */
const FIRST_HOLD = 900
const HOLD = 3600
/** Rows are still on their way this long after a stage changes. */
const MOVING = 1500

/**
 * The frame every lesson animation shares: a title, a button per stage, Play, the moving
 * picture and a caption. It never starts on its own, so a student who has just opened the
 * page can read it first; the stage buttons let them step through at their own pace.
 */
export function StagedDemo({
  title,
  stages,
  style,
  children,
}: {
  title: string
  stages: readonly Stage[]
  /** CSS variables for the picture. */
  style?: CSSProperties
  children: (stage: number) => ReactNode
}) {
  const { language, t } = useI18n()
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(false)
  // While rows move, the frame keeps the taller of the two layouts, so nothing spills out.
  const [lingering, setLingering] = useState(0)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const last = stages.length - 1
  const heightNow = stages[stage]!.height

  function goTo(next: number) {
    setLingering(heightNow)
    setStage(next)
  }

  useEffect(() => {
    if (!lingering) return
    const id = setTimeout(() => setLingering(0), MOVING)
    return () => clearTimeout(id)
  }, [lingering, stage])

  // Play through the stages, one after another.
  useEffect(() => {
    if (!playing || stage === last) return
    timer.current = setTimeout(
      () => {
        setLingering(heightNow)
        setStage(stage + 1)
        if (stage + 1 === last) setPlaying(false)
      },
      stage === 0 ? FIRST_HOLD : HOLD,
    )
    return () => clearTimeout(timer.current)
  }, [playing, stage, last, heightNow])

  useEffect(() => () => clearTimeout(timer.current), [])

  function show(next: number) {
    clearTimeout(timer.current)
    setPlaying(false)
    goTo(next)
  }

  function play() {
    clearTimeout(timer.current)
    if (stage === 0) return setPlaying(true)
    goTo(0)
    // Let the rows settle back before they start moving again.
    timer.current = setTimeout(() => setPlaying(true), 700)
  }

  return (
    <div className={styles.demo} data-stage={stage}>
      <div className={styles.bar}>
        <span className={styles.title}>{title}</span>
        <div className={styles.controls}>
          <fieldset className={styles.stages}>
            <legend className="visually-hidden">{t('demo.stages')}</legend>
            {stages.map(({ name }, s) => (
              <button
                key={s}
                type="button"
                className={styles.stage}
                aria-pressed={stage === s}
                onClick={() => show(s)}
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
      </div>

      <div
        className={styles.frame}
        style={{ ...style, height: Math.max(heightNow, lingering) }}
        aria-hidden="true"
      >
        {children(stage)}
      </div>

      <p className={styles.caption} aria-live="polite">
        <span className={styles.captionStage}>
          {stage + 1}/{stages.length} · {stages[stage]!.name}
        </span>{' '}
        <RichText text={pick(stages[stage]!.caption, language)} />
      </p>
    </div>
  )
}
