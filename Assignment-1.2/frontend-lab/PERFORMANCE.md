# Web Performance Report

## 1. Optimisations Implemented

- Converted the hero image to WebP.
- Added responsive image sources using srcSet and sizes.
- Added image width and height to reduce layout shifts.
- Used fetchPriority="high" for the above-the-fold hero image.
- Added skeleton loading UI to the Users page.
- Added SEO description and theme color metadata.
- Used lazy-loaded route components from Assignment 1.5.

## 2. Caching Headers

| Resource | Cache-Control | Reason |
|---|---|---|
| HTML | no-cache | Revalidate HTML before reuse |
| Hashed JS/CSS | public, max-age=31536000, immutable | Files change when their content changes |
| Other static files | public, max-age=3600 | Cache for one hour |
| Images | public, max-age=3600 | Cache for one hour |
| API responses | Depends on API requirements | Avoid caching private or user-specific responses |

## 3. Cache Verification

Verified using curl.exe -I against the local Express production server.

- HTML returned Cache-Control: no-cache.
- Hashed JavaScript returned public, max-age=31536000, immutable.

## 4. Deployment Considerations

- HTML should be revalidated to ensure users receive the latest application version.
- Hashed assets can be cached for one year because their filenames change when content changes.
- Images can use longer caching when versioned filenames are used.
- API responses should use suitable caching policies based on whether data is public or private.
- CDN caches should be purged when necessary after deployment.

## 5. Remaining Opportunities

- Measure performance using Lighthouse after optimisation.
- Review image sizes and loading behaviour.
- Consider self-hosting fonts if external fonts are introduced.
- Use profiling before adding unnecessary React memoization.

## 6. Lighthouse Before and After Comparison

| Metric | Before | After |
|---|---:|---:|
| Performance Score | 68 | 77 |
| First Contentful Paint (FCP) | Pending | Pending |
| Largest Contentful Paint (LCP) | Pending | Pending |
| Total Blocking Time (TBT) | Pending | Pending |
| Cumulative Layout Shift (CLS) | Pending | Pending |
| Speed Index | Pending | Pending |

The Lighthouse Performance score improved by 9 points after optimisation.

More detailed metric values can be added from the saved Lighthouse reports.

## 7. Short Answer Questions

### 1. What is render-blocking?

Render-blocking resources are files such as CSS and JavaScript that delay the browser from displaying a page. Reducing unnecessary blocking resources helps the page render faster.

### 2. Difference between no-cache and no-store

- no-cache: The browser may store the response but must revalidate it before reuse.
- no-store: The browser must not store the response.

### 3. Why use hashed filenames with immutable?

Hashed filenames change when file content changes. This allows browsers to cache those files for a long time using immutable because updated content gets a new filename.

### 4. What causes CLS and how can it be reduced?

Cumulative Layout Shift (CLS) happens when page elements unexpectedly move while loading.

Common causes:
- Images without defined dimensions.
- Fonts loading late.
- Dynamically inserted content.
- Advertisements or embeds without reserved space.

Ways to reduce CLS:
- Set image width and height.
- Reserve space for dynamic content.
- Use font-display: swap.
- Avoid inserting content above existing content.
