# Repository Guidelines

## Project Structure & Module Organization
This Vite-powered React 19 SPA keeps runtime code inside `src/`. Routing, theming, and providers sit in `App.jsx`, UI building blocks live in `src/components` (shared widgets in `src/components/ui`), and complete screens are grouped in `src/pages`. Persistent state hooks are in `src/contexts`, API clients and Cognito helpers live in `src/service` and `src/services`, and configuration objects are centralized in `src/config`. Static files belong in `public/`, serverless helpers in `lambda/`, and production bundles are emitted to `dist/` only through builds.

## Build, Test, and Development Commands
- `npm install`: install dependencies.
- `npm run dev`: launch the dev server at `http://localhost:5173`.
- `npm run build`: create the optimized bundle under `dist/`.
- `npm run preview`: serve the last build to mimic production.
- `npm run lint`: run ESLint (`@eslint/js`, `react-hooks`, `react-refresh` configs).
- `npm run generate-configs[:win]`: regenerate env/config stubs before deployment.
- `npm run deploy[:win]`: execute the lightweight AWS upload scripts.

## Coding Style & Naming Conventions
Stick to modern function components with hooks and keep files in ES modules. The ESLint config enforces ES2020 syntax, browser globals, and React Hook rules; run it before every commit. Use 2 spaces, trailing semicolons, single quotes, and lint-friendly imports. Components/files are `PascalCase` (`CommunityPage.jsx`), hooks/utilities use `camelCase`, and shared constants or env keys use `SCREAMING_SNAKE_CASE`.

## Testing Guidelines
An automated runner is not yet configured, so lint plus manual smoke tests are required: verify login, dashboards, and cookie consent whenever you touch contexts or services. If you introduce automated tests, prefer Vitest + React Testing Library, colocate specs as `ComponentName.test.jsx`, and reuse payloads from `lambda/file-upload/test-payloads.json` for API mocks. Highlight any untested areas in your PR body.

## Commit & Pull Request Guidelines
Recent commits favor short, hyphenated imperatives (e.g., `fix-modal-login`); keep following that pattern, keep summaries <=72 characters, and group work logically. Every PR should describe the change, link the relevant ticket, enumerate validation steps or attach UI screenshots, and flag config or infrastructure changes (`.env`, Cognito, S3 buckets). Ensure `npm run lint` and `npm run build` succeed before requesting review.

## Security & Configuration Tips
Store secrets only in `.env`/`.env.local`, never in Git. Use the `generate-configs` scripts whenever backend endpoints or region settings change, keep cookie-consent defaults in sync with `src/utils/cookieConsent.js`, and rely on the shared upload helpers instead of ad-hoc scripts to preserve IAM and CORS expectations.
