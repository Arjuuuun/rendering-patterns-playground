## Static pages (SSG)

- My explanation: `/` and `/about` are generated at build time, so their rendered times do not change on refresh.
- What I got wrong: Nothing in this explanation.
- Takeaway: A static page keeps its build-time output until it is built again.

## Incremental Static Regeneration (ISR)

- My explanation: The first request gets the old page and a new build starts on the server; a subsequent request gets the new page.
- What I got wrong: `revalidate` configures a route when exported from a page or layout file, not an arbitrary component.
- Takeaway: A stale page can be served while its replacement is built in the background.

## ISR with generateStaticParams

- My explanation: Next.js creates static files for the bean values; the sunrise path is `/beans/sunrise`.
- What I got wrong: I first omitted `/beans` from the path. `generateStaticParams` supplies slugs for the `[slug]` segment.
- Takeaway: Each returned slug fills the dynamic segment of a page prepared at build time.

## Missing beans and 404

- My explanation: `notFound()` shows `not-found.tsx` for a missing bean.
- What I got wrong: I initially called it an error boundary; it is the not-found page.
- Takeaway: `notFound()` displays the not-found page and returns HTTP 404 for this request.

## Server-side rendering (SSR)

- My explanation: SSR sends fresh data on refresh, while `/` is static.
- What I got wrong: A fresh server render does not guarantee that every data source is fresh; data can still be cached.
- Takeaway: SSR renders the page on each request; SSG serves the page built ahead of time.

## Metadata and original HTML

- My explanation: `generateMetadata` creates metadata from the slug; View Page Source shows the server's original title even if browser JavaScript changes it later.
- What I got wrong: The function returns a metadata object, which Next.js turns into HTML tags, rather than creating a metadata file.
- Takeaway: Server-generated metadata can appear in the original HTML; browser-side changes affect the current document.
- Observation: The client effect ran, but the tab retained the default title; the cause remains unconfirmed.

## Soft 404 and real 404

- My explanation: The soft 404 returns 200 because we designed a message that way; for a real missing bean we need `notFound()`.
- What I got wrong: A missing-page message alone does not set the HTTP status.
- Takeaway: Send 404 for a missing resource, not only a message saying it is missing.

## Suspense and layout shift

- My explanation: The skeleton reserves the height of upcoming reviews so the UI stays consistent.
- What I got wrong: A fixed height cannot accommodate unlimited reviews; content may overflow or require more space.
- Takeaway: Reserve realistic space for delayed content to reduce unexpected movement.

## useTransition and filtering

- My explanation: The old cards have reduced opacity while the update is pending; a transition can include API requests.
- What I got wrong: The pending value is named `isPending` in this example, and the demo filters local data instead of fetching new data.
- Takeaway: Use the pending state to keep existing content visible during an update.

## Skeleton timing

- My explanation: The skeleton appears for the 300 ms and 900 ms loads, but not the 100 ms load; a 900 ms load needs no extra hold.
- What I got wrong: The 300 ms load waits after the data is ready so the skeleton stays visible for at least 400 ms.
- Takeaway: Delay a skeleton to avoid a flash, and hold it briefly once shown.

## Image loading and LCP

- My explanation: Width and height let the layout be set during image loading.
- What I got wrong: Nothing in this explanation.
- Takeaway: Image dimensions reserve its aspect ratio; LCP identifies when the largest eligible visible content appears.
