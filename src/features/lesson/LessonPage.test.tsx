import { screen, waitFor, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { getProgress } from '../../progress/progress'
import { taskAt } from '../../test/course'
import { renderAt } from '../../test/render'

describe('lesson screen', () => {
  it('shows a step: where you are, Olena’s explanation and a live example', async () => {
    renderAt('/levels/1/lessons/1')
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(
      'A table is rows and columns',
    )
    expect(screen.getByText(/Level 1 lesson · Choosing columns with SELECT/)).toHaveTextContent(
      'Step 1 of 4',
    )
    expect(screen.getByText(/Welcome to your first real day/)).toBeInTheDocument()
    const example = screen.getByRole('figure', { name: 'Example' })
    expect(example).toHaveTextContent('SELECT * FROM products;')
    expect(
      await within(example).findByText('Result · 30 rows × 8 columns · showing the first 5'),
    ).toBeInTheDocument()
    expect(within(example).getByText('Monstera Deliciosa')).toBeInTheDocument()
  })

  it('explains quick-check answers, right and wrong', async () => {
    const { user } = renderAt('/levels/1/lessons/1')
    const check = await screen.findByRole('region', { name: 'Quick check' })
    await user.click(within(check).getByRole('button', { name: '7' }))
    expect(within(check).getByText(/Count the column names/)).toBeInTheDocument()
    await user.click(within(check).getByRole('button', { name: '8' }))
    expect(within(check).getByRole('button', { name: '8' })).toHaveAttribute('aria-pressed', 'true')
    expect(within(check).getByText(/Yes, 8: from/)).toBeInTheDocument()
  })

  it('gives each wrong option its own explanation when it has one', async () => {
    const { user } = renderAt('/levels/1/lessons/1?step=3')
    const check = await screen.findByRole('region', { name: 'Quick check' })
    await user.click(within(check).getByRole('button', { name: 'SELECT name stock FROM products' }))
    expect(within(check).getByText(/without the comma SQL reads/)).toBeInTheDocument()
  })

  it('moves forward and back through the steps', async () => {
    const { user, router } = renderAt('/levels/1/lessons/1')
    await user.click(
      await screen.findByRole('button', { name: 'Next: SELECT says what, FROM says where' }),
    )
    expect(router.state.location.search).toBe('?step=2')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('SELECT says what')
    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
    await user.click(screen.getByRole('button', { name: 'Back' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'A table is rows and columns',
    )
  })

  it('ends by sending the student to practise, and remembers the lesson was read', async () => {
    renderAt('/levels/1/lessons/1?step=4')
    expect(await screen.findByRole('link', { name: 'Start practising' })).toHaveAttribute(
      'href',
      '/levels/1/tasks/1',
    )
    await waitFor(() => expect(getProgress().lessons['l1-lesson-select']).toBeDefined())
  })

  it('keeps a step number in range', async () => {
    renderAt('/levels/1/lessons/1?step=99')
    expect(await screen.findByText(/Step 4 of 4/)).toBeInTheDocument()
  })

  it('walks through DISTINCT row by row', async () => {
    renderAt('/levels/1/lessons/3?step=2')
    const example = await screen.findByRole('figure', { name: 'Example' })
    expect(within(example).getByRole('columnheader', { name: 'New value?' })).toBeInTheDocument()
    expect(within(example).getAllByText('Yes').length).toBeGreaterThan(0)
  })

  it('closes back to the task that opened it', async () => {
    const aliases = taskAt('l1-aliases').path
    const { user } = renderAt(aliases)
    await user.click(await screen.findByRole('link', { name: 'Open lesson' }))
    // Wait for the lesson's own heading: the task's heading is still there for a moment.
    expect(
      await screen.findByRole('heading', { level: 1, name: 'AS gives a column a new name' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Close lesson' })).toHaveAttribute('href', aliases)
  })

  it('closes to the level when opened from anywhere else', async () => {
    renderAt('/levels/1/lessons/2')
    expect(await screen.findByRole('link', { name: 'Close lesson' })).toHaveAttribute(
      'href',
      '/levels/1',
    )
  })

  it('works in Ukrainian', async () => {
    const { user } = renderAt('/levels/1/lessons/2')
    await screen.findByRole('heading', { level: 1 })
    await user.click(screen.getByRole('button', { name: 'УКР' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('AS дає колонці нову назву')
    expect(screen.getByText(/Урок рівня 1 · Перейменовуємо й обчислюємо/)).toHaveTextContent(
      'Крок 1 з 3',
    )
    expect(screen.getByRole('region', { name: 'Швидка перевірка' })).toBeInTheDocument()
  })

  it('shows the not-found page for a lesson that does not exist', async () => {
    renderAt('/levels/1/lessons/9')
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(
      'This page has wandered off',
    )
  })
})

describe('lesson banner on a task', () => {
  it('links each task to the lesson that teaches it', async () => {
    renderAt(taskAt('l1-margin').path)
    expect(await screen.findByText('Olena’s lesson:')).toBeInTheDocument()
    expect(screen.getByText(/Renaming and calculating/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Open lesson' })).toHaveAttribute(
      'href',
      '/levels/1/lessons/2',
    )
  })
})

describe('the GROUP BY animation', () => {
  it('steps from rows, to groups, to one row per group', async () => {
    const { user } = renderAt('/levels/3/lessons/4')
    expect(await screen.findByText('Watch GROUP BY status')).toBeInTheDocument()
    expect(screen.getByText(/Nine orders, one row each/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '1Rows' })).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('button', { name: '2Groups' }))
    expect(screen.getByText(/one pile per status/)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '3One row each' }))
    expect(screen.getByText(/Each pile shrinks into one row/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '3One row each' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    // The real result for all 240 orders still follows the animation.
    expect(await screen.findByText(/4 rows × 2 columns/)).toBeInTheDocument()
  })

  it('speaks Ukrainian too', async () => {
    const { user } = renderAt('/levels/3/lessons/4')
    await screen.findByText('Watch GROUP BY status')
    await user.click(screen.getByRole('button', { name: 'УКР' }))
    expect(screen.getByText('Подивіться, як працює GROUP BY status')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Відтворити' })).toBeInTheDocument()
  })
})

describe('join diagrams', () => {
  it('show which rows a join keeps, with a caption that names the tables', async () => {
    renderAt('/levels/6/lessons/5')
    expect(
      await screen.findByRole('img', {
        name: 'LEFT JOIN keeps every row of customers, and adds orders where there’s a match.',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('Shaded: what the result keeps')).toBeInTheDocument()
  })

  it('draw CROSS JOIN as every pairing, in Ukrainian too', async () => {
    const { user } = renderAt('/levels/6/lessons/7?step=3')
    expect(
      await screen.findByRole('img', {
        name: 'CROSS JOIN pairs every row of products with every row of gift_wraps.',
      }),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'УКР' }))
    expect(
      screen.getByRole('img', {
        name: 'CROSS JOIN поєднує кожен рядок products з кожним рядком gift_wraps.',
      }),
    ).toBeInTheDocument()
  })

  it('picture set operations too: EXCEPT shades only the first query’s own part', async () => {
    renderAt('/levels/7/lessons/3?step=2')
    expect(
      await screen.findByRole('img', {
        name: 'EXCEPT keeps the rows of products that are not in market_sales.',
      }),
    ).toBeInTheDocument()
  })
})
