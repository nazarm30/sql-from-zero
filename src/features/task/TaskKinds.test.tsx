import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useImperativeHandle, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { getProgress } from '../../progress/progress'
import { LEVEL1, renderAt, solve } from '../../test/render'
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
      insert: (text: string) => set(value + text),
      setValue: set,
      focus: () => {},
    }))
    return <textarea aria-label={label} value={value} onChange={(e) => set(e.target.value)} />
  },
}))

async function editorAt(path: string) {
  const app = renderAt(path)
  const editor = await screen.findByRole('textbox', { name: 'SQL editor' })
  await waitFor(() => expect(screen.getByRole('button', { name: 'Check answer' })).toBeEnabled())
  const user = userEvent.setup()
  const write = async (sql: string) => {
    await user.clear(editor)
    await user.click(editor)
    await user.paste(sql)
  }
  const check = () => user.click(screen.getByRole('button', { name: 'Check answer' }))
  return { ...app, user, editor, write, check }
}

describe('Fix tasks', () => {
  it('start from the broken query and explain what is wrong with it', async () => {
    const { editor, check } = await editorAt('/levels/1/tasks/4')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('FixOne column short')
    expect(screen.getByText('This query has a mistake. Find it and fix it.')).toBeInTheDocument()
    expect(editor).toHaveValue('SELECT name price\nFROM products;')
    await check()
    expect(await screen.findByText('Wrong number of columns')).toBeInTheDocument()
  })

  it('are solved by fixing the query, and Start over brings the broken one back', async () => {
    const { user, editor, write, check } = await editorAt('/levels/1/tasks/4')
    await write('SELECT name, price FROM products')
    await check()
    expect(await screen.findByText('Correct, first try')).toBeInTheDocument()
    expect(screen.getByText("Maya: “A comma! I'd never have spotted that.”")).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Start over' }))
    expect(editor).toHaveValue('SELECT name price\nFROM products;')
  })
})

describe('Predict tasks', () => {
  it('have no editor, and explain a wrong guess', async () => {
    const { user } = renderAt('/levels/1/tasks/7')
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('Predict')
    expect(screen.queryByRole('textbox', { name: 'SQL editor' })).not.toBeInTheDocument()
    expect(screen.getByRole('figure', { name: 'The query' })).toHaveTextContent(
      'SELECT DISTINCT pet_safe FROM products;',
    )
    await user.click(screen.getByRole('button', { name: '2' }))
    expect(
      screen.getByText(/DISTINCT counts that empty value, NULL, as one more/),
    ).toBeInTheDocument()
    expect(getProgress().solved['l1-predict-null']).toBeUndefined()
  })

  it('show the real result once the guess is right', async () => {
    const { user } = renderAt('/levels/1/tasks/7')
    await user.click(await screen.findByRole('button', { name: '30' }))
    await user.click(screen.getByRole('button', { name: '3' }))
    expect(screen.getByText(/Yes: 0, 1 and NULL/)).toBeInTheDocument()
    expect(screen.getByText('Correct')).toBeInTheDocument()
    const actual = await screen.findByRole('region', { name: 'What it really returns' })
    expect(actual).toHaveTextContent('What it really returns · 3 rows × 1 column')
    expect(within(actual).getByText('NULL')).toBeInTheDocument()
    expect(getProgress().solved['l1-predict-null']).toMatchObject({ firstTry: false })
  })

  it('count a right first guess as first try', async () => {
    const { user } = renderAt('/levels/1/tasks/7')
    await user.click(await screen.findByRole('button', { name: '3' }))
    expect(screen.getByText('Correct, first try')).toBeInTheDocument()
  })
})

describe('Challenge tasks', () => {
  it('have no hints, and offer the solution only after three tries', async () => {
    const { write, check } = await editorAt('/levels/1/tasks/8')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'ChallengeSpring sale prices',
    )
    expect(
      screen.getByText('No hints this time. The solution opens after 3 tries.'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Hint/ })).not.toBeInTheDocument()

    await write('SELECT name FROM products')
    for (let i = 1; i <= 2; i++) {
      await check()
      await screen.findByText('Wrong number of columns')
      expect(screen.queryByRole('button', { name: 'Show solution' })).not.toBeInTheDocument()
    }
    await check()
    expect(await screen.findByRole('button', { name: 'Show solution' })).toBeInTheDocument()
  })
})

describe('level complete', () => {
  const challenge =
    'SELECT name, price * 0.8 AS spring_price, price * 0.8 - cost AS spring_margin FROM products'

  it('celebrates the answer that finishes a level and points to the next one', async () => {
    solve(...LEVEL1.slice(0, -1))
    const { write, check } = await editorAt('/levels/1/tasks/8')
    await write(challenge)
    await check()
    expect(await screen.findByRole('heading', { name: 'Level 1 complete!' })).toBeInTheDocument()
    expect(
      screen.getByText('You’ve solved all 8 tasks, 8 of them on the first try.'),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Next level: Who buys from us?' })).toHaveAttribute(
      'href',
      '/levels/2',
    )
    expect(screen.getByRole('link', { name: 'See all levels' })).toHaveAttribute('href', '/levels')
    expect(screen.queryByRole('link', { name: 'Next task' })).not.toBeInTheDocument()
  })

  it('does not celebrate again when a finished level is reviewed', async () => {
    solve(...LEVEL1)
    const { write, check } = await editorAt('/levels/1/tasks/1')
    await write('SELECT name, price FROM products')
    await check()
    expect(await screen.findByText('Correct, first try')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Level 1 complete!' })).not.toBeInTheDocument()
  })
})

describe('task kinds around the course', () => {
  it('are labelled on the level page', async () => {
    renderAt('/levels/1')
    const items = within(
      await screen.findByRole('region', { name: 'Lessons and tasks' }),
    ).getAllByRole('link')
    const titles = items.map((item) => item.textContent ?? '')
    expect(titles.find((text) => text.includes('One column short'))).toContain('Fix')
    expect(titles.find((text) => text.includes('Guess before you run'))).toContain('Predict')
    expect(titles.find((text) => text.includes('Spring sale prices'))).toContain('Challenge')
  })

  it('are translated', async () => {
    const { user } = renderAt('/levels/1/tasks/4')
    await screen.findByRole('heading', { level: 1 })
    await user.click(screen.getByRole('button', { name: 'УКР' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('ВиправленняБракує колонки')
    expect(
      screen.getByText('У цьому запиті є помилка. Знайдіть і виправте її.'),
    ).toBeInTheDocument()
  })
})
