import { useParams } from 'react-router'
import { BONUS, findTask } from '../../course/levels'
import { NotFoundPage } from '../../pages/NotFoundPage'
import { LevelNav } from '../levels/LevelNav'
import styles from './TaskPage.module.css'
import { TaskScreen } from './TaskScreen'

/** /levels/:level/tasks/:number and /bonus/tasks/:number */
export function TaskPage() {
  const params = useParams()
  const location = findTask(params.level ? Number(params.level) : BONUS.id, Number(params.number))
  // The bonus has one address of its own; /levels/9 isn't a page.
  if (!location || (params.level && location.level.bonus)) return <NotFoundPage />
  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <LevelNav current={location.level} />
      </aside>
      {/* A new key gives every task a fresh screen: editor, hints and feedback all start over. */}
      <TaskScreen key={location.task.id} location={location} />
    </div>
  )
}
