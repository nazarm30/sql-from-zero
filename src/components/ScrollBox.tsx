import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * A box that scrolls when its content is too big for it (a wide table on a phone, say).
 * While it overflows, it can take keyboard focus, so it can be scrolled without a mouse,
 * and it's announced by the label of `labelledBy`. While everything fits, it stays out of
 * the tab order.
 */
export function ScrollBox({
  className,
  labelledBy,
  label,
  children,
}: {
  className?: string
  /** Name it after another element's text, or give the name directly. */
  labelledBy?: string
  label?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [overflows, setOverflows] = useState(false)

  useEffect(() => {
    const box = ref.current
    if (!box || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => {
      setOverflows(box.scrollWidth > box.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1)
    })
    observer.observe(box)
    if (box.firstElementChild) observer.observe(box.firstElementChild)
    return () => observer.disconnect()
  }, [])

  const name = labelledBy ? { 'aria-labelledby': labelledBy } : { 'aria-label': label }
  const focusable = overflows ? { tabIndex: 0, role: 'region', ...name } : {}
  return (
    <div ref={ref} className={className} {...focusable}>
      {children}
    </div>
  )
}
