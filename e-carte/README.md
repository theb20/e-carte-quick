# e-carte Quick – Frontend (React + Vite)

## Prérequis
- Node.js et npm
- Firebase CLI: `npm install -g firebase-tools`

## Installation
- `npm install`
- Variables `.env` à créer dans `e-carte/.env`:
  - `VITE_QR_CODE_VALUE_NPS=https://www.nps.fr`
  - `VITE_QR_CODE_VALUE_GOOGLE=https://www.google.com`
  - `VITE_QR_CODE_SIZE=150`
  - `VITE_WALLET_TEST_MODE=true`
  - `VITE_FB_API_KEY=...`
  - `VITE_FB_AUTH_DOMAIN=...`
  - `VITE_FB_PROJECT_ID=...`
  - `VITE_FB_STORAGE_BUCKET=...`
  - `VITE_FB_MESSAGING_SENDER_ID=...`
  - `VITE_FB_APP_ID=...`
  - `VITE_FB_MEASUREMENT_ID=...`

## Développement
- Lancer le front: `npm run dev`
- QR codes et liens:
  - Recto: `import.meta.env.VITE_QR_CODE_VALUE_NPS` (`src/App.jsx`)
  - Verso: `import.meta.env.VITE_QR_CODE_VALUE_GOOGLE` (`src/App.jsx`)


## Firebase (front)
- Initialisation dans `src/main.jsx` via les variables `.env` sans Analytics.

## Build & Preview
- Build: `npm run build`
- Preview: `npm run preview`

## Lint
- `npm run lint`

## Déploiement (Firebase Hosting)
- Login: `npm run firebase:login`
- Init (une fois): `npm run firebase:init` puis choisir `dist` et SPA rewrite `Yes`
- Déployer: `npm run deploy`

