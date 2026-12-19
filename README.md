# SQL from Zero

A free, story-driven SQL course for complete beginners. Students join Fern & Fig, a small
plant shop, as its first data analyst and learn SQL by answering the team's questions.
Every query runs in the browser, so there is nothing to install. English and Ukrainian.

## Status

| Step | What                                                              | State |
| ---- | ----------------------------------------------------------------- | ----- |
| 1    | Foundation: project, design tokens, languages, checks, publishing | Done  |
| 2    | Dataset: generator script and the Fern & Fig database             | Done  |
| 3    | Engine: running queries, checking answers, task screen            | Next  |
| 4    | Course structure: level map, progress, navigation                 |       |
| 5    | Step-by-step lessons                                              |       |
| 6    | Fix, Predict and Challenge tasks                                  |       |
| 7    | Content: 9 levels, 140 tasks, both languages                      |       |
| 8    | Launch polish: phones, accessibility, analytics, domain           |       |

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm ci          # install exactly the versions in package-lock.json
npm run dev     # start a local site that reloads as you edit
```

| Command              | What it does                                             |
| -------------------- | -------------------------------------------------------- |
| `npm run dev`        | Local development site                                   |
| `npm run build`      | Production build into `dist/`                            |
| `npm run preview`    | Serve the production build locally                       |
| `npm run check`      | Everything CI runs: formatting, lint, types, tests, data |
| `npm run test:watch` | Re-run tests as files change                             |
| `npm run format`     | Fix formatting                                           |
| `npm run data:build` | Rebuild the practice database (needs Python 3)           |

## How it's organised

```
src/
  app/          routes and page layout
  components/   shared pieces: header, footer, language switch
  pages/        one file per page
  i18n/         interface text in English (en.ts) and Ukrainian (uk.ts)
  styles/       design tokens (colours, fonts, radii) and global styles
  config.ts     site settings that aren't translated
data/           the Fern & Fig practice database and the script that builds it
```

### Interface text

All interface text lives in `src/i18n/en.ts` and `src/i18n/uk.ts`. To add text, add the key
to `en.ts` first; TypeScript and the tests then refuse to pass until `uk.ts` has it too. Course
content (lessons and tasks) will get its own files in step 7.

Every first visit starts in English, whatever the browser's language. Visitors switch with the
EN / УКР buttons and the site remembers their choice; a link with `?lang=uk` opens it in Ukrainian.

### Design

Colours, fonts and radii come from `src/styles/tokens.css`, which follows the approved
Greenhouse design. Body text uses Manrope rather than Plus Jakarta Sans from the mockups,
because Plus Jakarta Sans has no basic Cyrillic letters. Fonts are bundled with the site,
so no request goes to Google.

## Publishing

Every push runs the checks in `.github/workflows/ci.yml`. A push to `main` also builds and
publishes the site to GitHub Pages via `.github/workflows/deploy.yml`.

One-time setup on GitHub: **Settings › Pages › Build and deployment › Source: GitHub Actions**.

GitHub Pages answers unknown addresses with `404.html`; the build makes that a copy of the app,
so links such as `/levels/2` open correctly.
