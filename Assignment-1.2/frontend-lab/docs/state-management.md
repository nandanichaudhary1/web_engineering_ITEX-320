
# Assignment 1.4 - State Management

## 1. Server State vs Client State

Server state is data that comes from an external server or database. Examples include users, products and orders. It needs fetching, caching and synchronization. TanStack Query manages this type of state.

Client state is data used to control the frontend interface. Examples include selected themes, open modals and grid/list preferences. It can be managed using useState, Context or Zustand.

## 2. Why choose Redux Toolkit over Zustand?

Redux Toolkit is useful when an application has complex global state shared across many components and teams. It provides a structured approach to managing state, middleware and powerful developer tools.

Zustand is simpler and requires less setup, making it suitable for smaller UI state requirements.

## 3. What does staleTime do?

staleTime defines how long fetched data is considered fresh.

In this project, staleTime is set to 30,000 milliseconds (30 seconds). During this period, TanStack Query can reuse cached data without immediately refetching it when a component mounts.

## 4. Why use invalidateQueries?

When a real server is the source of truth, invalidateQueries marks cached data as stale. Active queries can then refetch the latest data from the server.

JSONPlaceholder does not permanently save created users, so this project uses setQueryData to update the cache manually after creating a user.

## 5. Tools used

- TanStack Query: Server state fetching and caching.
- React Query DevTools: Inspecting cached queries.
- Zustand: Managing grid/list view and search UI state.
- JSONPlaceholder: Public mock API for users.
