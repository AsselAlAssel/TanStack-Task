# TASK: Server state done right with TanStack Query

**Template:** `react-practice` · **Time:** about 3 hours · **Deadline:** ____

## Why this task
You had the best result in this round, and you already separate Redux from TanStack Query. The next step: one source of truth for server data, and updating the UI after a change without refetching everything.

## What to build
1. **Products with TanStack Query.** Replace the `useEffect` fetches with `useQuery`. Use clear keys: `['products', filters]` and `['product', id]`.
   - Filters (search, category) are part of the key and use the API (`?q=`, `?category=`).
   - `placeholderData: keepPreviousData` so the list does not flash while filtering.
2. **Product details with initial data from the list.** When opening a product from the list, show it immediately using data already in the cache (`initialData` from the `['products', ...]` queries), then refresh in the background.
3. **Edit price with an optimistic update** (on the details page, `PATCH /products/:id`):
   - `onMutate`: cancel queries, save the old value, update the cache right away.
   - `onError`: roll back. Test it by stopping the API before saving.
   - `onSettled`: `invalidateQueries` for that product **and** only the list queries, not everything.
4. **Redux only for UI state.** Keep `ui.cartOpen` in Redux and add a small cart drawer. **No server data in Redux.**

## Done when
- [ ] No product data is stored in Redux or in `useState`.
- [ ] The details page shows instantly when opened from the list.
- [ ] Price changes show instantly and roll back on failure.
- [ ] After saving, only the related queries refetch (check React Query Devtools: `@tanstack/react-query-devtools`).
- [ ] `NOTES.md` answers the questions below.

## NOTES.md
1. What goes wrong when server data is copied into Redux?
2. `invalidateQueries` vs `refetch` vs `setQueryData`: when do you use each?
3. `initialData` vs `placeholderData`.
4. In Next.js, how would you prefetch on the server and hydrate on the client? (short, no code needed)

## Then
A short interview about your code.
