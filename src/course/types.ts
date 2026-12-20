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
  tasks: Task[]
}
