import type { RouteObject } from 'react-router'
import { LoadingScreen } from '../components/LoadingScreen'
import { BonusPage } from '../features/levels/BonusPage'
import { LevelPage } from '../features/levels/LevelPage'
import { LevelsPage } from '../features/levels/LevelsPage'
import { HomePage } from '../pages/HomePage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { Layout } from './Layout'
import { Root } from './Root'

const pages: RouteObject[] = [
  {
    // Lessons take the whole screen, with their own header, as in the design.
    path: 'levels/:level/lessons/:number',
    lazy: () => import('../features/lesson/LessonPage').then((m) => ({ Component: m.LessonPage })),
    hydrateFallbackElement: <LoadingScreen />,
  },
  {
    element: <Layout />,
    // While a lazily loaded page arrives on the very first visit, show the shell around it.
    hydrateFallbackElement: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'levels', element: <LevelsPage /> },
      { path: 'levels/:level', element: <LevelPage /> },
      {
        path: 'levels/:level/tasks/:number',
        // Loaded only when needed, so the editor and SQL engine never slow down the home page.
        lazy: () => import('../features/task/TaskPage').then((m) => ({ Component: m.TaskPage })),
      },
      { path: 'bonus', element: <BonusPage /> },
      {
        path: 'bonus/tasks/:number',
        lazy: () => import('../features/task/TaskPage').then((m) => ({ Component: m.TaskPage })),
      },
      {
        path: 'privacy',
        lazy: () =>
          import('../features/privacy/PrivacyPage').then((m) => ({ Component: m.PrivacyPage })),
      },
      {
        // The owner's private dashboard; not linked from anywhere.
        path: 'stats',
        lazy: () => import('../features/stats/StatsPage').then((m) => ({ Component: m.StatsPage })),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]

export const routes: RouteObject[] = [{ element: <Root />, children: pages }]
