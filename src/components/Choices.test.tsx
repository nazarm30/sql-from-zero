import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { I18nProvider } from '../i18n/I18nProvider'
import { Choices } from './Choices'

const renderChoices = (labels: Parameters<typeof Choices>[0]['labels']) =>
  render(
    <I18nProvider>
      <Choices labels={labels} picked={null} answer={0} onPick={() => {}} />
    </I18nProvider>,
  )

describe('answer buttons', () => {
  it('show numbers and dates alike, side by side', () => {
    renderChoices(['2026', '2026-04', '04'])
    const buttons = screen.getAllByRole('button')
    expect(buttons.map((b) => b.dataset.kind)).toEqual(['number', 'number', 'number'])
    expect(buttons[0]?.parentElement).toHaveAttribute('data-layout', 'grid')
  })

  it('keep SQL in code font, even when one option looks like a number', () => {
    renderChoices(['0', 'NULL', "'0'"])
    expect(screen.getAllByRole('button').map((b) => b.dataset.kind)).toEqual([
      'code',
      'code',
      'code',
    ])
  })

  it('show sentences as text', () => {
    renderChoices([{ en: 'One product', uk: 'Один товар' }, 'SELECT *'])
    expect(screen.getAllByRole('button').map((b) => b.dataset.kind)).toEqual(['text', 'code'])
  })
})
