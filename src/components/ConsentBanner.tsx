import { Link, useLocation } from 'react-router'
import { setConsent, useAnalyticsSettings } from '../analytics/settings'
import { onLiveSite } from '../analytics/track'
import { useI18n } from '../i18n/context'
import styles from './ConsentBanner.module.css'

/**
 * Asks once whether Google Analytics may be used. Shown only on the real site, until the
 * visitor answers; the privacy page lets them change their mind later.
 */
export function ConsentBanner() {
  const { t } = useI18n()
  const { consent } = useAnalyticsSettings()
  const { pathname } = useLocation()
  if (consent !== null || !onLiveSite() || pathname === '/stats') return null

  const [before, after] = t('consent.body').split('{privacy}')
  return (
    <section className={styles.banner} aria-label={t('consent.label')}>
      <div className={styles.text}>
        <strong className={styles.title}>{t('consent.title')}</strong>
        <p className={styles.body}>
          {before}
          <Link to="/privacy">{t('consent.privacyLink')}</Link>
          {after}
        </p>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.allow} onClick={() => setConsent('granted')}>
          {t('consent.allow')}
        </button>
        <button type="button" className={styles.deny} onClick={() => setConsent('denied')}>
          {t('consent.deny')}
        </button>
      </div>
    </section>
  )
}
