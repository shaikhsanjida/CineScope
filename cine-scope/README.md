# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```
![CineScope Week 1 Screenshot](Screenshot/Week1sc.png)
![CineScope Week 2 Skeleton Loading](Screenshot/skeletoncard.png)
![CineScope Week 2 Live Results](Screenshot/liveresults.png)


- `/` — `HomePage` (home search, filters, and paginated results)
- `/movie/:imdbID` — `MovieDetailPage` (movie detail view with **Try again** and **Back to search**)
- `/favorites` — `FavoritesPlaceholder` (placeholder screen for saved favorites)
- `*` — `NotFoundPage` (themed 404 screen with **Back to search**)

![CineScope Week 3 Detail Page](Screenshot/DetailPage.png)
![CineScope Week 3  404 Page](Screenshot/404page.png)

![CineScope at 320px](Screenshot/Mobile.png) 
![CineScope at 768px](Screenshot/Tablet.png) 
![CineScope at 1440px](Screenshot/Desktop.png)

A11y: Audited `<img>` tags for `alt` text and `onError` fallbacks, labeled icon/emoji controls with `aria-label`, and added `focus-visible` rings across interactive elements.

CineScope drives search and results rendering through a `Status` type (`"idle"`, `"loading"`, `"success"`, and `"error"`) in `App.tsx`: it starts in `"idle"` showing the seed movies under "Popular right now" (and returns there when the search query is cleared), switches to `"loading"` to render ten pulsing `SkeletonCard` placeholders while ignoring stale responses from earlier searches, moves to `"success"` once a response resolves to show movie cards, optional `loadingMore` skeleton rows below the grid, or a no-results message, and enters `"error"` to display a friendly error message if the request fails.
See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Testing

Run the test suite once with:

```bash
npm test
```
- **Helpers (`src/lib/helpers.test.ts`):** 11 tests covering `releaseYear`, `formatRuntime`, `ratingTier`, and `shortSource` (including `N/A`, empty strings, and rating thresholds).
- **URL builders (`src/lib/omdb.test.ts`):** 5 tests covering `buildSearchUrl` and `buildDetailUrl` (query params, space encoding, optional `type`/`year`, and full plot).
- **Storage hook (`src/hooks/UseLocalStorage.test.ts`):** 2 tests covering `UseLocalStorage` initial values and reading saved arrays with `jsdom`.

Total: **18 passed** across 3 test files.