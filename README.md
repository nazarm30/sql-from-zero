# SQL from Zero

A free, story-driven SQL course for complete beginners. Students join Fern & Fig, a small
plant shop, as its first data analyst and learn SQL by answering the team's questions.
Every query runs in the browser, so there is nothing to install. English and Ukrainian.

## Status

| Step | What                                                              | State |
| ---- | ----------------------------------------------------------------- | ----- |
| 1    | Foundation: project, design tokens, languages, checks, publishing | Done  |
| 2    | Dataset: generator script and the Fern & Fig database             | Done  |
| 3    | Engine: running queries, checking answers, task screen            | Done  |
| 4    | Course structure: level map, progress, navigation                 | Done  |
| 5    | Step-by-step lessons                                              | Done  |
| 6    | Fix, Predict and Challenge tasks                                  | Done  |
| 7    | Content: 9 levels, 140 tasks, both languages                      | Done  |
| 8    | Launch polish: phones, accessibility, analytics, domain           | Done  |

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
  app/            routes and page layout
  components/     shared pieces: header, footer, language switch
  pages/          home and not-found pages
  features/task/  the task screen: SQL editor, results, feedback, table popup
  features/levels/ the level map, level pages, the levels sidebar and progress bars
  features/lesson/ Olena's step-by-step lessons: examples, row-by-row tables, quick checks
  course/         course content: levels, tasks, characters, table descriptions
  engine/         runs SQL in the browser and checks answers
  progress/       solved tasks and drafts, saved in the visitor's browser
  i18n/           interface text in English (en.ts) and Ukrainian (uk.ts)
  styles/         design tokens (colours, fonts, radii) and global styles
  analytics/      tracking, consent, and the event schema shared with worker/
  features/privacy/ the privacy page with both analytics switches
  features/stats/ the owner's private dashboard at /stats
  config.ts       site settings that aren't translated, including analytics ids
data/             the Fern & Fig practice database and the script that builds it
worker/           the course statistics service (Cloudflare Workers + D1)
```

### How a query runs

1. The task screen sends the student's SQL to a Web Worker (`src/engine/sql.worker.ts`), so a
   slow query can never freeze the page.
2. The worker runs it with [sql.js](https://sql.js.org) (SQLite compiled to WebAssembly) on a
   fresh copy of the database that holds only the tables this level has unlocked. Nothing a
   student types can change the data for the next run.
3. A query still running after 5 seconds is stopped by restarting the worker.
4. To check an answer, the reference solution runs the same way and `src/engine/checker.ts`
   compares the two results: number of columns and rows, values (numbers rounded to 2
   decimals), and, when a task asks for it, row order, column names or a keyword such as
   DISTINCT. Every outcome has a plain-language explanation in both languages.

The editor (CodeMirror) and the SQL engine load only on task pages, so the home page stays light.

### Pages

| Address             | Page                                                            |
| ------------------- | --------------------------------------------------------------- |
| `/`                 | Home: Start the course, or Continue where you left off          |
| `/levels`           | Level map: all nine levels, with progress and filters           |
| `/levels/1`         | A level: what it teaches, its tasks, Start / Continue / Review  |
| `/levels/1/tasks/3` | A task, with the levels beside it                               |
| `/privacy`          | What the site records, with switches for both kinds of tracking |
| `/stats`            | The owner's dashboard; unlocked with the `STATS_KEY` secret     |

Progress counts the tasks that exist today, so it never promises more than the site has.
Levels without tasks yet show "Coming soon".

### Course content

Levels live in `src/course/levels.ts`, tasks in `src/course/tasks/` and lessons in
`src/course/lessons/`. A task is a message
from a character, a reference solution, hints and a reply for when it's solved. Data values
stay in English in both languages, so each task has one solution; only the words around it
are translated. The tests run every reference solution against the real database and check
the table descriptions against it too, so content mistakes are caught before students see them.

Tasks come in four kinds, set by `kind`:

| Kind      | What the student does                                           | Checked by                                      |
| --------- | --------------------------------------------------------------- | ----------------------------------------------- |
| Write     | Writes a query that answers the message (the default)           | Comparing results with the reference solution   |
| Fix       | Repairs the broken query already in the editor                  | The same; tests make sure `broken` fails        |
| Predict   | Reads a query and picks an answer; every option explains itself | The chosen option; `verify` ties it to the data |
| Challenge | Writes a query with no hints; the solution opens after 3 tries  | Comparing results; always at the end of a level |

Solving the last task of a level shows a short "Level complete" card.

A task can carry a `tip`: a reminder shown right in the message, for something the student may
have forgotten by then. A Predict task with `queryHidden` shows no query, because its message
already holds every number; the query stays in the file so that `verify` can check them.

A lesson is a few steps placed right before the tasks that practise it (`beforeTask`). Each step
has Olena's explanation, and can have an SQL example and a quick check. A step that introduces a
function or keyword also has `syntax`: its general form, and for each part what it means and
whether it can be left out. It comes before the example; the tests refuse an example with a
function that hasn't been explained yet.

An example has a `lead` that says what it does, and either runs on the real data
(`show: 'live'`), so its result is always true, or comes with a small table that explains it.
Quick-check options can say why they are wrong. The tests run every example and check every
quick check.

An example can also have a `demo`, an animation of GROUP BY, JOIN, LEFT JOIN, UNION or UNION ALL
on a few real rows, checked against the data. `StagedDemo` is the frame they share. Animations
never start on their own: students press Play or step through the stages.

### Bonus practice

`src/course/tasks/bonus.ts` holds 30 extra tasks across every topic, shown at `/bonus`. It is
`BONUS` in `src/course/levels.ts`: shaped like a level so the same screens can show it, but not in
`LEVELS`. The course is nine levels and 140 tasks, and neither its progress nor finishing it
depends on the bonus. Each bonus task names the lesson that refreshes what it needs (`lesson`).
In the statistics its tasks carry `BONUS_PLACE` (9) in the `level` field, and finishing all 30 is a
`level_complete` with that number.

### Interface text

All interface text lives in `src/i18n/en.ts` and `src/i18n/uk.ts`. To add text, add the key
to `en.ts` first; TypeScript and the tests then refuse to pass until `uk.ts` has it too.
Text that depends on a number is an object with one form per plural category, because
Ukrainian needs four: 1 рядок, 2 рядки, 5 рядків, 1,5 рядка.

Every first visit starts in English, whatever the browser's language. Visitors switch with the
EN / УКР buttons and the site remembers their choice; a link with `?lang=uk` opens it in Ukrainian.

### Design

Colours, fonts and radii come from `src/styles/tokens.css`, which follows the approved
Greenhouse design. Body text uses Manrope rather than Plus Jakarta Sans from the mockups,
because Plus Jakarta Sans has no basic Cyrillic letters. Fonts are bundled with the site,
so no request goes to Google.

### Analytics

`src/analytics/track.ts` records what learners do and sends each event to two places:

- **Course statistics** (`worker/`): a Cloudflare Worker that saves events in a D1 database.
  No cookies, names, emails, IP addresses or browser IDs: events from one page load share a
  random number kept only in memory. Learners are counted with once-per-browser milestones
  (first lesson or task, first solve, each level, the whole course) worked out from the progress
  the site already keeps. On unless the visitor switches it off on the privacy page.
- **Google Analytics** (`G-VPLBN694EN`): loaded only after the visitor clicks Allow in the
  consent banner. Google signals and ad personalisation are off. It shares the event names
  below, with parameters `task_id`, `lesson_id`, `level`, `task_kind`, `detail`, `number` and
  `site_language`.

| Event                                       | When                                          |
| ------------------------------------------- | --------------------------------------------- |
| `session_start`                             | The site opens (detail: referrer or utm tag)  |
| `lesson_open`, `lesson_complete`            | A lesson opens / is read to its last step     |
| `task_open`, `task_skip`                    | A task opens / Skip task is clicked           |
| `task_check`                                | An answer is checked (detail: pass or reason) |
| `task_solved`                               | A task is solved for the first time           |
| `hint_open`, `solution_open`, `lang_switch` | As named                                      |
| `learner_start`, `first_solve`              | Once per browser                              |
| `level_complete`, `course_complete`         | Once per browser                              |

Finishing Level 8 counts as finishing the course (`FINAL_LEVEL` in `src/analytics/schema.ts`),
even when earlier levels are unsolved in that browser: they were most likely done on another
device.

Nothing is sent unless the site runs on a host in `ANALYTICS.hosts` (`src/config.ts`), so
development and tests never count, and nothing is sent from a browser that has unlocked `/stats`.

The service has its own checks: `cd worker && npm ci && npm run check`. To try it locally,
put `STATS_KEY="any key"` in `worker/.dev.vars`, run
`npx wrangler d1 migrations apply sfz-events --local` and `npx wrangler dev`, then build the
site with `VITE_ANALYTICS_ENDPOINT=http://localhost:8787 VITE_ANALYTICS_HOSTS=localhost`.

## Publishing

Every push runs the checks in `.github/workflows/ci.yml`. A push to `main` also builds and
publishes the site to GitHub Pages via `.github/workflows/deploy.yml`.

One-time setup on GitHub: **Settings › Pages › Build and deployment › Source: GitHub Actions**.

The statistics service deploys from `.github/workflows/worker.yml` whenever `worker/` changes on
`main`: it applies database migrations, deploys the Worker and sets its dashboard key. It needs
the repository secrets `CLOUDFLARE_API_TOKEN` (Workers Scripts: Edit, D1: Edit),
`CLOUDFLARE_ACCOUNT_ID` and `STATS_KEY`.

### Pages, previews and search

`site-files.ts` (a Vite plugin) adds what depends on the site's address, which the deploy
workflow passes in as `SITE_URL`:

- a folder with its own `index.html` for every level, lesson and task, titled after it, so each
  page answers with 200 and a useful title (GitHub Pages answers other addresses with
  `404.html`, a copy of the app, so they still open, but with a 404 status);
- task and lesson pages start loading their code at once (`modulepreload`);
- link-preview tags (`og:*`), `manifest.webmanifest`, `robots.txt` and `sitemap.xml`.

The icons and `public/og-image.png` are drawn by `scripts/social_images.py`.

### The domain

The site lives at `sqlfromzero.com`, bought from Cloudflare, which also hosts its DNS:

- four `A` records for `@` with GitHub Pages' addresses and a `CNAME` for `www` pointing to
  `nazarm30.github.io`, all **DNS only** (GitHub issues the HTTPS certificate);
- a `TXT` record that proves to GitHub who owns the domain. Keep it.

The domain is set in **Settings › Pages**, with **Enforce HTTPS** on. Nothing else names it: each
deploy asks GitHub for the address (`SITE_URL`), and links, previews, the sitemap and the host
analytics counts follow it. To move again, also add the new origin to `ALLOWED_ORIGINS` in
`worker/wrangler.jsonc` first, then change the domain in the settings and run the Deploy workflow.

## Accessibility

Checked with axe-core on every page type and state in both languages, and with Lighthouse
(100 for accessibility). Keyboard users can do everything: a skip link, focus moved to the
new page's heading after navigation, and in the editor Tab indents while Esc then Tab moves
on (the editor says so to screen readers, and on screen while it has focus). Tables that
scroll can be scrolled from the keyboard. Animations respect reduced motion.

## Copyright

© 2026 Nazarii Mamonov. All rights reserved.

Third-party libraries and fonts used by the site stay under their own licences.
