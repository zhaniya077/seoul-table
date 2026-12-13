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

The project was verified locally using Vitest,
ESLint and Vite production build.

- All 8 automated tests passed.
- ESLint completed without errors.
- Production build completed successfully.
- API loading, error and retry states were checked.
- Responsive layout was checked at 400px width.
- Basic keyboard navigation was verified.
- Cart items persist after page refresh.

Lighthouse scores and additional screen widths
still require verification.

Authentication, payments and delivery tracking
are educational simulations. Orders are stored
locally in the browser.

## Team and attribution
Fill in actual student names, F1–F12 responsibilities, screenshots and real GitHub PR/commit evidence before submission. Original Beauty Store / Seoul Table coursework adapted with AI assistance (ChatGPT); review and understand the generated changes before defense. Libraries: React, React Router, Vite, Vitest, React Testing Library, user-event, ESLint. Original supplied food photos retained; add their actual source credits before submission.
