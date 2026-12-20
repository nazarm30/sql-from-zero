import { useId } from 'react'
import type { JoinDiagram as Diagram } from '../../course/types'
import { useI18n } from '../../i18n/context'
import styles from './JoinDiagram.module.css'

const R = 62
const LEFT = { x: 142, y: 98 }
const RIGHT = { x: 218, y: 98 }

/**
 * Which rows a join keeps, as two overlapping circles: the shaded part is the result.
 * CROSS JOIN has no matching, so it is drawn as every row of one table linked to every
 * row of the other.
 */
export function JoinDiagram({ diagram }: { diagram: Diagram }) {
  const { t } = useI18n()
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const caption = t(`diagram.${diagram.join}`, { left: diagram.left, right: diagram.right })

  return (
    <figure className={styles.diagram}>
      <svg viewBox="0 0 360 176" className={styles.svg} role="img" aria-label={caption}>
        {diagram.join === 'cross' ? (
          <Cross left={diagram.left} right={diagram.right} />
        ) : (
          <Venn id={id} join={diagram.join} left={diagram.left} right={diagram.right} />
        )}
      </svg>
      <figcaption className={styles.caption}>
        {caption}
        {diagram.join !== 'cross' && <span className={styles.legend}>{t('diagram.legend')}</span>}
      </figcaption>
    </figure>
  )
}

function Venn({
  id,
  join,
  left,
  right,
}: {
  id: string
  join: Exclude<Diagram['join'], 'cross'>
  left: string
  right: string
}) {
  const keepLeft = join === 'left' || join === 'full'
  const keepRight = join === 'right' || join === 'full'
  return (
    <>
      <defs>
        <clipPath id={`${id}-left`}>
          <circle cx={LEFT.x} cy={LEFT.y} r={R} />
        </clipPath>
      </defs>
      {keepLeft && <circle className={styles.kept} cx={LEFT.x} cy={LEFT.y} r={R} />}
      {keepRight && <circle className={styles.kept} cx={RIGHT.x} cy={RIGHT.y} r={R} />}
      {/* The overlap, the rows that match, is always kept. */}
      <circle
        className={styles.kept}
        cx={RIGHT.x}
        cy={RIGHT.y}
        r={R}
        clipPath={`url(#${id}-left)`}
      />
      <circle className={styles.leftRing} cx={LEFT.x} cy={LEFT.y} r={R} />
      <circle className={styles.rightRing} cx={RIGHT.x} cy={RIGHT.y} r={R} />
      <text className={styles.leftLabel} x={LEFT.x - 34} y={20} textAnchor="middle">
        {left}
      </text>
      <text className={styles.rightLabel} x={RIGHT.x + 34} y={20} textAnchor="middle">
        {right}
      </text>
    </>
  )
}

function Cross({ left, right }: { left: string; right: string }) {
  const rows = [52, 98, 144]
  return (
    <>
      {rows.flatMap((ly) =>
        rows.map((ry) => (
          <line key={`${ly}-${ry}`} className={styles.link} x1={118} y1={ly} x2={242} y2={ry} />
        )),
      )}
      {rows.map((y) => (
        <rect
          key={`l${y}`}
          className={styles.leftRow}
          x={58}
          y={y - 13}
          width={60}
          height={26}
          rx={7}
        />
      ))}
      {rows.map((y) => (
        <rect
          key={`r${y}`}
          className={styles.rightRow}
          x={242}
          y={y - 13}
          width={60}
          height={26}
          rx={7}
        />
      ))}
      <text className={styles.leftLabel} x={88} y={20} textAnchor="middle">
        {left}
      </text>
      <text className={styles.rightLabel} x={272} y={20} textAnchor="middle">
        {right}
      </text>
    </>
  )
}
