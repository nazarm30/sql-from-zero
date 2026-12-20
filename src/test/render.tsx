import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { routes } from '../app/routes'
import { EngineProvider } from '../engine/EngineProvider'
import { I18nProvider } from '../i18n/I18nProvider'
import { PROGRESS_KEY } from '../progress/progress'
import { createTestEngine } from './engine'

/** Saves progress as if these tasks had been solved earlier. */
export function solve(...taskIds: string[]) {
  const solved = Object.fromEntries(
    taskIds.map((id) => [id, { at: '2026-12-20T10:00:00.000Z', firstTry: true }]),
  )
  localStorage.setItem(PROGRESS_KEY, JSON.stringify({ solved, drafts: {} }))
}

/** Renders the whole app at a path, with the real engine running in-process. */
export function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <I18nProvider>
      <EngineProvider engine={createTestEngine()}>
        <RouterProvider router={router} />
      </EngineProvider>
    </I18nProvider>,
  )
  return { router, user: userEvent.setup() }
}

export const LEVEL1 = [
  'l1-names-prices',
  'l1-stock',
  'l1-aliases',
  'l1-fix-comma',
  'l1-margin',
  'l1-categories',
  'l1-predict-null',
  'l1-challenge-spring',
]
