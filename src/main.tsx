import '@fontsource-variable/manrope'
import '@fontsource-variable/jetbrains-mono'
import './styles/tokens.css'
import './styles/global.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { startAnalytics } from './analytics/track'
import { routes } from './app/routes'
import { I18nProvider } from './i18n/I18nProvider'

startAnalytics()

const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL })

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root element in index.html')

createRoot(root).render(
  <StrictMode>
    <I18nProvider>
      <RouterProvider router={router} />
    </I18nProvider>
  </StrictMode>,
)
