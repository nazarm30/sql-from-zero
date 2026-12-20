import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { findTask, taskPath } from '../../course/levels'
import { stepPath, type NextStep } from '../../progress/stats'

/**
 * A link to the step after a task. When that is a lesson, closing the lesson leads on to
 * the task it teaches, since the student was heading there anyway.
 */
export function StepAfterLink({
  step,
  className,
  onClick,
  children,
}: {
  step: NextStep
  className?: string
  onClick?: () => void
  children: ReactNode
}) {
  const state =
    step.kind === 'lesson'
      ? (() => {
          const task = findTask(step.location.level.id, step.location.lesson.beforeTask)
          return task ? { returnTo: taskPath(task) } : undefined
        })()
      : undefined
  return (
    <Link to={stepPath(step)} state={state} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}
