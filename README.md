# Climate Classic 2027 (climateclassic.nl)

Astro 5 static site, Dutch (`/`) and English (`/en/`), event date 18 June 2027.

## Run
    npm install
    npm run dev      # local dev
    npm run build    # output in dist/

## Content
- `src/i18n/nl.ts`, `src/i18n/en.ts`: homepage copy and menu (English: homepage only)
- `src/pages/**/*.md`: Dutch text pages (routes, programma, inschrijven, ...), from the copy document "Climate Classic 2027: nieuwe websiteteksten per pagina"
- Yellow `<mark>` text on the pages = still to fill in or check; yellow buttons (`class="todo"`) still need their link
- `drafts/deelnemersinformatie-juni-2027.md`: participant-info texts to publish in June
- `src/config.ts`: dates and links (items marked TODO)
- `src/layouts/Site.astro`: header and footer; `src/layouts/Page.astro`: text-page layout; `src/styles/global.css`: house style

## Deploy
Render static site via `render.yaml` (build `npm ci && npm run build`, publish `dist`).

## Still to do
- Charity (Trees for All) and prices are not final yet
- Resolve all yellow `<mark>` items and `todo` buttons (search for `<mark>` and `class="todo"`)
- Supporta donation link, "op de hoogte blijven" form link and newsletter action in `src/config.ts`
- Partner logos, 2026 video, size chart image, route maps and GPX files for 2027
- English: only the homepage is translated; have it checked
