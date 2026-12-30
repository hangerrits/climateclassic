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
- Atleta registration: event link in `src/pages/inschrijven.md`, widget script in `src/layouts/Base.astro`
- `src/middleware.ts`: makes all external links open in a new tab
- `src/config.ts`: dates and links (items marked TODO)
- `src/layouts/Site.astro`: header and footer; `src/layouts/Page.astro`: text-page layout; `src/styles/global.css`: house style
- `drafts/faq-donaties.md`: FAQ block on donations, to restore once the 2027 Supporta page is known

## Deploy
Render static site via `render.yaml` (build `npm ci && npm run build`, publish `dist`).

## Still to do
- Charity (Trees for All) and prices are not final yet
- Fill in the open items in `drafts/open-punten.md`
- Supporta donation link and newsletter action in `src/config.ts`
- Partner logos: split into communication and organisation partners, add missing ones (`src/components/PartnerLogos.astro`)
- GPX files for 2027; replace `src/assets/routekaart-2027.png` and `public/img/climate-classic-poster-2027.png` (a screenshot) with the original artwork
- New shirt photo to replace `src/assets/climate-stripes-shirt.png` (current one has the typo "TOMOROW")
- English: only the homepage is translated; have it checked
