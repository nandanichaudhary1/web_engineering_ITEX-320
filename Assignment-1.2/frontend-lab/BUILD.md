# Assignment 1.5 — Build Tools

## 1. Code Splitting
Implemented route-based lazy loading using React.lazy() and Suspense. Each page loads when its route is visited, with a loading fallback.

## 2. Vendor Chunks
Configured Vite 8 / Rolldown code splitting:
- react-vendor: React, React DOM and React Router.
- query: TanStack React Query.
- Separate chunks for Home, Users, UserDetail, Login, Profile and NotFound.

## 3. Build Comparison

The original build output is saved in baseline-build.txt.

| Metric | Before | After |
|---|---|---|
| Route chunks | Original build | Separate page chunks |
| React vendor | Original build | 310.28 kB |
| Query vendor | Original build | 28.68 kB |
| Largest JS chunk | See baseline-build.txt | 310.28 kB |
| Largest chunk gzip | See baseline-build.txt | 98.03 kB |

## 4. Bundle Analysis
Generated the analyzer report at dist/stats.html.

Three significant dependencies:
1. react-dom-client.production.js — required for React rendering.
2. React Router modules — required for routing.
3. TanStack Query modules — required for server-state management.

These dependencies were retained because they provide essential application functionality.

## 5. Chunk Map

| Chunk | Purpose |
|---|---|
| Home | Home page |
| Users | Users page |
| UserDetail | User details |
| Login | Login page |
| Profile | Protected profile |
| NotFound | 404 page |
| react-vendor | React ecosystem |
| query | TanStack Query |

## 6. Webpack Equivalent

\`\`\`javascript
optimization: {
  splitChunks: {
    chunks: 'all'
  }
}
\`\`\`

## 7. Caching Strategy
Vendor chunks change less frequently than application code. Separating them allows browsers to cache dependencies independently. Hashed filenames allow updated files to receive new URLs.

## 8. Short Answers

**Why is Vite development startup faster than Webpack?**

Vite uses native ES modules and transforms files on demand instead of bundling the entire application before starting the development server.

**What does tree-shaking require?**

Tree-shaking works best with ES modules because static imports and exports allow the bundler to identify unused code.

**Why separate vendor chunks?**

Vendor chunks allow dependencies to be cached separately, reducing unnecessary downloads when application code changes.

## 9. Evidence
- screenshots/bundle-treemap.png
- Network screenshot: pending.
