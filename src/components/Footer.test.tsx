import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderAt } from '../test/render'

describe('Footer', () => {
  it('shows the credit and the copyright notice in both languages', async () => {
    const { user } = renderAt('/privacy')
    const footer = await screen.findByRole('contentinfo')
    expect(within(footer).getByRole('link', { name: 'Nazarii Mamonov' })).toBeInTheDocument()
    expect(footer).toHaveTextContent('© 2026 Nazarii Mamonov. All rights reserved.')

    await user.click(screen.getByRole('button', { name: /укр|UA|UK/i }))
    expect(footer).toHaveTextContent('© 2026 Nazarii Mamonov. Усі права захищено.')
  })
})
