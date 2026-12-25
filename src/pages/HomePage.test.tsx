import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderAt } from '../test/render'

describe('landing page', () => {
  it('shows a solved task from the course beside the headline', async () => {
    renderAt('/')
    const example = await screen.findByRole('figure', { name: 'An example task from the course' })
    expect(example).toHaveTextContent('Level 2 · Task 1 · Our Canadian customers')
    expect(example).toHaveTextContent('Leo Martins')
    expect(example).toHaveTextContent("WHERE country = 'Canada'")
    expect(example).toHaveTextContent('23 rows × 3 columns · showing the first 3')
    expect(within(example).getByRole('cell', { name: 'Calgary' })).toBeInTheDocument()
    expect(example).toHaveTextContent('Correct. Leo: “23 people already.')
  })

  it('says how it works in three steps, and how big the course is', async () => {
    renderAt('/')
    expect(await screen.findByText('9 levels · 140 tasks · no sign-up')).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Read a short lesson',
      'Answer a real question',
      "See right away if it's right",
    ])
  })

  it('is fully translated', async () => {
    const { user } = renderAt('/')
    await user.click(await screen.findByRole('button', { name: 'УКР' }))
    expect(screen.getByText('9 рівнів · 140 завдань · без реєстрації')).toBeInTheDocument()
    const example = screen.getByRole('figure', { name: 'Приклад завдання з курсу' })
    expect(example).toHaveTextContent('Рівень 2 · Завдання 1 · Наші клієнти з Канади')
    expect(example).toHaveTextContent('Правильно. Лео: «Уже 23 людини.')
    expect(screen.getAllByRole('link', { name: 'Почати курс' })).toHaveLength(2)
  })
})
