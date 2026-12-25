import { Link } from 'react-router'
import { SITE } from '../config'
import { useI18n } from '../i18n/context'
import styles from './Footer.module.css'

export function Footer() {
  const { t } = useI18n()
  const [before, after] = t('footer.madeBy').split('{author}')

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>
          {before}
          <a href={SITE.author.url}>{SITE.author.name}</a>
          {after}
        </span>
        <span className={styles.links}>
          <span>{t('footer.dataNote')}</span>
          <Link to="/privacy">{t('footer.privacy')}</Link>
        </span>
        <span className={styles.copyright}>
          {t('footer.copyright', { author: SITE.author.name })}
        </span>
      </div>
    </footer>
  )
}
