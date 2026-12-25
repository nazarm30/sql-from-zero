/** SQLite's error messages, sorted into the mistakes beginners actually make. */
export type ErrorExplanation =
  | { kind: 'unknown-table'; name: string }
  | { kind: 'unknown-column'; name: string }
  | { kind: 'ambiguous-column'; name: string }
  | { kind: 'unknown-function'; name: string }
  | { kind: 'syntax'; near: string }
  | { kind: 'incomplete' }
  | { kind: 'aggregate-misuse' }
  | { kind: 'arguments'; name: string }
  | { kind: 'unrecognized-token'; token: string }
  | { kind: 'set-columns' }
  | { kind: 'set-order-by' }
  | { kind: 'other' }

const RULES: Array<[RegExp, (match: RegExpMatchArray) => ErrorExplanation]> = [
  [/no such table: (\S+)/, (m) => ({ kind: 'unknown-table', name: m[1] ?? '' })],
  [/no such column: (\S+)/, (m) => ({ kind: 'unknown-column', name: m[1] ?? '' })],
  [/ambiguous column name: (\S+)/, (m) => ({ kind: 'ambiguous-column', name: m[1] ?? '' })],
  [/no such function: (\S+)/, (m) => ({ kind: 'unknown-function', name: m[1] ?? '' })],
  [/near "([^"]*)": syntax error/, (m) => ({ kind: 'syntax', near: m[1] ?? '' })],
  [/incomplete input/, () => ({ kind: 'incomplete' })],
  [/misuse of aggregate/, () => ({ kind: 'aggregate-misuse' })],
  [/wrong number of arguments to function (\w+)/, (m) => ({ kind: 'arguments', name: m[1] ?? '' })],
  [/do not have the same number of result columns/, () => ({ kind: 'set-columns' })],
  [/ORDER BY clause should come after/, () => ({ kind: 'set-order-by' })],
  [/unrecognized token: "?(.*?)"?$/, (m) => ({ kind: 'unrecognized-token', token: m[1] ?? '' })],
]

export function explainError(message: string): ErrorExplanation {
  for (const [pattern, explain] of RULES) {
    const match = message.match(pattern)
    if (match) return explain(match)
  }
  return { kind: 'other' }
}
