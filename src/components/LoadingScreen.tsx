import { useI18n } from '../i18n/context'

/** Shown for a moment while a page's code arrives on a first visit. */
export function LoadingScreen() {
  const { t } = useI18n()
  return (
    <output
      style={{
        display: 'block',
        margin: 0,
        padding: '48px 24px',
        textAlign: 'center',
        color: 'var(--color-muted)',
      }}
    >
      {t('app.loading')}
    </output>
  )
}
