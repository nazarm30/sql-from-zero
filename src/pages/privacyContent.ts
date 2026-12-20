import type { Localized } from '../course/types'

/** The privacy page's text. Change the date in `updated` whenever the text changes. */

export interface PrivacySection {
  id: 'progress' | 'stats' | 'ga' | 'contact'
  title: Localized
  paragraphs: Localized[]
}

export const PRIVACY_UPDATED: Localized = {
  en: 'Last updated 20 December 2026',
  uk: 'Оновлено 20 грудня 2026 року',
}

export const PRIVACY_INTRO: Localized = {
  en: 'SQL from Zero is a free course made by Nazarii Mamonov. This page explains what the site records, why, and how you can change it.',
  uk: 'SQL from Zero — безкоштовний курс, який створив Назарій Мамонов. Тут пояснено, що записує сайт, навіщо і як це змінити.',
}

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    id: 'progress',
    title: { en: 'Your progress stays in your browser', uk: 'Ваш прогрес залишається у браузері' },
    paragraphs: [
      {
        en: "The tasks you solve, your drafts, the lessons you finish and your language are saved in this browser's storage, so you can pick up where you left off. They are not sent anywhere. Clearing this site's data in your browser removes them.",
        uk: 'Розв’язані завдання, чернетки, прочитані уроки та мова зберігаються в пам’яті цього браузера, щоб ви могли продовжити з того ж місця. Вони нікуди не надсилаються. Якщо очистити дані цього сайту в браузері, вони зникнуть.',
      },
    ],
  },
  {
    id: 'stats',
    title: { en: 'Anonymous course statistics', uk: 'Анонімна статистика курсу' },
    paragraphs: [
      {
        en: 'To improve the course and to show how many people learn with it, the site sends a short note to our statistics service, which runs on Cloudflare, when you do something in the course: open or finish a lesson, open or skip a task, check an answer, open a hint or the solution, or switch language.',
        uk: 'Щоб покращувати курс і показувати, скільки людей за ним навчається, сайт надсилає коротку нотатку нашому сервісу статистики (він працює на Cloudflare), коли ви щось робите в курсі: відкриваєте чи завершуєте урок, відкриваєте чи пропускаєте завдання, перевіряєте відповідь, відкриваєте підказку чи розв’язок або змінюєте мову.',
      },
      {
        en: "Each note says what happened, in which lesson or task, whether the answer was right, the site's language, whether you're on a phone or a computer, which website linked you here, and your country. Cloudflare works out the country from your connection; your IP address is not stored.",
        uk: 'У кожній нотатці є те, що сталося, у якому уроці чи завданні, чи була відповідь правильною, мова сайту, телефон це чи комп’ютер, з якого сайту ви прийшли, і ваша країна. Країну визначає Cloudflare за вашим з’єднанням; вашу IP-адресу не зберігаємо.',
      },
      {
        en: 'Notes from one visit share a random number made when the page opens. It is never saved, so visits can’t be linked to each other or to you. The service sets no cookies and never receives your name or email address.',
        uk: 'Нотатки з одного візиту мають спільне випадкове число, яке створюється під час відкриття сторінки. Воно ніде не зберігається, тому візити не можна пов’язати між собою чи з вами. Сервіс не встановлює файлів cookie і не отримує вашого імені чи електронної адреси.',
      },
      {
        en: 'The notes are kept for as long as the course runs. You can switch them off for this browser here:',
        uk: 'Нотатки зберігаються, доки працює курс. Ви можете вимкнути їх для цього браузера тут:',
      },
    ],
  },
  {
    id: 'ga',
    title: {
      en: 'Google Analytics, only if you allow it',
      uk: 'Google Analytics — лише з вашого дозволу',
    },
    paragraphs: [
      {
        en: 'If you allow it, the site also uses Google Analytics. It sets cookies to count visits and to see how people find the site: the pages you view, the site you came from, your device and approximate location. Google processes this data under its own privacy policy. We have switched off Google signals and ad personalisation, and the site shows no ads.',
        uk: 'Якщо ви дозволите, сайт також використовує Google Analytics. Він встановлює файли cookie, щоб рахувати візити й бачити, як люди знаходять сайт: які сторінки ви переглядаєте, з якого сайту прийшли, ваш пристрій і приблизне місцезнаходження. Google обробляє ці дані згідно зі своєю політикою конфіденційності. Ми вимкнули Google signals і персоналізацію реклами, а реклами на сайті немає.',
      },
      {
        en: 'Google Analytics keeps this data for 14 months, and a copy goes to the course’s own Google BigQuery project. Without your permission, Google Analytics doesn’t load at all.',
        uk: 'Google Analytics зберігає ці дані 14 місяців, а копія потрапляє до власного проєкту курсу в Google BigQuery. Без вашого дозволу Google Analytics узагалі не завантажується.',
      },
    ],
  },
  {
    id: 'contact',
    title: { en: 'Questions', uk: 'Запитання' },
    paragraphs: [
      {
        en: 'Questions about your data, or a request to delete something? Write to {email}.',
        uk: 'Маєте запитання щодо своїх даних або хочете щось видалити? Напишіть на {email}.',
      },
    ],
  },
]

export const GOOGLE_PRIVACY_URL = 'https://policies.google.com/privacy'
export const GOOGLE_PRIVACY_LINK: Localized = {
  en: 'Google’s privacy policy',
  uk: 'Політика конфіденційності Google',
}
