import { useParams } from 'react-router'
import { findTask } from '../../course/levels'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { LevelNav } from '../levels/LevelNav'
import styles from './TaskPage.module.css'
import { TaskScreen } from './TaskScreen'

/** /levels/:level/tasks/:number */
export function TaskPage() {
  const params = useParams()
  const location = findTask(Number(params.level), Number(params.number))
  if (!location) return <NotFoundPage />
  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <LevelNav currentLevel={location.level.id} />
      </aside>
      {/* A new key gives every task a fresh screen: editor, hints and feedback all start over. */}
      <TaskScreen key={location.task.id} location={location} />
    </div>
  )
}
