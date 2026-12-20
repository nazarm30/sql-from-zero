import { useEffect, useRef, useState } from 'react'
import { pick, type TableInfo } from '../../course/types'
import type { RunOutcome } from '../../engine/types'
import { useI18n } from '../../i18n/context'
import { ResultTable } from './ResultTable'
import styles from './SchemaDialog.module.css'

interface Props {
  table: TableInfo
  onClose(): void
  /** Puts a column name into the editor; absent when there is no editor. */
  onPickColumn?: (name: string) => void
  /** Runs a query on this level's tables, for the preview. */
  runPreview(sql: string): Promise<RunOutcome>
}

/** A table's columns, what they hold, and a peek at its first rows. */
export function SchemaDialog({ table, onClose, onPickColumn, runPreview }: Props) {
  const { language, t, tn } = useI18n()
  const dialog = useRef<HTMLDialogElement>(null)
  const [preview, setPreview] = useState<RunOutcome | null>(null)
  const [loading, setLoading] = useState(false)
  const titleId = `schema-${table.name}`

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (typeof element.showModal === 'function') element.showModal()
    else element.setAttribute('open', '')
    return () => {
      if (element.open && typeof element.close === 'function') element.close()
    }
  }, [])

  async function showPreview() {
    setLoading(true)
    setPreview(await runPreview(`SELECT * FROM ${table.name} LIMIT 5;`))
    setLoading(false)
  }

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <span className={styles.icon} aria-hidden="true">
            <TableIcon size={20} />
          </span>
          <div className={styles.heading}>
            <h2 id={titleId} className={styles.name}>
              <span className="visually-hidden">{t('schema.title', { name: '' })}</span>
              {table.name}
            </h2>
            <p className={styles.about}>
              {pick(table.about, language)} · {tn('count.rows', table.rows)}
            </p>
          </div>
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label={t('schema.close')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </header>

        <div className={styles.scroll}>
          <table className={styles.columns}>
            <thead>
              <tr>
                <th scope="col">{t('schema.column')}</th>
                <th scope="col">{t('schema.type')}</th>
                <th scope="col">{t('schema.about')}</th>
                <th scope="col">{t('schema.example')}</th>
              </tr>
            </thead>
            <tbody>
              {table.columns.map((column) => (
                <tr key={column.name}>
                  <th scope="row">
                    {onPickColumn ? (
                      <button
                        type="button"
                        className={styles.columnName}
                        onClick={() => onPickColumn(column.name)}
                      >
                        {column.name}
                      </button>
                    ) : (
                      <span className={styles.columnName}>{column.name}</span>
                    )}
                  </th>
                  <td className={styles.type}>{t(`schema.type.${column.kind}`)}</td>
                  <td>
                    {pick(column.about, language)}
                    {column.key && <span className={styles.badgeKey}>{t('schema.key')}</span>}
                    {column.nullable && (
                      <span className={styles.badgeNull}>{t('schema.nullable')}</span>
                    )}
                  </td>
                  <td className={styles.example}>{column.example}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {preview?.kind === 'result' && (
            <div className={styles.preview}>
              <ResultTable result={preview.result} title={table.name} compact />
            </div>
          )}
        </div>

        <footer className={styles.footer}>
          <span className={styles.tip}>{onPickColumn && t('schema.tip')}</span>
          {preview?.kind !== 'result' && (
            <button
              type="button"
              className={styles.previewButton}
              onClick={() => void showPreview()}
              disabled={loading}
            >
              {t('schema.preview')}
            </button>
          )}
        </footer>
      </div>
    </dialog>
  )
}

export function TableIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M9 10v10" />
    </svg>
  )
}
