import { RichText } from '../../components/RichText'
import { SqlCode } from '../../components/SqlCode'
import { pick, type SyntaxGuide } from '../../course/types'
import { useI18n } from '../../i18n/context'
import styles from './SyntaxCard.module.css'

/**
 * How a new function or keyword is written: its general form, then what each part means
 * and whether it can be left out. Always shown before the example.
 */
export function SyntaxCard({ syntax }: { syntax: SyntaxGuide }) {
  const { language, t } = useI18n()
  const text = (value: string | { en: string; uk: string }) =>
    typeof value === 'string' ? value : pick(value, language)

  return (
    <section className={styles.card} aria-labelledby="syntax-title">
      <h2 id="syntax-title" className={styles.title}>
        {t('syntax.title')}
      </h2>
      <SqlCode sql={text(syntax.form)} className={styles.form} template />
      <dl className={styles.parts}>
        {syntax.parts.map((part, i) => (
          <div key={i} className={styles.part}>
            <dt>
              <code>{text(part.name)}</code>
              <span className={styles.need} data-optional={part.optional || undefined}>
                {t(part.optional ? 'syntax.optional' : 'syntax.required')}
              </span>
            </dt>
            <dd>
              <RichText text={pick(part.about, language)} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
