# Third-party notices

This repository bundles two open-source skills. Both are MIT-licensed, and their licence
files are kept inside their folders. Thank you to their authors.

## design-engine/ (Hallmark)

- Folder: `developer/design-engine/`
- Source: https://github.com/Nutlope/hallmark (version 2.0.0)
- Licence: MIT, Copyright (c) 2026 Hallmark contributors (`developer/design-engine/LICENSE`)
- Changes made in this repository:
  - folder renamed from `hallmark` to `design-engine`
  - image generation removed (the Together AI script and the comp step) and the references
    to it removed, including the "Powered by Together AI" line in `SKILL.md`
  - test files and fixtures removed
  - `scripts/browser.mjs` added, and `capture.mjs`, `picture.mjs`, and `sloplint-render.mjs`
    changed to run on Playwright first, falling back to puppeteer-core or puppeteer
  - `scripts/install-hook.mjs` pattern widened to recognise the renamed folder

## security-review/ (security-audit skill by Cloudflare)

- Folder: `developer/security-review/`
- Source: https://github.com/cloudflare/security-audit-skill
- Licence: MIT, Copyright (c) 2025-2026 Cloudflare, Inc. (`developer/security-review/LICENSE`)
- Changes made in this repository:
  - folder renamed from `security-audit` to `security-review`
  - test files and benchmarks removed; the `containers/` folder kept

## Recommended, not bundled

The skill's rules name these libraries and tools. They are not included, and the AI asks
before installing any of them: Lucide icons, Motion (motion.dev), Anime.js, Playwright,
Radix, React Aria, Headless UI, OpenTelemetry, and others named in the topic files. Each has
its own licence.
