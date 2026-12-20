import { describe, expect, it } from 'vitest'
import { LEVELS } from '../course/levels'
import { allTaskIds, fakeLevel, lessonAt, taskAt, taskIds, totalTasks } from '../test/course'
import type { Progress } from './progress'
import {
  courseProgress,
  firstTask,
  levelProgress,
  nextInLevel,
  nextStep,
  nextStepInLevel,
  nextUp,
  stepAfterTask,
  stepPath,
} from './stats'

const solved = (...ids: string[]): Progress['solved'] =>
  Object.fromEntries(ids.map((id) => [id, { at: '2026-12-20T10:00:00.000Z', firstTry: true }]))

const progress = (ids: string[], lessons: string[] = []): Progress => ({
  solved: solved(...ids),
  drafts: {},
  lessons: Object.fromEntries(lessons.map((id) => [id, { at: '' }])),
})

// Four tasks, with lessons before tasks 1 and 3.
const level = fakeLevel(4, [1, 3])
const [t1, t2, t3] = level.tasks.map((task) => task.id)

describe('level progress', () => {
  it('knows a level without tasks is coming soon', () => {
    expect(levelProgress(fakeLevel(0), {})).toEqual({ solved: 0, total: 0, status: 'coming-soon' })
  })

  it('moves from not started, to in progress, to done', () => {
    expect(levelProgress(level, {}).status).toBe('not-started')
    expect(levelProgress(level, solved(t1!))).toEqual({
      solved: 1,
      total: 4,
      status: 'in-progress',
    })
    expect(levelProgress(level, solved(...level.tasks.map((t) => t.id))).status).toBe('done')
  })

  it('ignores saved ids of tasks that no longer exist', () => {
    expect(levelProgress(level, solved('an-old-task', t1!)).solved).toBe(1)
    expect(courseProgress(solved('an-old-task'))).toEqual({ solved: 0, total: totalTasks() })
  })
})

describe('what comes next in a level', () => {
  it('continues at the first unsolved task, even after skipping ahead', () => {
    expect(nextInLevel(level, solved(t1!, t2!))).toMatchObject({ number: 3 })
    expect(nextInLevel(level, solved(t1!, t3!))).toMatchObject({ number: 2 })
    expect(nextInLevel(level, solved(...level.tasks.map((t) => t.id)))).toBeNull()
  })

  it('offers a lesson once, right before the task it teaches', () => {
    expect(nextStepInLevel(level, progress([]))).toMatchObject({
      kind: 'lesson',
      location: { number: 1 },
    })
    expect(nextStepInLevel(level, progress([], ['fake-lesson-1']))).toMatchObject({
      kind: 'task',
      location: { number: 1 },
    })
    expect(nextStepInLevel(level, progress([t1!, t2!], ['fake-lesson-1']))).toMatchObject({
      kind: 'lesson',
      location: { number: 2 },
    })
  })

  it('does not send a student back to a lesson they skipped', () => {
    expect(nextStepInLevel(level, progress([t1!, t2!, t3!]))).toMatchObject({
      kind: 'task',
      location: { number: 4 },
    })
  })
})

describe('what comes next in the course', () => {
  const first = LEVELS.find((l) => l.tasks.length > 0)!

  it('starts at the first level that has tasks, with its opening lesson if it has one', () => {
    expect(firstTask()).toMatchObject({ level: { id: first.id }, number: 1 })
    expect(nextUp({})).toMatchObject({ level: { id: first.id }, number: 1 })
    const opening = first.lessons.find((lesson) => lesson.beforeTask === 1)
    expect(nextStep(progress([]))).toMatchObject(
      opening
        ? { kind: 'lesson', location: { lesson: { id: opening.id } } }
        : { kind: 'task', location: { number: 1 } },
    )
  })

  it('moves on to the next level once a level is finished', () => {
    const second = LEVELS.find((l) => l.id > first.id && l.tasks.length > 0)!
    expect(nextUp(solved(...first.tasks.map((t) => t.id)))).toMatchObject({
      level: { id: second.id },
      number: 1,
    })
  })

  it('has nothing left when every task is solved', () => {
    expect(nextUp(solved(...allTaskIds()))).toBeNull()
    expect(nextStep(progress(allTaskIds()))).toBeNull()
  })
})

describe('the step after a task (Next task and Skip task)', () => {
  const after = (id: string, lessons: string[] = []) => {
    const step = stepAfterTask(taskAt(id), progress([], lessons).lessons)
    return step && stepPath(step)
  }

  it('is the next task when no lesson comes before it', () => {
    expect(after('l1-names-prices')).toBe(taskAt('l1-stock').path)
  })

  it('is the lesson before the next task, until that lesson has been read', () => {
    expect(after('l1-light')).toBe(lessonAt('l1-lesson-as').path)
    expect(after('l1-light', ['l1-lesson-as'])).toBe(taskAt('l1-aliases').path)
  })

  it('crosses into the next level, starting with its opening lesson', () => {
    expect(after(taskIds(0).at(-1)!)).toBe(lessonAt('l1-lesson-select').path)
  })
})
