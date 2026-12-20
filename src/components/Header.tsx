import { Link } from 'react-router'
import { useI18n } from '../i18n/context'
import { LanguageSwitch } from './LanguageSwitch'
import { Logo } from './Logo'
import { ProgressMeter } from './ProgressMeter'
import styles from './Header.module.css'

export function Header() {
  const { t } = useI18n()

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <Logo />
          <span className={styles.names}>
            <strong className={styles.name}>{t('app.name')}</strong>
            <span className={styles.tagline}>{t('app.tagline')}</span>
          </span>
        </Link>
        <div className={styles.tools}>
          <ProgressMeter />
          <LanguageSwitch />
        </div>
      </div>
    </header>
  )
}
