import type { Localized } from '../types'

/**
 * Shown in tasks that divide one total by another. Dividing whole numbers drops the decimals;
 * multiplying by 1.0 first is a habit that is always safe, also when one of the numbers
 * already has decimals.
 */
export const dividing: Localized = {
  en: 'When you divide, multiply by 1.0 first. If both numbers are whole, SQL gives a whole number and drops the decimals.',
  uk: 'Коли ділите, спершу помножте на 1.0. Якщо обидва числа цілі, SQL дасть ціле число й відкине дробову частину.',
}
