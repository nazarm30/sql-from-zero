import type { ReactNode } from 'react'
import { Outlet } from 'react-router'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { useI18n } from '../i18n/context'
import styles from './Layout.module.css'

/** The site's frame. Routes render inside it; a page outside the route tree can pass children. */
export function Layout({ children }: { children?: ReactNode }) {
  const { t } = useI18n()

  return (
    <div className={styles.shell}>
      <a href="#main" className={styles.skip}>
        {t('app.skipToContent')}
      </a>
      <Header />
      <main id="main" className={styles.main} tabIndex={-1}>
        {children ?? <Outlet />}
      </main>
      <Footer />
    </div>
  )
}
