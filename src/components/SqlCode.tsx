import styles from './SqlCode.module.css'
import { sqlTokens } from './sqlTokens'

/** Read-only SQL with the same colours as the editor, without loading the editor. */
export function SqlCode({ sql, className }: { sql: string; className?: string }) {
  return (
    <pre className={[styles.code, className].filter(Boolean).join(' ')}>
      <code>
        {sqlTokens(sql).map((token, i) =>
          token.kind ? (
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
