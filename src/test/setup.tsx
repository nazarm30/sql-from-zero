import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { useImperativeHandle, useState } from 'react'
import { afterEach, vi } from 'vitest'
import { resetGa } from '../analytics/ga'
import { resetSettingsCache } from '../analytics/settings'
import { resetTracking } from '../analytics/track'
import type { SqlEditorProps } from '../features/task/SqlEditor'

afterEach(() => {
  cleanup()
  localStorage.clear()
  resetSettingsCache()
  resetTracking()
  resetGa()
})

// CodeMirror measures text layout, which jsdom can't do, so every test uses a plain textarea
// with the same props. The real editor is checked in a real browser.
vi.mock('../features/task/SqlEditor', () => ({
  SqlEditor: function FakeEditor({ initialValue, label, onChange, ref }: SqlEditorProps) {
    const [value, setValue] = useState(initialValue)
    const set = (next: string) => {
      setValue(next)
      onChange(next)
    }
    useImperativeHandle(ref, () => ({
      insert: (text: string) => set(`${value}${text}`),
      setValue: set,
      focus: () => {},
    }))
    return <textarea aria-label={label} value={value} onChange={(e) => set(e.target.value)} />
  },
}))
