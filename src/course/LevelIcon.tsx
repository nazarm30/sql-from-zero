import type { ReactNode } from 'react'

/** One moment from the story for each level, drawn in the same line style (approved design); 9 is the bonus. */
const ICONS: Record<number, ReactNode> = {
  // Shop front
  0: (
    <>
      <path d="M4.5 4h15L21 9H3z" />
      <path d="M3 9a3 3 0 0 0 6 0a3 3 0 0 0 6 0a3 3 0 0 0 6 0" />
      <path d="M5 12v8h14v-8" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  // Open catalogue
  1: (
    <>
      <path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z" />
      <path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z" />
      <path d="M17 14v-3.5" />
      <path d="M17 10.5c0-1.4 1-2.5 2.5-2.5 0 1.4-1 2.5-2.5 2.5z" />
    </>
  ),
  // Customer and a filter
  2: (
    <>
      <circle cx="8.5" cy="8" r="3.5" />
      <path d="M2.5 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M14.5 4h7l-2.8 3.4V11l-1.4 1V7.4z" />
    </>
  ),
  // Parcel
  3: (
    <>
      <path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z" />
      <path d="M3 7.5l9 4.5 9-4.5" />
      <path d="M12 12v9" />
      <path d="M7.5 5.2l9 4.6" />
    </>
  ),
  // Calendar with a chart
  4: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18" />
      <path d="M8 3v4M16 3v4" />
      <path d="M8 18v-3M12 18v-5M16 18v-2" />
    </>
  ),
  // Pots in three sizes
  5: (
    <>
      <path d="M1.5 16h5l-.8 5H2.3z" />
      <path d="M8.5 13h6l-1 8h-4z" />
      <path d="M16.5 10h6l-1.2 11h-3.6z" />
      <path d="M4 16v-2" />
      <path d="M11.5 13v-3" />
      <path d="M19.5 10V6" />
      <path d="M19.5 7.5c0-1.4 1-2.5 2.5-2.5 0 1.4-1 2.5-2.5 2.5z" />
    </>
  ),
  // Two linked tables
  6: (
    <>
      <rect x="2" y="3" width="9" height="8" rx="1.5" />
      <path d="M2 6.5h9" />
      <rect x="13" y="13" width="9" height="8" rx="1.5" />
      <path d="M13 16.5h9" />
      <path d="M11 8h4.5a2 2 0 0 1 2 2v3" />
      <circle cx="11" cy="8" r="1" fill="currentColor" />
      <circle cx="17.5" cy="13" r="1" fill="currentColor" />
    </>
  ),
  // Market stall and online shop
  7: (
    <>
      <path d="M1.5 10l1.5-4h7l1.5 4z" />
      <path d="M1.5 10a2.5 2.5 0 0 0 5 0a2.5 2.5 0 0 0 5 0" />
      <path d="M3 12.5V20M10 12.5V20M1.5 20h10" />
      <rect x="13.5" y="6" width="9" height="7" rx="1" />
      <path d="M18 13v3.5M15.5 19.5h5" />
    </>
  ),
  // Plant in bloom
  8: (
    <>
      <path d="M7 15h10l-1.5 6h-7z" />
      <path d="M12 15V9" />
      <circle cx="12" cy="4.5" r="1.6" />
      <circle cx="14.2" cy="6.5" r="1.6" />
      <circle cx="12" cy="8.3" r="1.1" />
      <circle cx="9.8" cy="6.5" r="1.6" />
      <path d="M12 13c-2.2 0-3.6-1.2-4-3 2.2 0 3.6 1.2 4 3z" />
      <path d="M12 12.5c2.2 0 3.6-1.2 4-3-2.2 0-3.6 1.2-4 3z" />
    </>
  ),
  // A star for extra practice
  9: <path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" />,
}

/** A level's story icon. Takes the text colour, so its container decides the colour. */
export function LevelIcon({ level, size = 30 }: { level: number; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[level]}
    </svg>
  )
}
