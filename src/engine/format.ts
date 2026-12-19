import type { Cell, ColumnType } from './types'

/** SQLite prints REAL values with up to 15 significant digits and always with a decimal point. */
export function formatReal(value: number): string {
  if (Number.isInteger(value)) return value.toFixed(1)
  return String(Number(value.toPrecision(15)))
}

/** A cell as SQLite's own tools would show it. */
export function formatCell(value: Cell, type: ColumnType): string {
  if (value === null) return 'NULL'
  if (typeof value === 'number') return type === 'real' ? formatReal(value) : String(value)
  return value
}

export const isNumericColumn = (type: ColumnType) => type === 'integer' || type === 'real'
