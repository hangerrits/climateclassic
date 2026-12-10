# Climate Classic 2027 (climateclassic.nl)

Astro 5 static site, Dutch (`/`) and English (`/en/`), event date 18 June 2027.

## Run
    npm install
    npm run dev      # local dev
    npm run build    # output in dist/

## Content
- `src/i18n/nl.ts`, `src/i18n/en.ts`: all copy
- `src/config.ts`: dates and links (items marked TODO: register, company teams, donate, pledge, FAQ, rules, privacy, newsletter action)
- `src/components/Home.astro`: page markup; `src/styles/global.css`: house style

## Deploy
Render static site via `render.yaml` (build `npm ci && npm run build`, publish `dist`).

## Still to do
- Sub-pages: inschrijven, bedrijventeams, de-klimaatfietsers, klimaatbelofte, doel, FAQ, reglement, privacy, contact
- 2027 charity and partners (placeholders now)
- Update 2026 pledge text and any 2025/2026 wording
- Newsletter and donate URLs
- Have the English translation checked
