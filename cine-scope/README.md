# CineScope
A movie search site built with React, TypeScript and Tailwind CSS, powered by the OMDB API. Search millions of movies and series, open detail pages with full plots and ratings, save favorites - deployed on Vercel.

## Features
Live debounced search with skeleton loading - type and year filters - detail pages with ratings, genre chips and full plots - favorites with localStorage - responsive and keyboard friendly - tested with Vitest.

A11y: Audited `<img>` tags for `alt` text and `onError` fallbacks, labeled icon/emoji controls with `aria-label`, and added `focus-visible` rings across interactive elements.

## Screenshots
![CineScope Week 1 Screenshot](Screenshot/Week1sc.png)
![CineScope Week 2 Skeleton Loading](Screenshot/skeletoncard.png)
![CineScope Week 2 Live Results](Screenshot/liveresults.png)
![CineScope Week 3 Detail Page](Screenshot/Detailpage.png)
![CineScope Week 3  404 Page](Screenshot/404page.png)
![CineScope Week 4](Screenshot/FavoritesPage.png)
![CineScope at 320px](Screenshot/Mobile.png)
![CineScope at 768px](Screenshot/Tablet.png)
![CineScope at 1440px](Screenshot/Desktop.png)

## Run it locally
```bash
git clone https://github.com/shaikhsanjida/CineScope.git && cd CineScope/cine-scope
npm install
npm install -D husky && npx husky init
cp .env.example .env
npm run dev

## Scripts
npm run dev - npm run build - npm test

Run the test suite once with `npm test`:
- **Helpers (`src/lib/helpers.test.ts`):** 11 tests covering `releaseYear`, `formatRuntime`, `ratingTier`, and `shortSource` (including `N/A`, empty strings, and rating thresholds).
- **URL builders (`src/lib/omdb.test.ts`):** 5 tests covering `buildSearchUrl` and `buildDetailUrl` (query params, space encoding, optional `type`/`year`, and full plot).
- **Storage hook (`src/hooks/UseLocalStorage.test.ts`):** 2 tests covering `UseLocalStorage` initial values and reading saved arrays with `jsdom`.

Total: **18 passed** across 3 test files.

## How it works
- `src/lib/omdb.ts` (typed API client: `buildSearchUrl`, `buildDetailUrl`), `src/lib/helpers` (formatting, rating tiers), `src/hooks` (`useLocalStorage`), and `src/components` (`Navbar`, `MovieCard`, `SearchBar`, `SkeletonCard`, `RatingBadge`)
- `/` — `HomePage` (debounced search, type/year filters, skeleton cards, and `Load More` pagination)
- `/movie/:imdbID` — `MovieDetailPage` (ratings, genre chips, plot breakdown, **Try again**, and **Back to search**)
- `/favorites` — `FavoritesPage` (`localStorage`-backed saved titles that persist across reloads)
- `*` — `NotFoundPage` (themed 404 screen with **Back to search**)

Search and results rendering use a `Status` union (`"idle"`, `"loading"`, `"success"`, and `"error"`) in `App.tsx`, ignoring stale responses during rapid queries and showing error/retry states on failure.

## Deployed
https://cine-scope-inky.vercel.app

## Retro

### What I built
- Multi-page CineScope app with React, TypeScript, Tailwind CSS, and React Router
- Debounced OMDB search with skeleton loading, Load More pagination, and type/year filters
- Detail pages with ratings, genre chips, plot breakdowns, error/retry states, and a 404 route
- Favorites persisted in `localStorage` with reload survival plus accessibility and responsive polish
- Vitest unit tests (18 passing) and a Vercel production deployment with SPA rewrites and `VITE_OMDB_API_KEY`

### What was hard
- Configuring `vercel.json` SPA rewrites and deploying to production so deep links survive `F5`
- Understanding Vite build-time `VITE_OMDB_API_KEY` injection and redeploying after setting Vercel env vars
- Keeping search, filter, pagination, and favorites state predictable across reloads

### What version 1.1 gets
- Per-movie watchlists alongside favorites
- TLS-safe poster fallbacks for broken or missing image URLs
- Scroll-based pagination and URL-driven filter state
- Component tests with Testing Library