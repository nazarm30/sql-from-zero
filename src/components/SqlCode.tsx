import { SQLite } from '@codemirror/lang-sql'
import { highlightCode, tagHighlighter, tags } from '@lezer/highlight'
import type { ReactNode } from 'react'
import styles from './SqlCode.module.css'

const highlighter = tagHighlighter([
  { tag: tags.keyword, class: styles.keyword ?? '' },
  { tag: tags.standard(tags.name), class: styles.builtin ?? '' },
  { tag: [tags.number, tags.bool, tags.null], class: styles.number ?? '' },
  { tag: tags.string, class: styles.string ?? '' },
  { tag: [tags.comment, tags.lineComment, tags.blockComment], class: styles.comment ?? '' },
])

/** Read-only SQL with the same colours as the editor. */
export function SqlCode({ sql, className }: { sql: string; className?: string }) {
  const parts: ReactNode[] = []
  highlightCode(
    sql,
    SQLite.language.parser.parse(sql),
    highlighter,
    (text, classes) =>
      parts.push(
        classes ? (
          <span key={parts.length} className={classes}>
            {text}
          </span>
        ) : (
          text
        ),
      ),
    () => parts.push('\n'),
  )
  return (
    <pre className={[styles.code, className].filter(Boolean).join(' ')}>
      <code>{parts}</code>
    </pre>
  )
}
