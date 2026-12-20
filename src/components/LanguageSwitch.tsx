import { track } from '../analytics/track'
import { useI18n } from '../i18n/context'
import { LANGUAGE_LABELS, LANGUAGES } from '../i18n/languages'
import styles from './LanguageSwitch.module.css'

export function LanguageSwitch() {
  const { language, setLanguage, t } = useI18n()

  return (
    <fieldset className={styles.switch}>
      <legend className="visually-hidden">{t('language.label')}</legend>
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          className={styles.option}
          aria-pressed={code === language}
          onClick={() => {
            if (code !== language) track({ name: 'lang_switch', detail: code })
            setLanguage(code)
          }}
        >
          {LANGUAGE_LABELS[code]}
        </button>
      ))}
    </fieldset>
  )
}
