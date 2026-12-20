import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useImperativeHandle, useState } from 'react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { routes } from '../../app/routes'
import { EngineProvider } from '../../engine/EngineProvider'
import { I18nProvider } from '../../i18n/I18nProvider'
import { getProgress } from '../../progress/progress'
import { createTestEngine } from '../../test/engine'
import type { SqlEditorProps } from './SqlEditor'

// CodeMirror needs a real browser layout; a plain textarea with the same props stands in.
vi.mock('./SqlEditor', () => ({
  SqlEditor: function FakeEditor({ initialValue, label, onChange, ref }: SqlEditorProps) {
    const [value, setValue] = useState(initialValue)
    const set = (next: string) => {
      setValue(next)
      onChange(next)
    }
    useImperativeHandle(ref, () => ({
      insert: (text: string) => set(`${value}${text}`),
      setValue: set,
      focus: () => {},
    }))
    return <textarea aria-label={label} value={value} onChange={(e) => set(e.target.value)} />
  },
}))

const engine = createTestEngine()

async function openTask(path = '/levels/1/tasks/1') {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <I18nProvider>
      <EngineProvider engine={engine}>
        <RouterProvider router={router} />
      </EngineProvider>
    </I18nProvider>,
  )
  const user = userEvent.setup()
  const editor = await screen.findByRole('textbox', { name: 'SQL editor' })
  await waitFor(() => expect(screen.getByRole('button', { name: 'Check answer' })).toBeEnabled())
  const write = async (sql: string) => {
    await user.clear(editor)
    await user.click(editor)
    await user.paste(sql)
  }
  return { user, write, router }
}

describe('task screen', () => {
  it('shows the task, the message from Maya and the tables of the level', async () => {
    await openTask()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Names and prices')
    expect(
      screen.getByRole('link', { name: 'Level 1 · First day: the catalogue' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Task 1 of 8/)).toBeInTheDocument()
    const message = screen.getByRole('region', { name: 'Message from Maya Chen' })
    expect(message).toHaveTextContent('Founder and CEO')
    expect(screen.getByRole('button', { name: 'products' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'customers' })).not.toBeInTheDocument()
  })

  it('runs a query and shows its result', async () => {
    const { user, write } = await openTask()
    await write('SELECT name, price FROM products WHERE product_id IN (1, 16)')
    await user.click(screen.getByRole('button', { name: 'Run' }))
    const result = await screen.findByRole('region', { name: 'Result' })
    expect(result).toHaveTextContent('Result · 2 rows × 2 columns')
    expect(within(result).getByText('Monstera Deliciosa')).toBeInTheDocument()
    expect(within(result).getByText('34.0')).toBeInTheDocument()
  })

  it('accepts a correct answer, remembers it and links to the next task', async () => {
    const { user, write } = await openTask()
    await write('select price, name from products')
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(
      await screen.findByText('Right data, but the columns are in a different order'),
    ).toBeInTheDocument()

    await write('SELECT name, price FROM products;')
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(await screen.findByText('Correct')).toBeInTheDocument()
    expect(
      screen.getByText("Maya: “That's the list I wanted. Short and clear!”"),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Next task' })).toHaveAttribute(
      'href',
      '/levels/1/tasks/2',
    )
    expect(getProgress().solved['l1-names-prices']).toMatchObject({ firstTry: false })
    expect(screen.getByRole('link', { name: /Your progress: 1 of 8 tasks/ })).toBeInTheDocument()
  })

  it('celebrates a first-try answer', async () => {
    const { user, write } = await openTask()
    await write('SELECT name, price FROM products')
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(await screen.findByText('Correct, first try')).toBeInTheDocument()
  })

  it('explains wrong answers in plain words', async () => {
    const { user, write } = await openTask()
    await write('SELECT name FROM products')
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(await screen.findByText('Wrong number of columns')).toBeInTheDocument()
    expect(
      screen.getByText(/Your result has 1 column, but it should have 2 columns/),
    ).toBeInTheDocument()
  })

  it('turns SQLite errors into friendly advice, keeping the original message', async () => {
    const { user, write } = await openTask()
    await write('SELECT name FROM customers')
    await user.click(screen.getByRole('button', { name: 'Run' }))
    expect(await screen.findByText("There's an error in the query")).toBeInTheDocument()
    expect(screen.getByText(/There's no table called/)).toHaveTextContent(
      "There's no table called customers here.",
    )
    expect(screen.getByText('SQLite says: no such table: customers')).toBeInTheDocument()
  })

  it('asks for a query when the editor is empty', async () => {
    const { user } = await openTask()
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(await screen.findByText('The editor is empty')).toBeInTheDocument()
  })

  it('reveals hints one at a time, then offers the solution', async () => {
    const { user } = await openTask()
    await user.click(screen.getByRole('button', { name: 'Hint 1 of 2' }))
    expect(screen.getByText(/List the columns you want after SELECT/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Show solution' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Hint 2 of 2' }))
    await user.click(screen.getByRole('button', { name: 'Show solution' }))
    expect(screen.getByText('One possible solution')).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Hints' })).toHaveTextContent('SELECT name, price')
  })

  it('checks column names when the task is about AS', async () => {
    const { user, write } = await openTask('/levels/1/tasks/3')
    await write('SELECT name, price FROM products')
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(await screen.findByText('Right data, but check the column names')).toBeInTheDocument()
    expect(screen.getByText(/The columns should be called/)).toHaveTextContent(
      'The columns should be called product, price_usd.',
    )
  })

  it('insists on the keyword a task practises', async () => {
    const { user, write } = await openTask('/levels/1/tasks/6')
    await write('SELECT category FROM products GROUP BY category')
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(await screen.findByText('Right result, but…')).toBeInTheDocument()
  })

  it('shows a table’s columns and adds a clicked column to the query', async () => {
    const { user } = await openTask()
    await user.click(screen.getByRole('button', { name: 'products' }))
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByText('Every product we sell · 30 rows')).toBeInTheDocument()
    expect(within(dialog).getAllByText('can be NULL')).toHaveLength(2)

    await user.click(within(dialog).getByRole('button', { name: 'Preview first 5 rows' }))
    expect(await within(dialog).findByText('Monstera Deliciosa')).toBeInTheDocument()

    await user.click(within(dialog).getByRole('button', { name: 'price' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'SQL editor' })).toHaveValue('price')
  })

  it('works in Ukrainian, with the right plural forms', async () => {
    const { user, write } = await openTask()
    await user.click(screen.getByRole('button', { name: 'УКР' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Назви й ціни')
    expect(screen.getByRole('region', { name: 'Повідомлення від Мая Чен' })).toBeInTheDocument()

    await write('SELECT name FROM products')
    await user.click(screen.getByRole('button', { name: 'Перевірити' }))
    expect(await screen.findByText('Не та кількість колонок')).toBeInTheDocument()
    expect(
      screen.getByText(/У вашому результаті 1 колонка, а має бути 2 колонки/),
    ).toBeInTheDocument()
  })

  it('keeps a draft of the query', async () => {
    const { write } = await openTask()
    await write('SELECT name')
    await waitFor(() => expect(getProgress().drafts['l1-names-prices']).toBe('SELECT name'))
    expect(screen.getByText('Draft saved')).toBeInTheDocument()
  })

  it('shows the not-found page for a task that does not exist', async () => {
    const router = createMemoryRouter(routes, { initialEntries: ['/levels/1/tasks/99'] })
    render(
      <I18nProvider>
        <RouterProvider router={router} />
      </I18nProvider>,
    )
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(
      'This page has wandered off',
    )
  })
})
