import { Link } from 'react-router'
import { useDocumentTitle } from '../app/useDocumentTitle'
import { useI18n } from '../i18n/context'

export function NotFoundPage() {
  const { t } = useI18n()
  useDocumentTitle(`${t('notFound.title')} · ${t('app.name')}`)

  return (
    <div>
      <h1>{t('notFound.title')}</h1>
      <p>{t('notFound.body')}</p>
      <Link to="/" className="tap-link">
        {t('notFound.back')}
      </Link>
    </div>
  )
}
