import { describe, expect, it } from 'vitest'
import { LEVELS } from '../course/levels'
import type { Progress } from './progress'
import {
  courseProgress,
  firstTask,
  levelProgress,
  nextInLevel,
  nextStep,
  nextStepInLevel,
  nextUp,
} from './stats'

const solved = (...ids: string[]): Progress['solved'] =>
  Object.fromEntries(ids.map((id) => [id, { at: '2026-12-20T10:00:00.000Z', firstTry: true }]))

const level0 = LEVELS[0]!
const level1 = LEVELS[1]!
const all = level1.tasks.map((t) => t.id)

describe('level progress', () => {
  it('knows a level without tasks is coming soon', () => {
    expect(levelProgress(level0, {})).toEqual({ solved: 0, total: 0, status: 'coming-soon' })
  })

  it('moves from not started, to in progress, to done', () => {
    expect(levelProgress(level1, {}).status).toBe('not-started')
    expect(levelProgress(level1, solved(all[0]!))).toEqual({
      solved: 1,
      total: 8,
      status: 'in-progress',
    })
    expect(levelProgress(level1, solved(...all)).status).toBe('done')
  })

  it('ignores saved ids of tasks that no longer exist', () => {
    expect(levelProgress(level1, solved('an-old-task', all[0]!)).solved).toBe(1)
    expect(courseProgress(solved('an-old-task'))).toEqual({ solved: 0, total: 8 })
  })
})

describe('what comes next', () => {
  it('starts at the first task of the first level that has any', () => {
    expect(firstTask()).toMatchObject({ level: { id: 1 }, number: 1 })
    expect(nextUp({})).toMatchObject({ level: { id: 1 }, number: 1 })
  })

  it('continues at the first unsolved task, even after skipping ahead', () => {
    expect(nextUp(solved(all[0]!, all[1]!))).toMatchObject({ number: 3 })
    expect(nextUp(solved(all[0]!, all[3]!))).toMatchObject({ number: 2 })
    expect(nextInLevel(level1, solved(...all))).toBeNull()
  })

  it('has nothing left when every task is solved', () => {
    expect(nextUp(solved(...all))).toBeNull()
  })
})

describe('next step, lessons included', () => {
  const progress = (ids: string[], lessons: string[] = []): Progress => ({
    solved: solved(...ids),
    drafts: {},
    lessons: Object.fromEntries(lessons.map((id) => [id, { at: '' }])),
  })

  it('opens with the first lesson', () => {
    expect(nextStep(progress([]))).toMatchObject({
      kind: 'lesson',
      location: { number: 1, lesson: { id: 'l1-lesson-select' } },
    })
  })

  it('offers a lesson once, right before the task it teaches', () => {
    expect(nextStepInLevel(level1, progress([], ['l1-lesson-select']))).toMatchObject({
      kind: 'task',
      location: { number: 1 },
    })
    expect(
      nextStepInLevel(level1, progress([all[0]!, all[1]!], ['l1-lesson-select'])),
    ).toMatchObject({
      kind: 'lesson',
      location: { number: 2 },
    })
  })

  it('does not send a student back to a lesson they skipped', () => {
    expect(nextStepInLevel(level1, progress([all[0]!, all[1]!, all[2]!]))).toMatchObject({
      kind: 'task',
      location: { number: 4 },
    })
  })
})
