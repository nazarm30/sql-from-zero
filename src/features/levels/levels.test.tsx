import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LEVELS, lessonPath, taskPath } from '../../course/levels'
import { translatePlural } from '../../i18n/languages'
import { PROGRESS_KEY } from '../../progress/progress'
import { allTaskIds, lessonAt, levelWithoutTasks, taskIds, totalTasks } from '../../test/course'
import { renderAt, solve } from '../../test/render'

const level1 = LEVELS[1]!
const LEVEL0 = taskIds(0)
const LEVEL1 = taskIds(1)
const n1 = LEVEL1.length
const renaming = lessonAt('l1-lesson-as')
const beforeRenaming = LEVEL1.slice(0, renaming.lesson.beforeTask - 1)

const cards = () => within(screen.getByRole('list')).getAllByRole('listitem')
const card = (level: number) =>
  within(screen.getByRole('list'))
    .getAllByRole('link')
    .find((link) => link.getAttribute('href') === `/levels/${level}`)!

function saveProgress(solved: string[], lessons: string[]) {
  localStorage.setItem(
    PROGRESS_KEY,
    JSON.stringify({
      solved: Object.fromEntries(solved.map((id) => [id, { at: '', firstTry: true }])),
      drafts: {},
      lessons: Object.fromEntries(lessons.map((id) => [id, { at: '' }])),
    }),
  )
}

describe('level map', () => {
  it('shows all nine levels, open, with what each teaches', async () => {
    renderAt('/levels')
    expect(await screen.findByRole('heading', { level: 1, name: 'Levels' })).toBeInTheDocument()
    expect(
      screen.getByText('Every level is open. Numbers show the order we suggest.'),
    ).toBeInTheDocument()
    expect(cards()).toHaveLength(9)
    expect(card(1)).toHaveTextContent('Level 1First day: the catalogue')
    expect(card(1)).toHaveTextContent(`${n1} tasks`)
    expect(card(1)).toHaveTextContent('Start')
    expect(within(card(2)).getByText('LIKE')).toBeInTheDocument()
    expect(card(8)).toHaveTextContent('Final project')
  })

  it.runIf(levelWithoutTasks())('says Coming soon for a level without tasks', async () => {
    renderAt('/levels')
    await screen.findByRole('heading', { level: 1 })
    expect(card(levelWithoutTasks()!.id)).toHaveTextContent('Coming soon')
  })

  it('marks the level in progress as the current step', async () => {
    solve(...LEVEL0, LEVEL1[0]!, LEVEL1[1]!)
    renderAt('/levels')
    await screen.findByRole('heading', { level: 1 })
    expect(card(0)).toHaveTextContent(`${LEVEL0.length} of ${LEVEL0.length} · Review`)
    expect(card(1)).toHaveTextContent('In progress')
    expect(card(1)).toHaveTextContent(`2 of ${n1} · Continue`)
    expect(card(1)).toHaveAttribute('aria-current', 'step')
  })

  it('marks a finished level as done, ready for review', async () => {
    solve(...LEVEL1)
    renderAt('/levels')
    await screen.findByRole('heading', { level: 1 })
    expect(card(1)).toHaveTextContent('Done')
    expect(card(1)).toHaveTextContent(`${n1} of ${n1} · Review`)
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
    expect(cards()).toHaveLength(LEVELS.length - 1)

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
    expect(card(1)).toHaveTextContent(translatePlural('uk', 'count.tasks', n1))
    const progress = translatePlural('uk', 'progress.tasks', totalTasks(), { solved: 0 })
    expect(
      screen.getByRole('link', { name: `Ваш прогрес: ${progress}. Переглянути всі рівні` }),
    ).toBeInTheDocument()
  })
})

describe('level page', () => {
  // Lessons sit right before the task they teach; tasks keep their own order.
  const expectedItems = () =>
    level1.tasks.flatMap((_, i) => [
      ...level1.lessons.flatMap((lesson, l) =>
        lesson.beforeTask === i + 1 ? [lessonPath({ level: level1, number: l + 1 })] : [],
      ),
      taskPath({ level: level1, number: i + 1 }),
    ])

  it('lists lessons and tasks in order, marks what is done and continues at the next step', async () => {
    solve(...beforeRenaming)
    renderAt('/levels/1')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'First day: the catalogue' }),
    ).toBeInTheDocument()
    expect(screen.getByText(`${beforeRenaming.length} of ${n1} done`)).toBeInTheDocument()

    const items = within(screen.getByRole('region', { name: 'Lessons and tasks' })).getAllByRole(
      'link',
    )
    expect(items.map((item) => item.getAttribute('href'))).toEqual(expectedItems())
    expect(items[0]).toHaveTextContent('Lesson: Choosing columns with SELECT')
    expect(items[0]).toHaveTextContent('Olena Koval · 4 steps')
    expect(items[1]).toHaveTextContent('Names and prices')
    expect(items[1]).toHaveTextContent('solved')

    // The lesson right before the next task hasn't been read, so it comes next.
    const lessonItem = items.find((item) => item.getAttribute('href') === renaming.path)
    expect(lessonItem).toHaveTextContent('Next up')
    expect(screen.getByRole('link', { name: 'Continue' })).toHaveAttribute('href', renaming.path)
  })

  it('goes straight to the next task once its lesson has been read', async () => {
    saveProgress(beforeRenaming, [renaming.lesson.id])
    renderAt('/levels/1')
    expect(await screen.findByRole('link', { name: 'Continue' })).toHaveAttribute(
      'href',
      taskPath({ level: level1, number: renaming.lesson.beforeTask }),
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

  it.runIf(levelWithoutTasks())('says when a level’s tasks are still being written', async () => {
    const level = levelWithoutTasks()!
    renderAt(`/levels/${level.id}`)
    expect(await screen.findByText(/Tasks for this level are being written/)).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Start' })).not.toBeInTheDocument()
  })

  it('lists new tables and leads to the levels around it', async () => {
    renderAt('/levels/2')
    expect(await screen.findByText('New tables: customers')).toBeInTheDocument()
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
    const meter = await screen.findByRole('link', {
      name: `Your progress: 1 of ${totalTasks()} tasks. See all levels`,
    })
    expect(meter).toHaveAttribute('href', '/levels')
  })

  it('invites a newcomer to start the course with the very first lesson', async () => {
    renderAt('/')
    expect(await screen.findByRole('link', { name: 'Start the course' })).toHaveAttribute(
      'href',
      lessonAt('l0-lesson-welcome').path,
    )
    expect(screen.getByRole('link', { name: 'See all levels' })).toHaveAttribute('href', '/levels')
  })

  it('lets a returning student continue where they left off', async () => {
    solve(...LEVEL0, ...beforeRenaming)
    renderAt('/')
    expect(
      await screen.findByRole('link', {
        name: 'Continue: Level 1 · Lesson: Renaming and calculating',
      }),
    ).toHaveAttribute('href', renaming.path)
  })

  it('tells a student when they have solved everything so far', async () => {
    solve(...allTaskIds())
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
    expect(links[1]).toHaveTextContent(`1 of ${n1} done`)
    expect(
      screen.getByRole('link', { name: 'Level 1 · First day: the catalogue' }),
    ).toHaveAttribute('href', '/levels/1')
  })
})
