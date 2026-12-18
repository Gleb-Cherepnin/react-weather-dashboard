# Decision log — Character Catalog (Task 2)

## 2026-12-18 — Router selection

- **Did:** Selected React Router.
- **Options considered:** React Router and TanStack Router.
- **Decision & justification:** I chose React Router because it is widely used, has clear documentation, and is suitable for learning SPA routing in this project.
- **Concepts explained:** Client-side routing, nested routes, URL parameters.
- **TODO:** Configure the router.

## 2026-12-18 — Router mode

- **Did:** Selected Declarative Mode.
- **Options considered:** Declarative Mode and Data Mode.
- **Decision & justification:** I chose Declarative Mode because this project is focused on learning routing fundamentals. Data loading will be handled inside React components.
- **Concepts explained:** BrowserRouter, Routes, Route, Outlet.
- **TODO:** Install React Router and configure routes.


## 2026-12-18 — URL schema

- **Did:** Selected query parameters for catalog state and character selection.
- **Options considered:** Separate character route (`/character/1`) and query parameters (`/?page=1&character=1`).
- **Decision & justification:** I chose query parameters because they make the Master-Detail layout easier to implement. The character list stays visible while the selected character opens alongside it. The URL preserves the current page and selected character.
- **Concepts explained:** URL state, query parameters, search parameters, Master-Detail layout.
- **TODO:** Implement URL synchronization for pagination, search, and character selection.


## 2026-12-18 — Nested layout structure

- **Did:** Selected a shared MainLayout with nested routes for the main pages.
- **Options considered:** Separate routes for every page and a shared layout with nested routes.
- **Decision & justification:** I chose a shared layout with Outlet because the Header should remain visible while navigating between the catalog, About, and Not Found pages. CharacterDetailsPage will be rendered inside CharactersPage to preserve the Master-Detail layout.
- **Concepts explained:** Nested routes, Outlet, index route, shared layout.
- **TODO:** Configure BrowserRouter, Routes, Route, and Outlet.