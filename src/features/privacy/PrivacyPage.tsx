import { Fragment } from 'react'
import { setConsent, setStatsOff, useAnalyticsSettings } from '../../analytics/settings'
import { useDocumentTitle } from '../../app/useDocumentTitle'
import { SITE } from '../../config'
import { pick } from '../../course/types'
import { useI18n } from '../../i18n/context'
import {
  GOOGLE_PRIVACY_LINK,
  GOOGLE_PRIVACY_URL,
  PRIVACY_INTRO,
  PRIVACY_SECTIONS,
  PRIVACY_UPDATED,
} from '../../pages/privacyContent'
import styles from './PrivacyPage.module.css'

/** /privacy: what the site records, and switches for both kinds of analytics. */
export function PrivacyPage() {
  const { language, t } = useI18n()
  const { consent, statsOff, ownerKey } = useAnalyticsSettings()
  useDocumentTitle(`${t('privacy.title')} · ${t('app.name')}`)

  function withEmail(text: string) {
    const [before, after] = text.split('{email}')
    if (after === undefined) return text
    return (
      <>
        {before}
        <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
        {after}
      </>
    )
  }

  return (
    <article className={styles.page}>
      <h1 className={styles.title}>{t('privacy.title')}</h1>
      <p className={styles.updated}>{pick(PRIVACY_UPDATED, language)}</p>
      <p className={styles.lead}>{pick(PRIVACY_INTRO, language)}</p>
      {ownerKey && <p className={styles.note}>{t('privacy.owner')}</p>}

      {PRIVACY_SECTIONS.map((section) => (
        <section key={section.id} className={styles.section} aria-labelledby={section.id}>
          <h2 id={section.id} className={styles.heading}>
            {pick(section.title, language)}
          </h2>
          {section.paragraphs.map((paragraph, i) => (
            <Fragment key={i}>
              <p>{withEmail(pick(paragraph, language))}</p>
            </Fragment>
          ))}

          {section.id === 'stats' && (
            <div className={styles.control}>
              <span>{statsOff ? t('privacy.stats.off') : t('privacy.stats.on')}</span>
              <button
                type="button"
                className={styles.button}
                onClick={() => setStatsOff(!statsOff)}
              >
                {statsOff ? t('privacy.stats.turnOn') : t('privacy.stats.turnOff')}
              </button>
            </div>
          )}

          {section.id === 'ga' && (
            <>
              <p>
                <a href={GOOGLE_PRIVACY_URL} className="tap-link">
                  {pick(GOOGLE_PRIVACY_LINK, language)}
                </a>
              </p>
              <div className={styles.control}>
                <span>
                  {consent === 'granted'
                    ? t('privacy.ga.granted')
                    : consent === 'denied'
                      ? t('privacy.ga.denied')
                      : t('privacy.ga.unset')}
                </span>
                {consent === 'granted' ? (
                  <button
                    type="button"
                    className={styles.button}
                    onClick={() => setConsent('denied')}
                  >
                    {t('privacy.ga.deny')}
                  </button>
                ) : (
                  <button
                    type="button"
                    className={styles.button}
                    onClick={() => setConsent('granted')}
                  >
                    {t('privacy.ga.allow')}
                  </button>
                )}
              </div>
            </>
          )}
        </section>
      ))}
    </article>
  )
}
