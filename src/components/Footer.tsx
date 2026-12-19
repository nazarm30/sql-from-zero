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
        <span>{t('footer.dataNote')}</span>
      </div>
    </footer>
  )
}
