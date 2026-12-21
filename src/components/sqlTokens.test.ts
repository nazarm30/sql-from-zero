import { SQLite } from '@codemirror/lang-sql'
import { highlightCode, tagHighlighter, tags } from '@lezer/highlight'
import { describe, expect, it } from 'vitest'
import { LEVELS } from '../course/levels'
import {
  SQLITE_BUILTIN,
  SQLITE_KEYWORDS,
  SQLITE_TYPES,
  sqlTokens,
  type SqlToken,
} from './sqlTokens'

/** The editor's own highlighting (CodeMirror), as the same kind of pieces. */
const editorHighlighter = tagHighlighter([
  { tag: tags.keyword, class: 'keyword' },
  { tag: tags.standard(tags.name), class: 'builtin' },
  { tag: [tags.number, tags.bool, tags.null], class: 'number' },
  { tag: tags.string, class: 'string' },
  { tag: [tags.comment, tags.lineComment, tags.blockComment], class: 'comment' },
])

function editorTokens(sql: string): SqlToken[] {
  const out: SqlToken[] = []
  const push = (text: string, kind: string) => {
    const last = out.at(-1)
    if (last && (last.kind ?? '') === kind) last.text += text
    else out.push(kind ? { text, kind: kind as SqlToken['kind'] } : { text })
  }
  highlightCode(sql, SQLite.language.parser.parse(sql), editorHighlighter, push, () =>
    push('\n', ''),
  )
  return out
}

/** Every string in the course that is a query: solutions, broken queries, examples. */
function courseQueries(): string[] {
  const found = new Set<string>()
  const walk = (value: unknown) => {
    if (typeof value === 'string') {
      if (/^\s*(select|with)\b/i.test(value)) found.add(value)
    } else if (Array.isArray(value)) value.forEach(walk)
    else if (value && typeof value === 'object') Object.values(value).forEach(walk)
  }
  walk(LEVELS)
  return [...found]
}

describe('read-only SQL highlighting', () => {
  it('uses the same word lists as the editor', () => {
    const same = (a: string, b: string | undefined) =>
      expect(a.split(/\s+/).filter(Boolean)).toEqual((b ?? '').split(/\s+/).filter(Boolean))
    same(SQLITE_KEYWORDS, SQLite.spec.keywords)
    same(SQLITE_TYPES, SQLite.spec.types)
    same(SQLITE_BUILTIN, SQLite.spec.builtin)
  })

  it('colours every query in the course exactly as the editor does', () => {
    const queries = courseQueries()
    expect(queries.length).toBeGreaterThan(200)
    for (const sql of queries) expect([sql, sqlTokens(sql)]).toEqual([sql, editorTokens(sql)])
  })

  it('agrees with the editor on the less common cases too', () => {
    for (const sql of [
      `SELECT "first name", \`x\`, 1.5e3, .5, 0x1F, NULL, TRUE -- note\nFROM t /* block */`,
      "SELECT name FROM t WHERE note LIKE 'it''s %' AND price >= 10",
      'SELECT COUNT(*) AS n, ROUND(AVG(price), 2) FROM products GROUP BY 1 HAVING n > 2;',
      'SELECT o.order_id, c.first_name FROM orders AS o LEFT JOIN customers c USING (customer_id)',
      "SELECT CASE WHEN price < 10 THEN 'cheap' ELSE 'not' END, CAST(price AS INTEGER) FROM p",
      "SELECT 'unfinished",
    ]) {
      expect([sql, sqlTokens(sql)]).toEqual([sql, editorTokens(sql)])
    }
  })
})
