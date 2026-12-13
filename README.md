# Seoul Table — SFT6311
A Korean restaurant menu and simulated delivery ordering SPA for customers browsing dishes and tracking orders. Educational demo only: no real payments, authentication backend or delivery service. Do not enter real passwords or card details.

## Run locally
Install Node.js 22 LTS. Open this folder in VS Code and run `npm install`, then `npm start`. Open the URL printed by Vite. Internet access is required for the initial dependency installation. The local Vite middleware serves GET /api/products and /api/sales from db.json; no second server is needed. Local demo is used because a public deployment has not been configured.

## Commands
`npm test` (Vitest + React Testing Library), `npm run lint` (ESLint), `npm run build` (Vite). The production build requires a server exposing the same API endpoints.

## Routes
/ home; /menu menu; /menu/:id details; /favorites saved dishes; /cart cart; /checkout order form; /tracking tracking; /login login; /register registration; /about about; /contact contact; unknown paths 404.

## Architecture
Reusable components in src/components; ShopContext shares theme, user and favorites; local state handles search, cart and forms. useFetch loads two API resources with abort cleanup and retry. useLocalStorage persists theme, user profile and favorites. DataState supports render props to gate catalog rendering. Optimizations: debounced search, memoized filtered/sorted arrays, memoized ProductCard and stable callbacks. Original sale timers and order tracking remain local simulations.

## Verification and limitations
Eight tests are supplied (3 unit, 3 component, 2 interaction). Dependency installation was blocked by network access in the preparation environment; tests, build, lint, responsive checks and Lighthouse must be run locally. No scores are claimed. Check keyboard Tab/Shift+Tab/Enter/Space, 360/768/1280 widths and Lighthouse accessibility. Registration is an in-memory demo; the signed-in profile persists locally. Orders are stored on the browser, not a secure server.

## Team and attribution
Fill in actual student names, F1–F12 responsibilities, screenshots and real GitHub PR/commit evidence before submission. Original Beauty Store / Seoul Table coursework adapted with AI assistance (ChatGPT); review and understand the generated changes before defense. Libraries: React, React Router, Vite, Vitest, React Testing Library, user-event, ESLint. Original supplied food photos retained; add their actual source credits before submission.
