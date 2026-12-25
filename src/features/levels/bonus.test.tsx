import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { progressEvents } from '../../analytics/milestones'
import { BONUS_PLACE, FINAL_LEVEL } from '../../analytics/schema'
import { BONUS, LEVELS } from '../../course/levels'
import { getProgress, type Progress } from '../../progress/progress'
import { courseProgress, nextStep } from '../../progress/stats'
import { allTaskIds, bonusIds, taskAt, taskIds } from '../../test/course'
import { renderAt, solve } from '../../test/render'

const progressWith = (ids: string[]): Progress => ({
  solved: Object.fromEntries(ids.map((id) => [id, { at: '', firstTry: true }])),
  drafts: {},
  lessons: {},
})

describe('the bonus page', () => {
  it('lists 30 tasks in six parts, numbered through, and says it is optional', async () => {
    renderAt('/bonus')
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('Bonus practice')
    expect(
      screen.getByText(/not part of the course: you finish the course with Level 8/),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('list')).toHaveLength(6)
    const rows = screen.getAllByRole('listitem').map((row) => within(row).getByRole('link'))
    expect(rows.map((row) => row.getAttribute('href'))).toEqual(
      BONUS.tasks.map((_, i) => `/bonus/tasks/${i + 1}`),
    )
    expect(screen.getByRole('link', { name: 'Start: Bonus practice' })).toHaveAttribute(
      'href',
      '/bonus/tasks/1',
    )
  })

  it('is open from the start and keeps its own progress', async () => {
    solve(bonusIds()[0]!)
    renderAt('/bonus')
    expect(await screen.findByText('1 of 30 done')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Continue: Bonus practice' })).toHaveAttribute(
      'href',
      '/bonus/tasks/2',
    )
    // The course's own progress, in the header, doesn't move.
    expect(screen.getByRole('link', { name: /Your progress/ })).toHaveTextContent('0 of 140 tasks')
  })

  it('works in Ukrainian', async () => {
    const { user } = renderAt('/bonus')
    await screen.findByRole('heading', { level: 1 })
    await user.click(screen.getByRole('button', { name: 'УКР' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Бонусна практика')
    expect(screen.getByRole('heading', { name: 'З’єднуємо таблиці' })).toBeInTheDocument()
  })
})

describe('the way to the bonus', () => {
  it('is a card under the level map, which still has nine levels', async () => {
    renderAt('/levels')
    const list = await screen.findByRole('list')
    expect(within(list).getAllByRole('listitem')).toHaveLength(9)
    const card = screen.getByRole('link', { name: /Bonus practice/ })
    expect(list).not.toContainElement(card)
    expect(card).toHaveAttribute('href', '/bonus')
    expect(card).toHaveTextContent('30 tasks · optional')
    expect(screen.getByRole('button', { name: 'All 9' })).toBeInTheDocument()
  })

  it('is in the list beside every task, and marked as current on bonus tasks', async () => {
    renderAt('/bonus/tasks/3')
    const nav = await screen.findByRole('navigation', { name: 'Levels' })
    expect(within(nav).getAllByRole('listitem')).toHaveLength(9)
    const link = within(nav).getByRole('link', { name: /Bonus practice/ })
    expect(link).toHaveAttribute('aria-current', 'true')
    expect(within(nav).getAllByRole('link', { current: true })).toEqual([link])
  })

  it('opens from the card that celebrates Level 8', async () => {
    const final = taskIds(FINAL_LEVEL)
    solve(...final.slice(0, -1))
    const { user } = renderAt(taskAt(final.at(-1)!).path)
    await user.click(await screen.findByRole('button', { name: 'A second market stall' }))
    expect(await screen.findByText(/That was the whole season/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Try the bonus tasks' })).toHaveAttribute(
      'href',
      '/bonus',
    )
  })

  it('is what the start page offers once every task of the course is solved', async () => {
    solve(...allTaskIds())
    renderAt('/')
    const links = await screen.findAllByRole('link', { name: 'Try the bonus tasks' })
    expect(links[0]).toHaveAttribute('href', '/bonus')
  })
})

describe('bonus tasks', () => {
  async function solveInEditor(path: string, sql: string) {
    const app = renderAt(path)
    const editor = await screen.findByRole('textbox', { name: 'SQL editor' })
    await waitFor(() => expect(screen.getByRole('button', { name: 'Check answer' })).toBeEnabled())
    const user = userEvent.setup()
    await user.clear(editor)
    await user.click(editor)
    await user.paste(sql)
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    return { ...app, user }
  }

  it('can use every table, and lead from one to the next', async () => {
    const { task, path } = taskAt('bonus-canadian-subscribers')
    if (task.kind === 'predict') throw new Error('expected a query task')
    await solveInEditor(path, task.solution)
    expect(await screen.findByText('Correct, first try')).toBeInTheDocument()
    expect(getProgress().solved[task.id]).toBeDefined()
    expect(screen.getByRole('link', { name: 'Bonus practice' })).toHaveAttribute('href', '/bonus')
    for (const link of screen.getAllByRole('link', { name: 'Next task' })) {
      expect(link).toHaveAttribute('href', taskAt('bonus-predict-except').path)
    }
  })

  it('explain a misplaced bracket in plain words', async () => {
    renderAt(taskAt('bonus-fix-shipping-average').path)
    const check = await screen.findByRole('button', { name: 'Check answer' })
    await waitFor(() => expect(check).toBeEnabled())
    await userEvent.click(check)
    expect(await screen.findByText(/got the wrong number of values/)).toHaveTextContent('AVG')
  })

  it('open the lesson that helps, and come back to the same task', async () => {
    const { path } = taskAt('bonus-plants-at-the-stall')
    const { user, router } = renderAt(path)
    expect(await screen.findByText(/Keeping everyone with LEFT JOIN/)).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Open lesson' }))
    await screen.findByRole('button', { name: /^Next/ })
    await user.click(screen.getByRole('button', { name: /^Next/ }))
    await user.click(screen.getByRole('button', { name: /^Next/ }))
    await user.click(await screen.findByRole('link', { name: 'Back to the task' }))
    await waitFor(() => expect(router.state.location.pathname).toBe(path))
  })

  it('end with a card of their own', async () => {
    const ids = bonusIds()
    const { task, path } = taskAt(ids.at(-1)!)
    if (task.kind === 'predict') throw new Error('expected a query task')
    solve(...ids.slice(0, -1))
    await solveInEditor(path, task.solution)
    expect(await screen.findByRole('heading', { name: 'Bonus complete!' })).toBeInTheDocument()
    expect(screen.queryByText(/whole season/)).not.toBeInTheDocument()
  })

  it('have one address: there is no level 9', async () => {
    renderAt('/levels/9/tasks/1')
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(/wandered off/)
  })
})

describe('the bonus and finishing the course', () => {
  it('stay apart: the course is 140 tasks and ends with Level 8', () => {
    const { solved } = progressWith(bonusIds())
    expect(courseProgress(solved)).toEqual({ solved: 0, total: 140 })
    expect(nextStep(progressWith(allTaskIds()))).toBeNull()
    expect(FINAL_LEVEL).toBe(LEVELS.at(-1)!.id)

    const final = taskIds(FINAL_LEVEL)
    const finish = progressEvents(progressWith(final.slice(0, -1)), progressWith(final))
    expect(finish.map((e) => e.name)).toContain('course_complete')
  })

  it('count bonus tasks in the statistics, but not as finishing the course', () => {
    const ids = bonusIds()
    const [first] = progressEvents(progressWith([]), progressWith(ids.slice(0, 1)))
    expect(first).toMatchObject({ name: 'task_solved', task: ids[0], level: BONUS_PLACE })
    const events = progressEvents(progressWith(ids.slice(0, -1)), progressWith(ids))
    expect(events.slice(1)).toEqual([{ name: 'level_complete', level: BONUS_PLACE }])
  })
})
