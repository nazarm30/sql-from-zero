/**
 * English interface text. This is the source dictionary: every other
 * language must provide exactly the same keys (TypeScript enforces it).
 * Use {name} placeholders for values filled in at runtime.
 */
export const en = {
  'app.name': 'SQL from Zero',
  'app.tagline': 'Your first season at Fern & Fig',
  'app.skipToContent': 'Skip to content',

  'language.label': 'Language',

  'home.eyebrow': 'Free course · works in your browser',
  'home.title': 'Learn SQL from zero by working at a plant shop',
  'home.lead':
    "You've just joined Fern & Fig as its first data analyst. Maya, Leo and Priya have questions, and the answers are in the data. Every question you answer teaches you a piece of SQL.",
  'home.fact.levels': '9 levels',
  'home.fact.tasks': '140 tasks',
  'home.fact.languages': 'English and Ukrainian',
  'home.status.title': 'The course is being built',
  'home.status.body':
    "This is the foundation of the site, and the first levels open soon. There's nothing to install: every query runs right here in your browser.",

  'notFound.title': 'This page has wandered off',
  'notFound.body': "We couldn't find what you were looking for.",
  'notFound.back': 'Back to the start',

  'footer.madeBy': 'Made by {author}',
  'footer.dataNote': 'Practice data is fictional.',
} as const

export type MessageKey = keyof typeof en
export type Dictionary = Record<MessageKey, string>
