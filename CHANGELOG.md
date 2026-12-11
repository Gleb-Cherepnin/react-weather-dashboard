# Decision log — Weather Dashboard (Task 1)

## 2026-12-11 — Custom hook

- **Did:** Chose a universal useLocalStorage custom hook.
- **Options considered:** A universal hook and a city-specific hook.
- **Decision & justification:** I chose a universal useLocalStorage hook because it can be reused not only for cities but also for other application data.
- **Concepts explained:** Custom hooks allow reusable stateful logic in React.
- **TODO:** Implement and test useLocalStorage.

## 2026-12-11 — State management for saved locations

- **Did:** Considered how to manage the saved-locations collection and per-item fetch lifecycle.
- **Options considered:** `useState` and `useReducer`.
- **Decision & justification:** Deferred by student; no final choice made yet.
- **Concepts explained:** `useState` manages state directly, while `useReducer` centralizes state transitions in a reducer function.
- **TODO:** Choose the state management approach before implementing saved locations.

## 2026-12-11 — Testing strategy

- **Did:** Reviewed the testing requirements for the Weather Dashboard.
- **Options considered:** Mocking the `weatherApi.ts` module or mocking `fetch` directly.
- **Decision & justification:** Not decided yet.
- **Concepts explained:** Tests should focus on user-visible behavior rather than implementation details. External API calls must be mocked.
- **TODO:** Choose the API mocking approach and define the testing strategy before writing tests.

## 2026-12-11 — Request cleanup

- **Did:** Chose AbortController for request cleanup.
- **Options considered:** AbortController and ignoring outdated responses.
- **Decision & justification:** I chose AbortController because it cancels requests that are no longer needed.
- **Concepts explained:** useEffect cleanup prevents unnecessary requests and stale updates.
- **TODO:** Use AbortController in weather API requests.

## 2026-12-11 — Component structure

- **Did:** Chose to place each component in a separate file inside `src/components/`.
- **Options considered:** All components in App.tsx or separate component files.
- **Decision & justification:** I chose separate files because this structure makes the project easier to organize, read, and maintain.
- **Concepts explained:** Components divide the interface into reusable, independent parts.
- **TODO:** Create the component structure.

## 2026-12-11 — Project structure

- **Did:** Chose to organize the project into components, hooks, reducer, services, and types folders.
- **Options considered:** Keeping files together or separating them by responsibility.
- **Decision & justification:** I chose this structure because it separates different parts of the application and makes the project easier to maintain.
- **Concepts explained:** Separation of concerns — each folder has its own responsibility.
- **TODO:** Create the planned folders and files.

## 2026-12-11 — City search behavior

- **Did:** Chose search results with selectable locations.
- **Options considered:** Single automatic result, selectable results, predefined city list.
- **Decision & justification:** I chose selectable results because users can choose the exact location they need before viewing its weather.
- **Concepts explained:** Geocoding converts a place name into geographic coordinates.
- **TODO:** Implement city search and location selection.

## 2026-12-11 — Weather information

- **Did:** Chose to display basic weather information.
- **Options considered:** Basic information, extended information, detailed forecast.
- **Decision & justification:** I chose basic weather information to keep the application simple and focused.
- **Concepts explained:** Weather API provides data that the application displays to the user.
- **TODO:** Define the weather data type and implement the weather card.

## 2026-12-11 — Saved locations

- **Did:** Chose a separate saved locations feature.
- **Options considered:** Saving directly from the weather card or using a separate saved locations section.
- **Decision & justification:** I chose separate saving because users may only want to check the weather in a city without keeping it in their saved locations.
- **Concepts explained:** Saved locations are managed separately from search results.
- **TODO:** Implement adding and removing saved locations.

## 2026-12-11 — Error Boundary

- **Did:** Chose a simple error screen with page reload.
- **Options considered:** Simple error screen and error screen with recovery button.
- **Decision & justification:** I chose a simple error screen because reloading the page is enough to recover from a critical error.
- **Concepts explained:** Error Boundary catches rendering errors in React components.
- **TODO:** Implement and test ErrorBoundary.

## 2026-12-11 — State management

- **Did:** Chose `useReducer` to manage saved locations.
- **Options considered:** `useState` and `useReducer`.
- **Decision & justification:** I chose `useReducer` because saved locations have multiple actions and individual loading, success, and error states. A reducer keeps these state transitions organized in one place.
- **Concepts explained:** `useState` manages state directly, while `useReducer` centralizes state transitions in a reducer function.
- **Status:** Done.

## 2026-12-11 — Testing strategy

- **Did:** Chose to mock the `weatherApi.ts` module in component tests.
- **Options considered:** Mocking the API module or mocking `fetch` directly.
- **Decision & justification:** I chose to mock the API module because I want to test React components independently from HTTP requests and focus on user-visible behavior.
- **Concepts explained:** Mocking replaces real functions with controlled test implementations. React Testing Library focuses on user-visible behavior.
- **Status:** Done.

## 2026-12-11 — Harness integrity

- Restored the required AI-COACH-RULES block in `src/main.tsx`.
