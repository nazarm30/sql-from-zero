import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LEVEL1, renderAt, solve } from '../../test/render'

const cards = () => within(screen.getByRole('list')).getAllByRole('listitem')
const card = (level: number) =>
  within(screen.getByRole('list'))
    .getAllByRole('link')
    .find((link) => link.getAttribute('href') === `/levels/${level}`)!

describe('level map', () => {
  it('shows all nine levels, open, with what each teaches', async () => {
    renderAt('/levels')
    expect(await screen.findByRole('heading', { level: 1, name: 'Levels' })).toBeInTheDocument()
    expect(
      screen.getByText('Every level is open. Numbers show the order we suggest.'),
    ).toBeInTheDocument()
    expect(cards()).toHaveLength(9)
    expect(card(1)).toHaveTextContent('Level 1First day: the catalogue')
    expect(card(1)).toHaveTextContent('8 tasks')
    expect(card(1)).toHaveTextContent('Start')
    expect(within(card(2)).getByText('LIKE')).toBeInTheDocument()
    expect(card(0)).toHaveTextContent('Coming soon')
    expect(card(8)).toHaveTextContent('Final project')
  })

  it('marks the level in progress as the current step', async () => {
    solve(LEVEL1[0]!, LEVEL1[1]!)
    renderAt('/levels')
    await screen.findByRole('heading', { level: 1 })
    expect(card(1)).toHaveTextContent('In progress')
    expect(card(1)).toHaveTextContent('2 of 8 · Continue')
    expect(card(1)).toHaveAttribute('aria-current', 'step')
  })

  it('marks a finished level as done, ready for review', async () => {
    solve(...LEVEL1)
    renderAt('/levels')
    await screen.findByRole('heading', { level: 1 })
    expect(card(1)).toHaveTextContent('Done')
    expect(card(1)).toHaveTextContent('8 of 8 · Review')
  })

  it('filters levels by progress', async () => {
    solve(LEVEL1[0]!)
    const { user } = renderAt('/levels')
    await screen.findByRole('heading', { level: 1 })

    await user.click(screen.getByRole('button', { name: 'In progress' }))
    expect(screen.getByRole('button', { name: 'In progress' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(cards()).toHaveLength(1)

    await user.click(screen.getByRole('button', { name: 'Not started' }))
    expect(cards()).toHaveLength(8)

    await user.click(screen.getByRole('button', { name: 'All 9' }))
    expect(cards()).toHaveLength(9)
  })

  it('says so when a filter has nothing to show', async () => {
    const { user } = renderAt('/levels')
    await screen.findByRole('heading', { level: 1 })
    await user.click(screen.getByRole('button', { name: 'In progress' }))
    expect(screen.getByText('No levels to show here yet.')).toBeInTheDocument()
  })

  it('works in Ukrainian, with the right plural forms', async () => {
    const { user } = renderAt('/levels')
    await screen.findByRole('heading', { level: 1 })
    await user.click(screen.getByRole('button', { name: 'УКР' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Рівні' })).toBeInTheDocument()
    expect(card(1)).toHaveTextContent('8 завдань')
    expect(screen.getByRole('link', { name: /Ваш прогрес: 0 з 8 завдань/ })).toBeInTheDocument()
  })
})

describe('level page', () => {
  it('lists lessons and tasks in order, marks what is done and continues at the next step', async () => {
    solve(LEVEL1[0]!, LEVEL1[1]!)
    renderAt('/levels/1')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'First day: the catalogue' }),
    ).toBeInTheDocument()
    expect(screen.getByText('2 of 8 done')).toBeInTheDocument()

    const items = within(screen.getByRole('region', { name: 'Lessons and tasks' })).getAllByRole(
      'link',
    )
    expect(items.map((item) => item.getAttribute('href'))).toEqual([
      '/levels/1/lessons/1',
      '/levels/1/tasks/1',
      '/levels/1/tasks/2',
      '/levels/1/lessons/2',
      '/levels/1/tasks/3',
      '/levels/1/tasks/4',
      '/levels/1/tasks/5',
      '/levels/1/lessons/3',
      '/levels/1/tasks/6',
      '/levels/1/tasks/7',
      '/levels/1/tasks/8',
    ])
    expect(items[0]).toHaveTextContent('Lesson: Choosing columns with SELECT')
    expect(items[0]).toHaveTextContent('Olena Koval · 4 steps')
    expect(items[1]).toHaveTextContent('Names and prices')
    expect(items[1]).toHaveTextContent('solved')
    // The lesson before task 3 hasn't been read, so it comes next.
    expect(items[3]).toHaveTextContent('Next up')
    expect(screen.getByRole('link', { name: 'Continue' })).toHaveAttribute(
      'href',
      '/levels/1/lessons/2',
    )
  })

  it('goes straight to the next task once its lesson has been read', async () => {
    localStorage.setItem(
      'sfz.progress',
      JSON.stringify({
        solved: {
          'l1-names-prices': { at: '', firstTry: true },
          'l1-stock': { at: '', firstTry: true },
        },
        drafts: {},
        lessons: { 'l1-lesson-as': { at: '' } },
      }),
    )
    renderAt('/levels/1')
    expect(await screen.findByRole('link', { name: 'Continue' })).toHaveAttribute(
      'href',
      '/levels/1/tasks/3',
    )
  })

  it('starts a new level with its first lesson', async () => {
    renderAt('/levels/1')
    expect(await screen.findByRole('link', { name: 'Start' })).toHaveAttribute(
      'href',
      '/levels/1/lessons/1',
    )
  })

  it('offers a review of a finished level from its first lesson', async () => {
    solve(...LEVEL1)
    renderAt('/levels/1')
    expect(await screen.findByRole('link', { name: 'Review' })).toHaveAttribute(
      'href',
      '/levels/1/lessons/1',
    )
  })

  it('says when a level’s tasks are still being written', async () => {
    renderAt('/levels/2')
    expect(await screen.findByText(/Tasks for this level are being written/)).toBeInTheDocument()
    expect(screen.getByText('New tables: customers')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Start' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Previous level/ })).toHaveAttribute(
      'href',
      '/levels/1',
    )
    expect(screen.getByRole('link', { name: /Next level/ })).toHaveAttribute('href', '/levels/3')
  })

  it.each(['/levels/9', '/levels/abc'])('shows the not-found page for %s', async (path) => {
    renderAt(path)
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(
      'This page has wandered off',
    )
  })
})

describe('progress around the site', () => {
  it('shows course progress in the header, leading to the map', async () => {
    solve(LEVEL1[0]!)
    renderAt('/')
    const meter = await screen.findByRole('link', { name: /Your progress: 1 of 8 tasks/ })
    expect(meter).toHaveAttribute('href', '/levels')
  })

  it('invites a newcomer to start the course', async () => {
    renderAt('/')
    expect(await screen.findByRole('link', { name: 'Start the course' })).toHaveAttribute(
      'href',
      '/levels/1/lessons/1',
    )
    expect(screen.getByRole('link', { name: 'See all levels' })).toHaveAttribute('href', '/levels')
  })

  it('lets a returning student continue where they left off', async () => {
    solve(LEVEL1[0]!, LEVEL1[1]!)
    renderAt('/')
    expect(
      await screen.findByRole('link', {
        name: 'Continue: Level 1 · Lesson: Renaming and calculating',
      }),
    ).toHaveAttribute('href', '/levels/1/lessons/2')
  })

  it('tells a student when they have solved everything so far', async () => {
    solve(...LEVEL1)
    renderAt('/')
    expect(await screen.findByText(/You’ve solved every task so far/)).toBeInTheDocument()
  })

  it('shows the levels beside a task, with the current one marked', async () => {
    solve(LEVEL1[0]!)
    renderAt('/levels/1/tasks/2')
    const nav = await screen.findByRole('navigation', { name: 'Levels' })
    const links = within(nav).getAllByRole('link')
    expect(links).toHaveLength(9)
    expect(links[1]).toHaveAttribute('aria-current', 'true')
    expect(links[1]).toHaveTextContent('1 of 8 done')
    expect(
      screen.getByRole('link', { name: 'Level 1 · First day: the catalogue' }),
    ).toHaveAttribute('href', '/levels/1')
  })
})
