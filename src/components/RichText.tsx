import { Fragment } from 'react'

/** Shows text with `backticks` as inline code. Never renders HTML, so it is always safe. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/`([^`]+)`/)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <code key={i}>{part}</code> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  )
}
