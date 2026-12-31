# Miia landing site

The website of [Miia](https://t.me/miia_ai_assistant_bot), an AI helper in Telegram, in English, Ukrainian and Polish with a light and a dark theme. React Router 7 (framework mode, every page prerendered), CSS modules, i18next, Firebase Hosting.

## Pages

- Start page, top to bottom: `Nav`, `Room`, `Makes`, `Spread`, `Extras`, `Reads`, `Chats`, `Start`, `Prices`, `Questions`, `Closing`, `Footer` (all in `src/sections/`).
- `/privacy`, `/terms`, `/refund`: `PolicyPage`, text in `src/i18n/policies/`.
- `/contact`, `/changelog`: `src/routes/`, on `PageLayout`.
- `/success-url`: `PaymentSuccess`; `noindex`, no analytics.
- Unknown addresses: `public/404.html`.

Page copy is in `src/i18n/locales/`. The list of prerendered pages is in `react-router.config.ts`, `src/routes.ts` and `scripts/generate-sitemap.ts`.

## Design

The design sources (prototypes, copy, policy texts, fonts, brand, screenshots) are in `design/v2/`; the specs are in `docs/superpowers/specs/`.

## Commands

```sh
npm run dev             # development server
npm run typecheck
npm run lint
npm test
npm run build           # prerender to build/client, with sitemap.xml and robots.txt
npm run deploy          # build and deploy to Firebase Hosting
npm run deploy:preview  # build and deploy to a preview channel
```

`VITE_SITE_URL` and `VITE_GA_MEASUREMENT_ID` come from `.env.production`.
