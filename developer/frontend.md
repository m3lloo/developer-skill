# Frontend: Hallmark plus additions

> Part of the `developer` skill. Read this file for any user-facing frontend work: a
> website, landing page, web app, dashboard, admin panel, internal tool, or a single
> component. It works in **any stack** (static HTML/CSS, React, Next.js, Vue, Svelte,
> Astro, Angular, Solid, Tailwind, or whatever the project already uses).
> Honour the `## Developer overrides` section of `.developer/project.md` (rules the developer waived).

**Hallmark is the one design engine.** It is bundled in the `design-engine/` folder next to this
file (MIT licence in `design-engine/LICENSE`, source github.com/Nutlope/hallmark v2.0.0), so
nobody needs to download the repo. There is no second design workflow: the look, layout,
theme, imagery, and quality gates all come from Hallmark. This file only adds the things
Hallmark does not cover (below).

## 1. How to use Hallmark

- **New page, screen, or component with no existing design:** read `design-engine/SKILL.md` and
  follow its flow (pre-flight, ask once, shape, direction, build, sweep). Inside its files,
  `<skill-dir>` means the `design-engine/` folder.
- **Any surface:** it has its own branches for a single component and for app screens
  (dashboards, admin, settings, tools), see `design-engine/references/flow.md`. It builds in the
  project's own framework and tokens.
- **A locked system wins:** if the project has `design.md` or `DESIGN.md` at its root,
  that overrides Hallmark's deal.
- **Existing designs are never restyled** unless the user names Hallmark (`redesign <path>`
  or `audit <path>`; read `design-engine/references/redesign.md` first). Any other change to an
  existing design is done as asked, in the project's own system.
- **Real brands:** follow `design-engine/references/brand-truth.md`; never theme a real brand
  from memory.
- Hallmark asks its four questions once. Merge them with any other question, and skip them
  when the prompt already answers them.

**Where Hallmark and this skill meet**
- Hallmark's Floor beats any other style preference. Its "none of it waivable" binds the AI: only
  the developer's explicit waiver of a specific rule overrides it (`SKILL.md`, "These rules are
  mandatory"), recorded as usual.
- `SKILL.md` wins on git, commits, versioning, docs, tests, and cleanup. The one exception
  to the "few comments" rule is the stamp lines Hallmark requires at the top of the CSS.
- Keep Hallmark's generated cache out of git: add `.hallmark/preflight.json`,
  `.hallmark/log.json`, and render screenshots to `.gitignore`. Keep
  `.hallmark/brand-spec.md` and `design.md`.

**Tooling (optional, never a blocker)**
- Its scripts (`theme.mjs`, `sloplint.mjs`, `capture.mjs`) need Node 22+. The ones that open
  a browser (`sloplint.mjs --render`, `capture.mjs`, `picture.mjs`) now run on **Playwright**
  (preferred) through `design-engine/scripts/browser.mjs`, so no system Chrome is needed. Setup:
  `npm i -D playwright` and `npx playwright install chromium` (the same Playwright used for
  the README screenshot). They fall back to puppeteer-core or puppeteer if Playwright is
  absent, and `CHROME_PATH` still points them at a specific browser. Without any of these,
  follow the rules by hand (`theme.mjs` has a manual fallback in
  `references/themes/index.json`) and say which checks did not run.
- Never add an image-generation service. Use real photos, screenshots of the real product,
  and Hallmark's photo library only.
- Do not run `scripts/install.mjs` or `scripts/install-hook.mjs` (they edit the user's
  Claude settings) unless the user asks.

## 2. Additions (apply on top of Hallmark, every surface)

### Animation

Use **Motion (motion.dev)** and **Anime.js** for JS animation, following `interaction.md`
("Animation libraries"). Plain CSS first for hover, focus, and toggles. Hallmark's motion
rules still hold (`transform` and `opacity` only, reduced-motion fallback, visible by default).

### Smart search

Wherever the system has a search bar, build it as a **smart search**, not a plain text match:
- Debounced as-you-type results (about 200-300 ms), cancelling stale requests.
- Typo-tolerant and partial matching, ranked by relevance, across several fields (name, id,
  tags, description); highlight the matched text.
- Instant suggestions or recent searches, a clear (x) button, `/` or Ctrl/Cmd+K to focus.
- Full keyboard use: arrows move through results, Enter opens, Esc closes.
- Clear states: loading, no results (with a way out), and error. Keep the query in the URL
  so results are shareable and survive refresh.
- Large data: search server-side (or with an index) with pagination, never filter 10,000
  rows in the browser.

### Pagination, filters, sorting

Add them wherever a list or table can grow:
- Paginate (page numbers, or "load more"/infinite scroll when it suits the content) with a
  page size choice and a total count. Never render an unbounded list.
- Filters where users need them: status, category, date range, owner, tags, price. Show
  active filters as removable chips and a "Clear all". Offer sorting on useful columns.
- Search, filters, sort, and page work together and live in the URL; changing a filter
  resets to page 1. Keep scroll position and selection sensible on return.
- Don't add controls a small, fixed list doesn't need.

### Custom controls, not the browser's defaults

Build these in the project's design system so they look and behave the same in every browser:
- **Select / dropdown, combobox, multi-select, menu** (custom, searchable when long)
- **Date picker, date-range picker, time picker** (custom calendar popover)
- **Checkbox, radio, switch, slider, file upload, tooltip, popover, modal, toast**
- **Scrollbars:** styled to match the theme, thin and unobtrusive, in scrollable panels,
  lists, tables, and the page itself (`scrollbar-width`, `scrollbar-color`, and
  `::-webkit-scrollbar` for WebKit). Keep native scrolling, momentum, and wheel/keyboard
  behaviour; never replace it with JS scroll-jacking, and keep the thumb easy to grab.

Custom must not mean less accessible. Each control keeps full keyboard support, correct
ARIA roles and states (`combobox`, `listbox`, `dialog`, `aria-expanded`,
`aria-activedescendant`), focus management (trap in modals, return focus on close), visible
focus rings, screen-reader labels, and touch-friendly targets (44px). Prefer a proven
headless/accessible primitive the project already uses or that fits its stack (Radix, React
Aria, Headless UI, Ark UI, Melt UI, Bits UI, Angular CDK, or similar) over hand-rolling,
then style it. Use a native control only where it is clearly better (for example a mobile
date or select picker) and the project chooses it.

### Mobile responsiveness (with Hallmark)

Every page and screen must work on a phone as well as on a desktop; phone is a first-class
target. Hallmark already holds the rules: read `design-engine/references/responsive.md`
(breakpoints, fluid versus discrete, units and safe areas, tables, images, languages) and
`design-engine/references/craft.md` § 9 (phone UI sizing), and let `sloplint --render` check the
mechanical half at 320, 375, 414, 768, 1024, 1280, 1440, and 1920. Look at the screenshots
by eye too. On top of Hallmark:

- **Design mobile first;** no desktop-only or hover-only interactions; gestures always have a
  visible button alternative.
- **Check at least** 320, 390, 768, 1024, and 1440, plus landscape on phones. Nothing scrolls
  sideways, overlaps, or is cut off. State which sizes you verified.
- **Touch:** targets at least 44x44px with space between them; inputs at least 16px so iOS
  doesn't zoom; never block user zoom.
- **Navigation:** collapse to a menu or bottom bar under the layout breakpoint, keep two or
  three key links visible, and keep primary actions reachable by thumb.
- **Forms:** single column, right `type`, `inputmode`, and `autocomplete`, labels always
  visible, errors under their field, submit button not hidden by the on-screen keyboard.
- **Tables and data:** restack rows as labelled cards or pin the first column with scroll
  inside the table only; filters and bulk actions move into a sheet or drawer.
- **Overlays:** modals become full-screen or bottom sheets with a clear close; toasts don't
  cover the primary action.
- **Performance on phones:** test with CPU and network throttling (slow 4G); keep bundles and
  images small; respect `prefers-reduced-motion` and data-saving hints.
- **Test it for real:** add phone profiles to the Playwright e2e suite and the README
  screenshots (`testing.md`; ask before installing), and ask the user to try a real phone for
  touch, keyboard, and safe-area behaviour.
- **Installable or offline apps (PWA)** are optional: add a manifest, icons, and the offline
  page only if the user wants it.

### Icons: Lucide

**If the project already uses an icon set, keep it** and apply the rules below to it. Otherwise use
**Lucide** (lucide.dev) for every UI icon. Never use emoji, mixed icon sets, or hand-drawn SVGs.
- Packages by stack: `lucide-react`, `lucide-vue-next`, `lucide-svelte`, `lucide-solid`,
  `@lucide/astro`, `lucide-angular`, or `lucide` / `lucide-static` for plain HTML. Import
  only the icons used (tree-shaken), never the whole set. Ask before installing (see `SKILL.md`).
- One size scale (16, 20, 24 px), one stroke width across the app, `currentColor` so icons
  follow the text colour.
- Decorative icons get `aria-hidden="true"`; an icon-only button gets an accessible name
  (`aria-label` or visible-hidden text) and a tooltip.
- Pick the icon that matches the meaning and use the same icon for the same action everywhere
  (one "delete", one "edit", one "add").
- Brand logos are not UI icons: use the brand's official SVG and keep its colours.
- Where Hallmark's themes name an icon treatment, follow the theme's look (weight, colour) but
  keep the project's one icon set as the source.

### System states and pages (include what the system needs)

Build these as part of the feature, in the same design system, not as an afterthought.

**Empty states.** Every list, table, search result, dashboard widget, inbox, and folder has one:
- Types: first use (nothing yet), no results (search or filters), cleared/done, no permission,
  and error. Each says what is happening and offers the next step.
- Anatomy: a Lucide icon or a simple illustration, a short headline, one line of help, and a
  primary action ("Create your first project", "Clear filters"). No blame, no jokes on errors.
- No-results states keep the query and filters visible and offer to clear them.

**Offline page and connection handling.**
- Detect connection loss (`navigator.onLine` plus `online`/`offline` events, and failed
  requests) and show a non-blocking banner or toast ("You're offline. Changes will sync when
  you're back."); remove it when the connection returns.
- A web app or PWA ships an `offline.html` fallback served by a service worker when a page
  can't load, with a Retry button and any cached content that is still useful.
- Queue writes and retry with backoff where the product allows; never lose what the user typed.

**Error and status pages** (branded, helpful, accessible, with a way home or back):
- **404 Not found:** says the page doesn't exist, offers search or the main links.
- **403 Forbidden:** says what happened and offers request access. **401 / session expired:**
  redirect to sign in, keep the user's place, and say why they were signed out.
- **500 / error boundary:** says something broke on our side, offers retry and a way to report,
  shows a reference id, never a stack trace.
- **429 Rate limited, 503 Maintenance:** says when to try again.
- Return the real HTTP status code (never a "soft 404" with status 200), and keep the page
  lightweight.

**Loading: skeletons, never "Loading…".** Every place that waits for data (pages, lists,
tables, cards, charts, dashboards, detail views, images, search results) shows a skeleton that
matches the final layout, so nothing jumps when the content arrives.
- Never a full-page or section spinner, and never the text "Loading…". Don't add a loading
  state without its skeleton.
- Build one reusable skeleton per component shape (card, row, table, avatar, text lines) and
  use it everywhere; see `interaction.md` for the markup and timing.
- The only spinner allowed is a small busy indicator inside a button or field that is
  submitting (Hallmark's rule). Use a progress bar when the percentage is known.
- Optimistic updates with undo and toasts for small results (see `interaction.md`).

**Success feedback.** A **toast** is the default for a finished action (saved, created, updated,
copied, toggled, deleted), so routine work is never interrupted. A delete gets the confirm dialog
first and, where it can be reversed, an Undo in the toast. Show a **success dialog** only for a
major action the user would stop to check: paid, sent, submitted, published, imported, or a long
task done. For those:
- Open it **only after the action has really completed**: the server confirmed it, the data is
  saved, and the screen's state (lists, counts, caches) is already updated behind the dialog.
  Never show it optimistically, and on failure show the error state instead.
- Content: a check mark, a headline naming what was done ("Invoice sent"), one line with the
  real result (name, count, where to find it), and a primary action (View it, Done) plus an
  optional secondary action (Create another).
- Accessible: `role="dialog"` with `aria-modal`, focus moves in and returns on close, Esc and
  the close button work, and it announces itself to screen readers. Phones get a bottom
  sheet or a centered card that fits at 320px.
- Animate it with **Motion** (dialog enter and exit) and **Anime.js** (check mark draw and a
  short stagger of the text), following `interaction.md`. Respect reduced motion.
- Use the project's one dialog component for all of them.

**Additional UI patterns (run this checklist on every feature).** Each screen or feature
with the matching situation gets the matching pattern, in the same design system:
- waits for data: **skeleton** · finished action: **toast** (major: **success dialog**) · no data: **empty state**
- a failure: **error state with retry** · destructive action: **confirm dialog** naming the item
- submitting: **busy button, disabled while it runs**
- form: **inline validation** and unsaved-changes warning · long task: **progress** with a
  known total · lost connection: **offline banner** · unknown route: **404 page**

When you find another UI pattern the project needs, record it in `.developer/project.md`
(`SKILL.md`, "Project adaptations"), never in this file.

**Other components to include when the system needs them** (skip the ones it doesn't):
- **Navigation:** responsive nav with a mobile menu, breadcrumbs, tabs, a command palette
  (Ctrl/Cmd+K), a sidebar with a collapsed state, back-to-top on long pages.
- **Data:** sortable tables with sticky header, row actions, bulk select and bulk actions,
  column visibility, density, export; cards or list view toggle; pagination as above.
- **Forms:** inline validation with clear messages under each field, required markers, input
  masks, password show/hide and strength, autosave or an unsaved-changes warning, a stepper or
  wizard for long flows, file upload with progress and previews, loading submit buttons.
- **Overlays:** modal and drawer with focus trap, confirm dialogs for destructive actions
  (name what will be deleted), popovers, tooltips, dropdown menus.
- **Feedback:** toasts, inline alerts and banners, badges and status chips, progress and
  stepper indicators, a notification centre where the product has notifications.
- **Account and trust:** login, sign up, forgot and reset password, email verification,
  profile and settings, session timeout notice, onboarding or first-run guide, a help or
  feedback entry, cookie consent only where the law and the product need it.
- **Appearance:** light and dark mode (follow the system, allow a toggle), reduced-motion
  support, language switcher where the product is multilingual, print styles for reports,
  a favicon and share image, and `404`/`offline` pages themed to match.
- **Safety nets:** undo for destructive actions, confirmation before data loss, copy-to-
  clipboard feedback, and sensible limits (max upload size, max items) with clear messages.

### Universal rules

- **Equal left and right content edges;** nothing out to one side, no sideways scroll.
- **Every visual renders,** never an empty box, at 1440, 1024, 768, and 390 (and 320 for overflow).
- **No invented content:** no made-up metrics, reviews, quotes, customers, or logos. Show
  real material or a clearly marked stand-in.
- **Addresses and contacts:** street and district only (no house number, postcode, or
  coordinates), no register or VAT numbers, no phone in a real format, contacts on `.example`.
- **Buttons say a verb and an object;** headings name a thing, not a slogan.
- **Hover and press feedback** on every button, link, and clickable card.
- **Keyboard and accessibility:** every control named, alt text on images, visible labels,
  headings one level at a time, a skip link, visible focus.
- **Tap targets 44px** on touch; one column on phones; nothing overlapping or cut off.
- **One system:** one button pair, one card style, one radius scale, one heading scale.
- **Fast:** compress images, set image sizes, avoid layout shift.
- **Never:** scroll-jacking, parallax on text, random blinking, copying another site's
  code, copy, pictures, or signature effect, or a drawn look-alike of a real logo.

### README screenshot

The README screenshot rule in `docs.md` still applies, using Playwright.
