import type { TaskLocation } from '../../course/levels'
import { useI18n } from '../../i18n/context'
import { useProgress } from '../../progress/progress'
import { stepAfterTask, type NextStep } from '../../progress/stats'

/** The step after this task, as Next task and Skip task see it. */
export function useStepAfter(location: TaskLocation): NextStep | null {
  const { lessons } = useProgress()
  return stepAfterTask(location, lessons)
}

/** "Next task" or "Next lesson", depending on where the link goes. */
export function useNextLabel(step: NextStep | null) {
  const { t } = useI18n()
  return t(step?.kind === 'lesson' ? 'action.nextLesson' : 'action.next')
}
