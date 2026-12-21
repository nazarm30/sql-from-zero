/**
 * Read-only SQL highlighting without the editor: the lessons show highlighted SQL, and loading
 * CodeMirror just for colours would make them much slower to open. The words come from
 * CodeMirror's SQLite dialect (the editor's), and a test checks this tokenizer against
 * CodeMirror's own highlighting for every query in the course, so both always look the same.
 */

export type SqlTokenKind = 'keyword' | 'builtin' | 'number' | 'string' | 'comment'

export interface SqlToken {
  text: string
  /** Undefined for names, operators, punctuation and spaces: they stay plain. */
  kind?: SqlTokenKind
}

// From SQLite.spec in @codemirror/lang-sql; sqlTokens.test.ts makes sure they still match.
export const SQLITE_KEYWORDS =
  'absolute action add after all allocate alter and any are as asc assertion at authorization ' +
  'before begin between both breadth by call cascade cascaded case cast catalog check close ' +
  'collate collation column commit condition connect connection constraint constraints ' +
  'constructor continue corresponding count create cross cube current current_date ' +
  'current_default_transform_group current_transform_group_for_type current_path current_role ' +
  'current_time current_timestamp current_user cursor cycle data day deallocate declare default ' +
  'deferrable deferred delete depth deref desc describe descriptor deterministic diagnostics ' +
  'disconnect distinct do domain drop dynamic each else elseif end end-exec equals escape ' +
  'except exception exec execute exists exit external fetch first for foreign found from free ' +
  'full function general get global go goto grant group grouping handle having hold hour ' +
  'identity if immediate in indicator initially inner inout input insert intersect into is ' +
  'isolation join key language last lateral leading leave left level like limit local localtime ' +
  'localtimestamp locator loop map match method minute modifies module month names natural ' +
  'nesting new next no none not of old on only open option or order ordinality out outer output ' +
  'overlaps pad parameter partial path prepare preserve primary prior privileges procedure ' +
  'public read reads recursive redo ref references referencing relative release repeat resignal ' +
  'restrict result return returns revoke right role rollback rollup routine row rows savepoint ' +
  'schema scroll search second section select session session_user set sets signal similar size ' +
  'some space specific specifictype sql sqlexception sqlstate sqlwarning start state static ' +
  'system_user table temporary then timezone_hour timezone_minute to trailing transaction ' +
  'translation treat trigger under undo union unique unnest until update usage user using value ' +
  'values view when whenever where while with without work write year zone abort analyze attach ' +
  'autoincrement conflict database detach exclusive fail glob ignore index indexed instead ' +
  'isnull notnull offset plan pragma query raise regexp reindex rename replace temp vacuum ' +
  'virtual'
export const SQLITE_TYPES =
  'array binary bit boolean char character clob date decimal double float int integer interval ' +
  'large national nchar nclob numeric object precision real smallint time timestamp varchar ' +
  'varying bool blob long longblob longtext medium mediumblob mediumint mediumtext tinyblob ' +
  'tinyint tinytext text bigint int2 int8 unsigned signed real'
export const SQLITE_BUILTIN =
  'auth backup bail changes clone databases dbinfo dump echo eqp explain fullschema headers ' +
  'help import imposter indexes iotrace lint load log mode nullvalue once print prompt quit ' +
  'restore save scanstats separator shell show stats system tables testcase timeout timer trace ' +
  'vfsinfo vfslist vfsname width'

type WordKind = SqlTokenKind | 'type'
let words: Map<string, WordKind> | null = null
function wordKinds(): Map<string, WordKind> {
  if (words) return words
  words = new Map()
  for (const word of ['true', 'false', 'null', 'unknown']) words.set(word, 'number')
  for (const word of SQLITE_KEYWORDS.split(' ')) if (word) words.set(word, 'keyword')
  for (const word of SQLITE_TYPES.split(' ')) if (word) words.set(word, 'type')
  for (const word of SQLITE_BUILTIN.split(' ')) if (word) words.set(word, 'builtin')
  return words
}

const RULES: [RegExp, SqlTokenKind | 'word' | undefined][] = [
  [/^--[^\n]*/, 'comment'],
  [/^\/\*[\s\S]*?(\*\/|$)/, 'comment'],
  [/^'[^']*'?/, 'string'],
  // SQLite quotes names with " or `; the editor colours them like strings.
  [/^"[^"]*"?/, 'string'],
  [/^`[^`]*`?/, 'string'],
  [/^(?:0x[0-9a-f]*|(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)/i, 'number'],
  [/^[a-z][a-z0-9_]*/i, 'word'],
  [/^\s+/, undefined],
]

/** A word's colour. Next to a dot it's always a name, as in orders.status. */
function wordKind(word: string, before: string | undefined, after: string | undefined) {
  if (before === '.' || after === '.') return undefined
  const kind = wordKinds().get(word.toLowerCase())
  return kind === 'type' ? undefined : kind
}

/** Splits SQL into pieces, each with the colour it gets. */
export function sqlTokens(sql: string): SqlToken[] {
  const tokens: SqlToken[] = []
  let at = 0
  while (at < sql.length) {
    const rest = sql.slice(at)
    let length = 1
    let kind: SqlTokenKind | undefined
    for (const [pattern, rule] of RULES) {
      const found = pattern.exec(rest)
      if (!found || found[0].length === 0) continue
      length = found[0].length
      kind = rule === 'word' ? wordKind(found[0], sql[at - 1], sql[at + length]) : rule
      break
    }
    push(tokens, sql.slice(at, at + length), kind)
    at += length
  }
  return tokens
}

/** Joins neighbours of the same kind, so plain text isn't split into many pieces. */
function push(tokens: SqlToken[], text: string, kind: SqlTokenKind | undefined) {
  const last = tokens.at(-1)
  if (last && last.kind === kind) last.text += text
  else tokens.push(kind ? { text, kind } : { text })
}
