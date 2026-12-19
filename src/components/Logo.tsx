import styles from './Logo.module.css'

/** The leaf mark. Decorative: the site name always sits next to it. */
export function Logo() {
  return (
    <span className={styles.mark} aria-hidden="true">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z" />
        <path d="M5 19l8-8" />
      </svg>
    </span>
  )
}
