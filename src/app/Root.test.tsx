import { screen, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderAt } from '../test/render'

describe('moving between pages', () => {
  it('puts focus on the new page’s heading, so screen readers announce it', async () => {
    const { user } = renderAt('/')
    await screen.findByRole('heading', { level: 1 })
    expect(document.activeElement).toBe(document.body)

    await user.click(screen.getByRole('link', { name: 'See all levels' }))
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByRole('heading', { level: 1, name: 'Levels' }),
      ),
    )
  })
})
