import styles from './SqlCode.module.css'
import { sqlTokens } from './sqlTokens'

/**
 * Read-only SQL with the same colours as the editor, without loading the editor. In a
 * `template`, small words are made-up names, such as `column` or `start`, so they stay plain
 * even when SQL has a keyword spelled the same.
 */
export function SqlCode({
  sql,
  className,
  template = false,
}: {
  sql: string
  className?: string
  template?: boolean
}) {
  const plain = (text: string) => template && text !== text.toUpperCase()
  return (
    <pre className={[styles.code, className].filter(Boolean).join(' ')}>
      <code>
        {sqlTokens(sql).map((token, i) =>
          token.kind && !(token.kind !== 'string' && plain(token.text)) ? (
            <span key={i} className={styles[token.kind]}>
              {token.text}
            </span>
          ) : (
            token.text
          ),
        )}
      </code>
    </pre>
  )
}
