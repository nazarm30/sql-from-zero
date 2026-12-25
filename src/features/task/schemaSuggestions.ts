/**
 * What the editor suggests while a student types: this level's tables and columns, nothing
 * else. Keyword suggestions would be noise for beginners.
 */

export type Schema = Record<string, readonly string[]>

export interface Suggestion {
  label: string
  type: 'table' | 'column'
  /** The tables a column belongs to, shown beside it when the level has several. */
  detail?: string
}

export interface Suggestions {
  /** Where the word being typed starts, counted from the start of the text. */
  from: number
  options: Suggestion[]
}

const NOT_ALIASES = new Set(
  'on where group order limit join left right inner full outer cross union intersect except having as using'.split(
    ' ',
  ),
)

/** The tables named after FROM and JOIN, under both their own names and their short ones. */
function tablesInQuery(sql: string, schema: Schema): Map<string, string> {
  const names = new Map<string, string>()
  for (const match of sql.matchAll(/\b(?:FROM|JOIN)\s+(\w+)(?:\s+(?:AS\s+)?(\w+))?/gi)) {
    const table = Object.keys(schema).find((name) => name === match[1]!.toLowerCase())
    if (!table) continue
    names.set(table, table)
    const alias = match[2]?.toLowerCase()
    if (alias && !NOT_ALIASES.has(alias)) names.set(alias, table)
  }
  return names
}

/** `id` finds customer_id and `cust` does too: a match at the start of any part of the name. */
const matches = (name: string, typed: string) =>
  name.startsWith(typed) || name.split('_').some((part) => part.startsWith(typed))

/**
 * Suggestions for the word that ends at `position`, best first, or null for none.
 * Right after FROM or JOIN they are tables. Elsewhere they are columns of every table the
 * level has, those of tables already in the query first, then tables.
 */
export function suggest(
  sql: string,
  position: number,
  schema: Schema,
  /** Asked for with Ctrl + Space, so an empty word is fine. */
  explicit = false,
): Suggestions | null {
  const before = sql.slice(0, position)
  // Inside quotes the student is writing a value, not a name.
  if ((before.match(/'/g)?.length ?? 0) % 2 === 1) return null

  const [, , prefix, word] = before.match(/((\w+)\.)?([A-Za-z_]\w*)?$/) as RegExpMatchArray
  const typed = (word ?? '').toLowerCase()
  const from = position - typed.length
  if (!typed && !prefix && !explicit) return null

  const tables = Object.keys(schema)
  const inQuery = tablesInQuery(sql, schema)
  const finish = (options: Suggestion[]): Suggestions | null => {
    const found = options.filter((option) => matches(option.label, typed))
    // A finished word needs no list: Enter should start a new line, not pick it again.
    const finished = found.length === 1 && found[0]!.label === typed
    return found.length > 0 && !finished ? { from, options: found } : null
  }
  const columnsOf = (table: string) =>
    (schema[table] ?? []).map((label): Suggestion => ({ label, type: 'column' }))

  if (prefix) {
    const owner = inQuery.get(prefix.toLowerCase()) ?? prefix.toLowerCase()
    return finish(columnsOf(owner))
  }

  const context = before.slice(0, from)
  // After AS the student is inventing a name.
  if (/\bAS\s+$/i.test(context)) return null
  const tableOptions = tables.map((label): Suggestion => ({ label, type: 'table' }))
  if (/\b(FROM|JOIN)\s+$/i.test(context)) return finish(tableOptions)
  // AS, OR, ON and the like are complete words, not the start of a name.
  if (/^(as|or|on|in|is|by|and|not|end|asc|desc)$/.test(typed)) return null

  const owners = new Map<string, string[]>()
  const used = new Set(inQuery.values())
  const ordered = [...tables.filter((t) => used.has(t)), ...tables.filter((t) => !used.has(t))]
  for (const table of ordered) {
    for (const column of schema[table] ?? []) {
      owners.set(column, [...(owners.get(column) ?? []), table])
    }
  }
  const columnOptions = [...owners].map(([label, from]): Suggestion => ({
    label,
    type: 'column',
    ...(tables.length > 1 ? { detail: from.join(', ') } : {}),
  }))
  return finish([...columnOptions, ...tableOptions])
}
