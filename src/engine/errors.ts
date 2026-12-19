/** SQLite's error messages, sorted into the mistakes beginners actually make. */
export type ErrorExplanation =
  | { kind: 'unknown-table'; name: string }
  | { kind: 'unknown-column'; name: string }
  | { kind: 'ambiguous-column'; name: string }
  | { kind: 'unknown-function'; name: string }
  | { kind: 'syntax'; near: string }
  | { kind: 'incomplete' }
  | { kind: 'aggregate-misuse' }
  | { kind: 'unrecognized-token'; token: string }
  | { kind: 'other' }

const RULES: Array<[RegExp, (match: RegExpMatchArray) => ErrorExplanation]> = [
  [/no such table: (\S+)/, (m) => ({ kind: 'unknown-table', name: m[1] ?? '' })],
  [/no such column: (\S+)/, (m) => ({ kind: 'unknown-column', name: m[1] ?? '' })],
  [/ambiguous column name: (\S+)/, (m) => ({ kind: 'ambiguous-column', name: m[1] ?? '' })],
  [/no such function: (\S+)/, (m) => ({ kind: 'unknown-function', name: m[1] ?? '' })],
  [/near "([^"]*)": syntax error/, (m) => ({ kind: 'syntax', near: m[1] ?? '' })],
  [/incomplete input/, () => ({ kind: 'incomplete' })],
  [/misuse of aggregate/, () => ({ kind: 'aggregate-misuse' })],
  [/unrecognized token: "?(.*?)"?$/, (m) => ({ kind: 'unrecognized-token', token: m[1] ?? '' })],
]

export function explainError(message: string): ErrorExplanation {
  for (const [pattern, explain] of RULES) {
    const match = message.match(pattern)
    if (match) return explain(match)
  }
  return { kind: 'other' }
}
