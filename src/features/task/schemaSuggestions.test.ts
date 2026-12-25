import { describe, expect, it } from 'vitest'
import { suggest, type Schema } from './schemaSuggestions'

const one: Schema = { products: ['product_id', 'name', 'price', 'pet_safe'] }
const many: Schema = {
  ...one,
  customers: ['customer_id', 'first_name', 'city', 'country'],
  orders: ['order_id', 'customer_id', 'order_date', 'status'],
}
/** The labels offered at the end of the text, or at the | mark. */
const labels = (text: string, schema: Schema = many) => {
  const at = text.includes('|') ? text.indexOf('|') : text.length
  return suggest(text.replace('|', ''), at, schema)?.options.map((o) => o.label) ?? null
}

describe('editor suggestions', () => {
  it('offer columns before FROM is written, with one table and with several', () => {
    expect(labels('SELECT pr', one)).toEqual(['product_id', 'price', 'products'])
    expect(labels('SELECT ci')).toEqual(['city'])
    expect(labels('SELECT na')).toEqual(['name', 'first_name'])
  })

  it('put the columns of tables already in the query first', () => {
    expect(labels('SELECT c| FROM orders')).toEqual(['customer_id', 'city', 'country', 'customers'])
    expect(labels('SELECT na| FROM customers')).toEqual(['first_name', 'name'])
  })

  it('say which tables a column belongs to, once there are several', () => {
    const found = suggest('SELECT customer', 15, many)
    expect(found?.options[0]).toEqual({
      label: 'customer_id',
      type: 'column',
      detail: 'customers, orders',
    })
    expect(suggest('SELECT pric', 11, one)?.options[0]).not.toHaveProperty('detail')
  })

  it('offer only tables after FROM and JOIN', () => {
    expect(labels('SELECT name FROM c')).toEqual(['customers'])
    expect(labels('SELECT 1 FROM orders o JOIN cu')).toEqual(['customers'])
  })

  it('follow short table names', () => {
    const query = 'SELECT c.| FROM orders o JOIN customers c ON c.customer_id = o.customer_id'
    expect(labels(query)).toEqual(many.customers)
    expect(labels('SELECT o.st| FROM orders AS o')).toEqual(['status'])
    expect(labels('SELECT customers.co|')).toEqual(['country'])
    expect(labels('SELECT x.| FROM orders o')).toBeNull()
  })

  it('stay out of the way in values, new names and finished words', () => {
    expect(labels("SELECT * FROM customers WHERE city = 'co")).toBeNull()
    expect(labels('SELECT price AS pr')).toBeNull()
    expect(labels('SELECT city FROM customers')).toBeNull()
    expect(labels('SELECT city FROM customers WHERE city = 1 OR')).toBeNull()
    expect(labels('SELECT ')).toBeNull()
    expect(labels('SELECT')).toBeNull()
    expect(labels('LIMIT 5')).toBeNull()
  })

  it('open on request with nothing typed yet', () => {
    expect(suggest('SELECT ', 7, one, true)?.options.map((o) => o.label)).toEqual([
      ...one.products!,
      'products',
    ])
  })
})
