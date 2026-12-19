import { useParams } from 'react-router'
import { findTask } from '../../course/levels'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { TaskScreen } from './TaskScreen'

/** /levels/:level/tasks/:number */
export function TaskPage() {
  const params = useParams()
  const location = findTask(Number(params.level), Number(params.number))
  if (!location) return <NotFoundPage />
  // A new key gives every task a fresh screen: editor, hints and feedback all start over.
  return <TaskScreen key={location.task.id} location={location} />
}
