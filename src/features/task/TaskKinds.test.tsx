import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { LEVELS, previousTask } from '../../course/levels'
import type { Task } from '../../course/types'
import { getProgress } from '../../progress/progress'
import { lessonAt, taskAt, taskIds } from '../../test/course'
import { renderAt, solve } from '../../test/render'

const LEVEL1 = taskIds(1)
const fix = taskAt('l1-fix-comma').path
const predict = taskAt('l1-predict-null').path
const challenge = taskAt('l1-challenge-margin')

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
    const { editor, check } = await editorAt(fix)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('FixOne column short')
    expect(screen.getByText('This query has a mistake. Find it and fix it.')).toBeInTheDocument()
    expect(editor).toHaveValue('SELECT name price\nFROM products;')
    await check()
    expect(await screen.findByText('Wrong number of columns')).toBeInTheDocument()
  })

  it('are solved by fixing the query, and Start over brings the broken one back', async () => {
    const { user, editor, write, check } = await editorAt(fix)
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
    const { user } = renderAt(predict)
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
    const { user } = renderAt(predict)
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
    const { user } = renderAt(predict)
    await user.click(await screen.findByRole('button', { name: '3' }))
    expect(screen.getByText('Correct, first try')).toBeInTheDocument()
  })
})

describe('Challenge tasks', () => {
  it('have no hints, and offer the solution only after three tries', async () => {
    const { write, check } = await editorAt(challenge.path)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('ChallengeOur best earners')
    // The page doesn't announce when the solution opens; it just does.
    expect(screen.getByText('No hints this time.')).toBeInTheDocument()
    expect(document.body).not.toHaveTextContent(/tries/)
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

describe('reminders in a message', () => {
  it('stand in the message itself, so a Challenge that has one doesn’t say “No hints”', async () => {
    const { user } = renderAt(taskAt('l8-orders-per-customer').path)
    const message = await screen.findByRole('region', { name: 'Message from Maya Chen' })
    expect(message).toHaveTextContent('Leave out cancelled orders.')
    expect(message).toHaveTextContent('Hint: When you divide, multiply by 1.0 first.')
    expect(screen.queryByText('No hints this time.')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'УКР' }))
    expect(screen.getByText('Підказка:')).toBeInTheDocument()
  })

  it('are there for every Level 8 task that needs cancelled orders left out or divides', () => {
    const tasks = taskIds(8).map((id) => taskAt(id).task)
    const words = (task: Task) => `${task.message.en} ${task.tip?.en ?? ''}`
    const uses = (sql: string) =>
      tasks.filter((task) => task.kind === 'challenge' && task.solution.includes(sql))
    expect(uses('Cancelled').filter((task) => !/cancelled/i.test(words(task)))).toEqual([])
    expect(uses(' / ').filter((task) => !/multiply by 1\.0/.test(words(task)))).toEqual([])
    expect(uses(' / ')).toHaveLength(4)
  })
})

describe('Maya’s decision', () => {
  it('needs no query: the numbers are in the message', async () => {
    const { user } = renderAt(taskAt('l8-the-decision').path)
    expect(
      await screen.findByText('No editor this time: weigh the numbers and choose an answer.'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('figure', { name: 'The query' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'A second market stall' }))
    expect(screen.queryByRole('region', { name: 'What it really returns' })).not.toBeInTheDocument()
  })
})

describe('going back to the previous task', () => {
  it('works within a level and from a level’s first task to the level before', async () => {
    const { user, router } = renderAt(taskAt('l1-stock').path)
    await user.click(await screen.findByRole('link', { name: 'Previous task' }))
    await waitFor(() => expect(router.state.location.pathname).toBe('/levels/1/tasks/1'))
    await user.click(await screen.findByRole('link', { name: 'Previous task' }))
    const last = taskAt(taskIds(0).at(-1)!)
    await waitFor(() => expect(router.state.location.pathname).toBe(last.path))
  })

  it('is on every task but the very first', async () => {
    const all = LEVELS.flatMap((level) =>
      level.tasks.map((task, i) => ({ level, task, number: i + 1 })),
    )
    expect(all.filter((location) => !previousTask(location)).map((l) => l.task.id)).toEqual([
      taskIds(0)[0],
    ])
    renderAt(taskAt(taskIds(0)[0]!).path)
    expect(await screen.findByRole('link', { name: 'Skip task' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Previous task' })).not.toBeInTheDocument()
  })
})

describe('level complete', () => {
  const answer = 'SELECT name, price - cost AS margin FROM products ORDER BY margin DESC LIMIT 3'

  it('celebrates the answer that finishes a level and points to the next one', async () => {
    solve(...LEVEL1.slice(0, -1))
    const { write, check } = await editorAt(challenge.path)
    await write(answer)
    await check()
    expect(await screen.findByRole('heading', { name: 'Level 1 complete!' })).toBeInTheDocument()
    expect(
      screen.getByText(
        `You’ve solved all ${LEVEL1.length} tasks, ${LEVEL1.length} of them on the first try.`,
      ),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Next level: Who buys from us?' })).toHaveAttribute(
      'href',
      '/levels/2',
    )
    expect(screen.getByRole('link', { name: 'See all levels' })).toHaveAttribute('href', '/levels')
    // The card leads to the next level; any Next task link left is the one at the top.
    for (const link of screen.queryAllByRole('link', { name: 'Next task' })) {
      expect(link.closest('header')).not.toBeNull()
    }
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
    expect(titles.find((text) => text.includes('Our best earners'))).toContain('Challenge')
  })

  it('are translated', async () => {
    const { user } = renderAt(fix)
    await screen.findByRole('heading', { level: 1 })
    await user.click(screen.getByRole('button', { name: 'УКР' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('ВиправленняБракує колонки')
    expect(
      screen.getByText('У цьому запиті є помилка. Знайдіть і виправте її.'),
    ).toBeInTheDocument()
  })
})

describe('skipping a task', () => {
  it('goes to the next task without counting this one as solved', async () => {
    const first = taskAt('l1-names-prices')
    const { user, router } = renderAt(first.path)
    const skip = await screen.findByRole('link', { name: 'Skip task' })
    expect(skip).toHaveAttribute('href', taskAt('l1-stock').path)
    await user.click(skip)
    expect(router.state.location.pathname).toBe(taskAt('l1-stock').path)
    expect(getProgress().solved[first.task.id]).toBeUndefined()
  })

  it('leads from a level’s last task to the next level, starting with its lesson', async () => {
    renderAt(taskAt(taskIds(0).at(-1)!).path)
    expect(await screen.findByRole('link', { name: 'Skip task' })).toHaveAttribute(
      'href',
      lessonAt('l1-lesson-select').path,
    )
  })

  it('opens the lesson before the next task, and closing it leads on to that task', async () => {
    const { user, router } = renderAt(taskAt('l1-light').path)
    await user.click(await screen.findByRole('link', { name: 'Skip task' }))
    await waitFor(() => expect(router.state.location.pathname).toBe(lessonAt('l1-lesson-as').path))
    await user.click(await screen.findByRole('link', { name: 'Close lesson' }))
    await waitFor(() => expect(router.state.location.pathname).toBe(taskAt('l1-aliases').path))
  })

  it('goes straight to the next task once that lesson has been read', async () => {
    localStorage.setItem(
      'sfz.progress',
      JSON.stringify({ solved: {}, drafts: {}, lessons: { 'l1-lesson-as': { at: '' } } }),
    )
    renderAt(taskAt('l1-light').path)
    expect(await screen.findByRole('link', { name: 'Skip task' })).toHaveAttribute(
      'href',
      taskAt('l1-aliases').path,
    )
  })

  it('says Next task once the task is solved, and works in Ukrainian', async () => {
    solve(LEVEL1[0]!)
    const { user } = renderAt(taskAt(LEVEL1[0]!).path)
    expect(await screen.findByRole('link', { name: 'Next task' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'УКР' }))
    expect(screen.getByRole('link', { name: 'Наступне завдання' })).toBeInTheDocument()
  })
})

describe('Predict options', () => {
  it('can show a fact beside each answer, like a price', async () => {
    renderAt(taskAt('l1-predict-limit').path)
    const bonsai = await screen.findByRole('button', { name: /Bonsai Starter Kit/ })
    expect(bonsai).toHaveTextContent('Bonsai Starter Kit$89')
  })
})

describe('after a correct answer', () => {
  it('offers the next lesson when one comes before the next task', async () => {
    const { user } = renderAt(predict)
    await user.click(await screen.findByRole('button', { name: '3' }))
    const links = await screen.findAllByRole('link', { name: 'Next lesson' })
    for (const link of links) {
      expect(link).toHaveAttribute('href', lessonAt('l1-lesson-order').path)
    }
    expect(links).toHaveLength(2)
  })
})

describe('the end of the course', () => {
  it('celebrates the whole season after Maya’s decision', async () => {
    const final = taskIds(8)
    solve(...final.slice(0, -1))
    const { user } = renderAt(taskAt(final.at(-1)!).path)
    await user.click(await screen.findByRole('button', { name: 'A second market stall' }))
    expect(await screen.findByRole('heading', { name: 'Level 8 complete!' })).toBeInTheDocument()
    expect(screen.getByText(/That was the whole season. Congratulations!/)).toBeInTheDocument()
  })
})
