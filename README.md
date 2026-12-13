# Seoul Table — SFT6311

A Korean restaurant menu and simulated delivery ordering SPA for customers browsing dishes, managing their shopping cart and tracking orders.

Educational demo only: no real payments, authentication backend or delivery service. Do not enter real passwords or card details.

## Run locally

Install Node.js 22 LTS. Open the project folder in VS Code and run:

- `npm install`
- `npm start`

Open the URL printed by Vite.

Internet access is required for the initial dependency installation. The local Vite middleware serves GET /api/products and /api/sales from db.json. No second server is needed.

A local demo is used because public deployment has not been configured.

## Commands

- `npm start` — start the development server.
- `npm test` — run automated tests.
- `npm run lint` — check code quality using ESLint.
- `npm run build` — create a production build.

The production build requires a server exposing the same API endpoints.

## Main Features

- Korean restaurant menu and product details.
- Search, filtering and sorting.
- Shopping cart and favorites.
- Light and dark themes.
- Registration and login simulation.
- Discounts and countdown timers.
- Checkout form with validation.
- Order tracking and delivery status history.
- Custom dish creation.
- Responsive layout.
- Loading, error, empty and retry states.
- LocalStorage persistence.

## Routes

| Route | Page |
|---|---|
| / | Home |
| /menu | Restaurant menu |
| /menu/:id | Product details |
| /favorites | Favorite dishes |
| /cart | Shopping cart |
| /checkout | Checkout form |
| /tracking | Order tracking |
| /login | Login |
| /register | Registration |
| /about | About us |
| /contact | Contact |
| Unknown paths | 404 page |

## Architecture

Reusable components are located in src/components.

ShopContext shares theme, user and favorites. Local state handles search, cart and forms.

The useFetch custom hook loads API resources with error handling, request cancellation and retry functionality.

The useLocalStorage custom hook provides persistent browser storage with error handling.

DataState supports render props to control catalog rendering.

Performance optimizations include debounced search, memoized filtered and sorted arrays, memoized ProductCard and stable callbacks.

Sale timers and order tracking remain local simulations.

## Accessibility and Quality Improvements

- Improved accessible button names.
- Added accessible form feedback.
- Improved registration and checkout validation.
- Enhanced order tracking search.
- Improved sale timer accessibility.
- Added input trimming and positive price validation.
- Improved API request cleanup.
- Added LocalStorage error handling.
- Expanded automated test coverage.

## Testing and Verification

The final merged version was verified locally on December 14, 2026.

| Check | Result |
|---|---|
| Automated tests | 12/12 passed |
| ESLint | Passed |
| Production build | Passed |
| GitHub Actions | Passed |
| Pull Request integration | Successful |

The production build completed in 429 ms.

Automated testing covers discount calculations, cart totals, dish validation, loading states, empty states, error handling, retry functionality and form interactions.

Previous manual verification included:

- API loading, error and retry states.
- Responsive layout at 400px width.
- Basic keyboard navigation.
- Shopping cart persistence after page refresh.
- Unknown route and 404 handling.

Final manual regression testing, Lighthouse scores and additional screen widths still require verification.

### Lighthouse Results

Mobile audit on localhost in Chrome Incognito:

- Performance: 80/100
- Accessibility: 96/100
- Best Practices: 100/100
- SEO: 92/100

The hero image was optimized from 6 MB to 695 KB.
Performance improved from 71 to 80.

## GitHub and Continuous Integration

Repository: https://github.com/zhaniya077/seoul-table

The project uses feature branches, individual commits, Pull Requests and GitHub Actions.

Both team members contributed to the repository.

GitHub Actions automatically runs:

- Dependency installation.
- Automated tests.
- ESLint checks.
- Production build.

Two Pull Requests were successfully merged into the main branch.

## Team Contributions

### zhаniya077 (GitHub: zhaniya077)

- Project implementation and repository setup.
- Core application functionality.
- Component integration.
- Local testing and debugging.
- Pull Request integration and final build verification.

### GraceGray111

- Documentation improvements.
- SEO and accessibility improvements.
- Form validation improvements.
- Order tracking improvements.
- API and LocalStorage reliability.
- GitHub Actions configuration.
- Additional automated tests.

Actual student names and individual F1–F12 responsibilities must be confirmed before submission.

## Technologies

- React
- React Router
- JavaScript
- HTML and CSS
- Vite
- LocalStorage
- Vitest
- React Testing Library
- user-event
- ESLint
- Git and GitHub
- GitHub Actions

## Limitations

Authentication, payments and delivery tracking are educational simulations.

Orders are stored locally in the browser.

Public deployment has not been configured.

## Attribution

Original Beauty Store / Seoul Table coursework adapted with AI assistance (ChatGPT).

The team should review and understand all generated changes before the project defense.

Original supplied food photos are retained. Actual image source credits and project screenshots must be added before submission.