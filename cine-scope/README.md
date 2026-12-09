# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Getting started

1. **Clone the repository and move into the project folder**
   ```bash
   git clone <your-repo-url>
   cd <your-project-folder>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure your environment variables**
   Copy `.env.example` to `.env` and add your free [OMDb API](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams) key:
   ```bash
   cp .env.example .env
   ```
   Then set `VITE_OMDB_API_KEY` inside `.env`:
   ```env
   VITE_OMDB_API_KEY=your_omdb_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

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

CineScope drives search and results rendering through a `Status` type (`"idle"`, `"loading"`, `"success"`, and `"error"`) in `App.tsx`: it starts in `"idle"` showing the seed movies under "Popular right now" (and returns there when the search query is cleared), switches to `"loading"` to render ten pulsing `SkeletonCard` placeholders while ignoring stale responses from earlier searches, moves to `"success"` once a response resolves to show movie cards, optional `loadingMore` skeleton rows below the grid, or a no-results message, and enters `"error"` to display a friendly error message if the request fails.

![CineScope Week 1 Screenshot](assets/week1.png)
![CineScope Week 2 Screenshot](assests/skeletoncard.png)
![CineScope Week 2 Screenshot](assests/liveresults.png)

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.