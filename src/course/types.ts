import type { CheckOptions } from '../engine/checker'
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

/**
 * One task. Data values are English in both languages, so a task has a single reference
 * solution; only the words around it are translated. Text may use `backticks` for code.
 */
export interface Task {
  /** Stable id, used to save progress. Never change it once published. */
  id: string
  title: Localized
  /** Who asks, and what they ask, as a short chat message. */
  from: CharacterId
  message: Localized
  /** What they say when the answer is right. */
  reply: Localized
  solution: string
  hints: Localized[]
  /** SQL already in the editor when the task opens. */
  starter?: string
  check?: CheckOptions
}

/** One cell of a row-by-row illustration: text, or a coloured Yes / No. */
export type IllustrationCell = string | Localized | { mark: 'yes' | 'no' }

/** A small hand-made table that walks through an idea one row at a time. */
export interface Illustration {
  columns: Array<{ label: string | Localized; code?: boolean }>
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
