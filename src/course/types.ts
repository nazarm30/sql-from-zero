import type { CheckOptions } from '../engine/checker'
import type { ResultSet } from '../engine/types'
import type { Language } from '../i18n/languages'

/** Course text in every language. TypeScript makes sure no translation is forgotten. */
export type Localized = Record<Language, string>

export const pick = (text: Localized, language: Language): string => text[language]

export type CharacterId = 'maya' | 'olena' | 'leo' | 'priya'

export interface Character {
  id: CharacterId
  name: Localized
  role: Localized
  initials: string
}

export type TableName =
  | 'products'
  | 'customers'
  | 'orders'
  | 'order_items'
  | 'gift_wraps'
  | 'market_sales'
  | 'newsletter_subscribers'

export type ColumnKind = 'integer' | 'decimal' | 'text' | 'date'

export interface ColumnInfo {
  name: string
  kind: ColumnKind
  about: Localized
  example: string
  key?: boolean
  nullable?: boolean
}

export interface TableInfo {
  name: TableName
  about: Localized
  rows: number
  columns: ColumnInfo[]
}

interface TaskBase {
  /** Stable id, used to save progress. Never change it once published. */
  id: string
  title: Localized
  /** Who asks, and what they ask, as a short chat message. */
  from: CharacterId
  message: Localized
  /** What they say when the answer is right. */
  reply: Localized
}

/**
 * The usual task: write a query that answers the message. Data values are English in both
 * languages, so a task has a single reference solution; only the words around it are
 * translated. Text may use `backticks` for code.
 */
export interface WriteTask extends TaskBase {
  kind?: 'write'
  solution: string
  hints: Localized[]
  /** SQL already in the editor when the task opens. */
  starter?: string
  check?: CheckOptions
}

/** A broken query is already in the editor; the student makes it do what the message asks. */
export interface FixTask extends TaskBase {
  kind: 'fix'
  /** The query the student starts from. The tests make sure it never passes the check. */
  broken: string
  solution: string
  hints: Localized[]
  check?: CheckOptions
}

/** A Write task with no hints; the solution opens after three failed checks. */
export interface ChallengeTask extends TaskBase {
  kind: 'challenge'
  solution: string
  check?: CheckOptions
}

/** No editor: the student reads a query and predicts something about its result. */
export interface PredictTask extends TaskBase {
  kind: 'predict'
  /** The query to read. Its real result is shown once the student answers correctly. */
  query: string
  question: Localized
  /**
   * Every option explains itself, the right one included. `detail` is shown beside the
   * label, for facts the student needs to reason with, like a product's price.
   */
  options: Array<{ label: string | Localized; detail?: string; why: Localized }>
  /** Index of the right option. */
  answer: number
  /**
   * Works out the right option's label (its English text) from the query's real result,
   * e.g. the row count. The tests compare it with `answer`, so the data and the question
   * can't drift apart.
   */
  verify?: (result: ResultSet) => string
}

export type Task = WriteTask | FixTask | ChallengeTask | PredictTask
/** Tasks answered by writing SQL in the editor. */
export type EditorTask = WriteTask | FixTask | ChallengeTask
export type TaskKind = NonNullable<Task['kind']>

export const kindOf = (task: Task): TaskKind => task.kind ?? 'write'

/** What the editor holds when a task opens, and after Start over. */
export const starterOf = (task: EditorTask): string =>
  task.kind === 'fix' ? task.broken : task.kind === 'challenge' ? '' : (task.starter ?? '')

export const hintsOf = (task: Task): Localized[] =>
  task.kind === undefined || task.kind === 'write' || task.kind === 'fix' ? task.hints : []

/** One cell of a row-by-row illustration: text, or a coloured Yes / No. */
export type IllustrationCell = string | Localized | { mark: 'yes' | 'no' }

/** A small hand-made table that walks through an idea one row at a time. */
export interface Illustration {
  /** `code`: the header is a column name. `codeCells`: the cells are SQL, like `<>`. */
  columns: Array<{ label: string | Localized; code?: boolean; codeCells?: boolean }>
  rows: Array<{ cells: IllustrationCell[]; highlight?: boolean }>
}

export interface QuickCheck {
  question: Localized
  options: Array<{
    label: string | Localized
    /** Why this option is wrong, shown when it is picked. */
    why?: Localized
  }>
  /** Index of the right option. */
  answer: number
  right: Localized
  /** Shown for a wrong option that has no `why` of its own. */
  wrong: Localized
}

/**
 * An animation of GROUP BY on a few real rows: they slide into groups, then each group
 * shrinks into one row with its count. The tests check the rows against the data.
 */
export interface GroupingDemo {
  table: TableName
  /** The column that names each row, like `order_id`. */
  key: string
  /** The column the rows are grouped by, like `status`. */
  by: string
  rows: ReadonlyArray<readonly [key: number | string, value: string]>
  /** What the student sees at each stage: the rows, the groups, one row per group. */
  captions: readonly [Localized, Localized, Localized]
}

/**
 * A Venn-style picture of which rows a join or a set operation keeps; CROSS shows every
 * pairing. For set operations the circles stand for the two queries' results.
 */
export interface JoinDiagram {
  join: 'inner' | 'left' | 'right' | 'full' | 'cross' | 'union' | 'intersect' | 'except'
  left: TableName
  right: TableName
}

export interface LessonStep {
  title: Localized
  /** Olena's explanation. `code` and **bold** are supported. */
  text: Localized
  example?: {
    sql: string
    /** 'live' runs the SQL on the real data; an illustration explains it row by row. */
    show: 'live' | Illustration
    /** Rows shown from a live result. Default 6. */
    rows?: number
    /** Plays before the result, for ideas that are easier to see than to read. */
    demo?: GroupingDemo
    /** Drawn before the result: which rows of the two tables the join keeps. */
    diagram?: JoinDiagram
  }
  check?: QuickCheck
}

/** Olena's step-by-step lesson, placed just before the tasks that practise it. */
export interface Lesson {
  /** Stable id, used to save progress. Never change it once published. */
  id: string
  title: Localized
  /** The lesson comes right before this task (1-based) in the level. */
  beforeTask: number
  steps: LessonStep[]
}

export interface Level {
  id: number
  title: Localized
  /** One line of story, shown on the level map. */
  summary: Localized
  /** The SQL the level teaches, shown as chips. */
  concepts: string[]
  /** Tables that arrive in this level; earlier levels' tables stay available. */
  newTables: TableName[]
  /** The final project: no hints, shown in its own style on the map. */
  final?: boolean
  lessons: Lesson[]
  tasks: Task[]
}
