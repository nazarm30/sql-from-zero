import type { Character, CharacterId } from './types'

export const CHARACTERS: Record<CharacterId, Character> = {
  maya: {
    id: 'maya',
    name: { en: 'Maya Chen', uk: 'Мая Чен' },
    role: { en: 'Founder and CEO', uk: 'Засновниця і CEO' },
    initials: 'MC',
  },
  olena: {
    id: 'olena',
    name: { en: 'Olena Koval', uk: 'Олена Коваль' },
    role: { en: 'Senior data analyst, your mentor', uk: 'Старша аналітикиня даних, ваша менторка' },
    initials: 'OK',
  },
  leo: {
    id: 'leo',
    name: { en: 'Leo Martins', uk: 'Лео Мартінс' },
    role: { en: 'Marketing lead', uk: 'Керівник маркетингу' },
    initials: 'LM',
  },
  priya: {
    id: 'priya',
    name: { en: 'Priya Shah', uk: 'Прія Шах' },
    role: { en: 'Operations manager', uk: 'Операційна менеджерка' },
    initials: 'PS',
  },
}
