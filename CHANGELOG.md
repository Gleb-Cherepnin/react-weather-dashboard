# Decision log — Mini-shop (Task 3)

> **2026-12-25 — Note:** decisions and reasons are the student's own; Claude (AI) presented the options, translated the answers from Russian and formatted these entries.

## 2026-12-25 — State library

- **Did:** chose the library; no code yet.
- **Options considered:** Redux Toolkit vs Zustand (amount of code, selectors, DevTools, persistence, testing, pairing with Task 4).
- **Decision & justification:** Zustand, because it has a simpler structure, needs less code and lets me focus on the application logic. For Task 4 I want to learn TanStack Query.
- **Concepts explained:** how each library defines a store and subscribes to a part of it.
- **TODO:** install Zustand and create the typed store.

## 2026-12-25 — Cart shape

- **Did:** defined the cart data structure; no code yet.
- **Options considered:** array vs object keyed by id; id + quantity vs a copy of the product.
- **Decision & justification:** an object `{ id: quantity }`, because it is easy to find and update items quickly, and up-to-date product data can be taken from the catalog.
- **Concepts explained:** duplicated data and what happens when a price changes.
- **TODO:** implement add, remove and change quantity actions.

## 2026-12-25 — Product source

- **Did:** chose the data source; no code yet.
- **Options considered:** FakeStore API vs a local `products.json`.
- **Decision & justification:** FakeStore API, because I want practical experience with real requests, data loading and error handling.
- **Concepts explained:** the trade-off between real requests and stable local data.
- **TODO:** add loading and error states.

## 2026-12-25 — Context vs store

- **Did:** decided where the theme and the cart live; no code yet.
- **Options considered:** Context vs store (update frequency, number of consumers, selective subscription).
- **Decision & justification:** the theme is in Context and the cart is in the store, because every cart change would re-render all components that use that Context, even if they only need the theme.
- **Concepts explained:** Context has no selective subscription.
- **TODO:** write the full rationale (Feature 6).

## 2026-12-25 — Cart persistence

- **Did:** chose the approach; no code yet.
- **Options considered:** `persist` middleware vs a store subscription vs a custom hook.
- **Decision & justification:** a store subscription, because the persistence logic stays separate from the components and is easier to test.
- **Concepts explained:** where the persistence logic can live.
- **TODO:** restore the cart on load and handle corrupted data.

## 2026-12-25 — Router

- **Did:** chose the router and the second page; no code yet.
- **Options considered:** React Router vs TanStack Router vs no router.
- **Decision & justification:** React Router, because I already used it in Task 2 and want to reinforce what I learned. The second page is the cart at `/cart`.
- **Concepts explained:** the cart summary must persist across navigation, so the app needs a second screen.
- **TODO:** create a shared layout with the cart summary.

## 2026-12-25 — E2E strategy

- **Did:** chose the E2E approach; no code yet.
- **Options considered:** `page.route` stubs vs the real API; page objects vs simple locators.
- **Decision & justification:** `page.route` stubs and simple locators, because tests should not depend on a third-party server, and a small project does not need page objects yet.
- **Concepts explained:** network stubbing and test stability.
- **TODO:** cover add to cart, change quantity, persistence across navigation and theme toggle.

## 2026-12-25 — Store structure

- **Did:** installed Zustand, added the `Product` and `CartItems` types.
- **Options considered:** one store vs two separate stores (products and cart).
- **Decision & justification:** one store, because prices and quantities are kept together and the cart total is easier to calculate.
- **Concepts explained:** `Record` type, Zustand store structure, immutable updates with `set`.
- **TODO:** save only the cart to localStorage, not the products. The component structure and the types were drafted by AI and reviewed by me.

## 2026-12-25 — Quantity reaching zero

- **Did:** defined the behavior before writing the cart actions.
- **Options considered:** remove the item at 0 vs disable the minus button at 1.
- **Decision & justification:** remove the item, because ___.
- **Concepts explained:** immutable updates of a nested object, `??` for a missing key.
- **TODO:** use the same rule in `setQuantity` and in the cart UI.

## 2026-12-25 — Default theme

- **Did:** chose the theme for the first visit.
- **Options considered:** always light vs always dark vs following the system preference.
- **Decision & justification:** dark, because I prefer a dark interface.
- **Concepts explained:** Context, provider, memoized context value.
- **TODO:** build the provider and connect the toggle.
