# Decision log — GitHub Explorer (Task 4)

## 2027-01-01 — Query library

- **Did:** Selected TanStack Query.
- **Options considered:** RTK Query and TanStack Query.
- **Decision & justification:** I chose TanStack Query because I used Zustand in Task 3. It works well with Zustand and handles loading and caching server data.
- **Concepts explained:** Client state and server state, pairing the query library with the store.
- **TODO:** Install TanStack Query and configure QueryClient.

## 2027-01-01 — Search target

- **Did:** Selected repository search.
- **Options considered:** Repositories and users.
- **Decision & justification:** I chose repositories because they have a name, description, star count, and other useful information. This is enough for a list and a separate page.
- **Concepts explained:** Search response structure, `total_count`, nullable fields, 1,000-result limit.
- **TODO:** Describe the response types.

## 2027-01-01 — Search query and page location

- **Did:** Selected the URL for the search query and page number.
- **Options considered:** URL, Zustand store, and `useState`.
- **Decision & justification:** I chose the URL because a search or a specific result can be shared as a link. The Back button and page reload will also work correctly.
- **Concepts explained:** URL state, search parameters.
- **TODO:** Synchronize search and pagination with the URL.

## 2027-01-01 — Client state

- **Did:** Selected Zustand for UI state only.
- **Options considered:** Page size, list view, and favorites as possible store data.
- **Decision & justification:** I will store only UI state, such as favorites and display settings. API data stays in TanStack Query to avoid duplication.
- **Concepts explained:** Separating client state from server state.
- **TODO:** Install Zustand and create the store.

## 2027-01-01 — Cache strategy

- **Did:** Selected a default cache TTL of 5 minutes.
- **Options considered:** Different TTL values, compared by GitHub rate limits and how quickly the data becomes outdated.
- **Decision & justification:** I chose 5 minutes because GitHub data does not change every second, so there is no need to constantly send new requests.
- **Concepts explained:** `staleTime`, `gcTime`, GitHub API rate limits.
- **TODO:** Read the TTL from `VITE_CACHE_TTL` with a safe default value.

## 2027-01-01 — Manual refresh

- **Did:** Selected `invalidateQueries` with the key of the current query.
- **Options considered:** `invalidateQueries` and `refetch`.
- **Decision & justification:** I first chose `refetch`, then changed it to `invalidateQueries` because Feature 6 requires cache invalidation. I pass the key of the current query, because there is no point in refreshing the whole cache when the user only wants to update the current result.
- **Concepts explained:** Difference between invalidation and refetch, invalidation by query key.
- **TODO:** Add the refresh button to the results list and the detail page.

## 2027-01-01 — Retry policy

- **Did:** Selected one retry for network and server errors.
- **Options considered:** Number of retries and which errors to retry.
- **Decision & justification:** I will retry only network errors and 5xx errors. I will not retry 403, 404, and 429 to avoid wasting the GitHub rate limit.
- **Concepts explained:** Default retries in TanStack Query, HTTP error codes.
- **TODO:** Configure the retry function.

## 2027-01-01 — Router and detail view

- **Did:** Selected React Router and a separate detail page.
- **Options considered:** React Router, TanStack Router, and no router; a separate page and a side panel.
- **Decision & justification:** I chose React Router because I have worked with it before. Repository details will open on a separate page, so they can be accessed by a direct link.
- **Concepts explained:** Direct links to details, redirects to `index.html` on deployment.
- **TODO:** Install React Router and configure routes.

## 2027-01-01 — Network mocking in unit tests

- **Did:** Selected MSW.
- **Options considered:** MSW and Vitest mocks.
- **Decision & justification:** I chose MSW because it imitates real network requests. This makes the tests closer to how the application really works.
- **Concepts explained:** Network mocking, a fresh QueryClient for each test.
- **TODO:** Install MSW and add request handlers.

## 2027-01-01 — E2E scope and structure

- **Did:** Selected Playwright tests with simple selectors.
- **Options considered:** Page objects and simple selectors.
- **Decision & justification:** I will test search, opening a repository page, going back, and error handling. I chose simple selectors because they make the tests easier to read and maintain.
- **Concepts explained:** Network stubbing with `page.route`.
- **TODO:** Add pagination, cached details, manual refresh, and loading scenarios required by Feature 9.

## 2027-01-01 — Query library and store setup

- **Did:** Configured QueryClient with a cache TTL from `VITE_CACHE_TTL`, added the GitHub API functions, response types, query keys, retry logic, and the favorites store.
- **Options considered:** Favorites and page size as client state in Zustand.
- **Decision & justification:** I chose favorites because ____
- **Concepts explained:** `staleTime` and `gcTime`, query keys, `response.ok` with `fetch`, immutable updates in Zustand.
- **TODO:** Build search and pagination.

## 2027-01-01 — Returning to search results

- **Did:** Added the cached detail page and a link back to the same search page.
- **Options considered:** `navigate(-1)` and passing the search string in the link state.
- **Decision & justification:** I chose the link state because it preserves the search query and page number, works independently of browser history, and falls back to the main page when a repository is opened directly.
- **Concepts explained:** Cache key for details, router location state, opening a page by a direct link.
- **TODO:** Add loading and error components.

## 2027-01-01 — Cache TTL and refresh behavior

- **Did:** Added the refresh button to the results list and the detail page, and checked the requests in the browser Network tab.
- **Options considered:** A shorter and a longer TTL; `invalidateQueries` and `refetch` for the refresh button.
- **Decision & justification:** I kept the 5-minute TTL because GitHub data does not change every second, so there is no need to constantly send new requests. The refresh button uses `invalidateQueries` with the key of the current query, because there is no point in refreshing the whole cache when the user only wants to update the current result.
- **Concepts explained:** Cache reuse across navigation, stale data, invalidation by query key.
- **TODO:** Write unit tests.
