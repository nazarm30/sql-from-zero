import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { I18nProvider } from '../i18n/I18nProvider'
import { STORAGE_KEY } from '../i18n/languages'
import { routes } from './routes'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return render(
    <I18nProvider>
      <RouterProvider router={router} />
    </I18nProvider>,
  )
}

describe('app shell', () => {
  it('starts in English even when the browser prefers Ukrainian', () => {
    const languages = vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['uk-UA', 'uk'])
    renderAt('/')
    languages.mockRestore()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Learn SQL from zero by working at a plant shop',
    )
    expect(document.documentElement.lang).toBe('en')
  })

  it('switches to Ukrainian and remembers the choice', async () => {
    renderAt('/')
    await userEvent.click(screen.getByRole('button', { name: 'УКР' }))

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Вивчайте SQL з нуля, працюючи в магазині рослин',
    )
    expect(screen.getByRole('button', { name: 'УКР' })).toHaveAttribute('aria-pressed', 'true')
    expect(document.documentElement.lang).toBe('uk')
    expect(localStorage.getItem(STORAGE_KEY)).toBe('uk')
  })

  it('offers a skip link to the main content', () => {
    renderAt('/')
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main')
  })

  it('shows a friendly page for unknown addresses', () => {
    renderAt('/no-such-page')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'This page has wandered off',
    )
    expect(screen.getByRole('link', { name: 'Back to the start' })).toBeInTheDocument()
  })
})
