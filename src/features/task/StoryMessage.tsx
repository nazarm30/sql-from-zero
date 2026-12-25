import { RichText } from '../../components/RichText'
import { CHARACTERS } from '../../course/characters'
import { pick, type CharacterId, type Localized } from '../../course/types'
import { useI18n } from '../../i18n/context'
import styles from './StoryMessage.module.css'

/** The character's chat message that opens every task. */
export function StoryMessage({
  from,
  message,
  tip,
}: {
  from: CharacterId
  message: Localized
  tip?: Localized
}) {
  const { language, t } = useI18n()
  const character = CHARACTERS[from]
  const name = pick(character.name, language)

  return (
    <section
      className={styles.message}
      data-character={from}
      aria-label={t('task.messageFrom', { name })}
    >
      <span className={styles.avatar} aria-hidden="true">
        {character.initials}
      </span>
      <div className={styles.bubble}>
        <p className={styles.meta}>
          <strong>{name}</strong>{' '}
          <span className={styles.role}>{pick(character.role, language)}</span>
        </p>
        <p className={styles.text}>
          <RichText text={pick(message, language)} />
        </p>
        {tip && (
          <p className={styles.tip}>
            <strong>{t('task.tip')}</strong> <RichText text={pick(tip, language)} />
          </p>
        )}
      </div>
    </section>
  )
}
