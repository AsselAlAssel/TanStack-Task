# NOTES

## 1. What goes wrong when server data is copied into Redux?

- **Two sources of truth.** The server owns the data. The Redux copy goes stale as soon as someone else changes it, and nothing tells us.
- **We rebuild what TanStack Query gives for free:** loading and error flags, caching, de-duplicated requests, background refetch, retries, garbage collection. Every one of these becomes hand-written reducers and thunks, and bugs.
- **Updates get hard.** After a mutation we must remember to patch or refetch every place that copied the data (list, details, cart). Optimistic update and rollback are much harder to get right.
- **The copy never expires.** Data stays in the store forever unless we clear it by hand.

In this app Redux holds only UI/client state: `ui.cartOpen`, the login popup, the logged-in user, and the cart's product **ids**. Names and prices in the cart come from React Query (`useCartItem`), so a price change shows in the cart too.

## 2. `invalidateQueries` vs `refetch` vs `setQueryData`

- **`invalidateQueries`**: "this data may be wrong, get it again." It marks matching queries stale and refetches the ones on screen. Use it after a mutation, when the server is the truth. It matches by key prefix, so it can target a group.
  In `onSettled` of the price edit I call it for `["product", id]` and `["products"]` (all list queries, but not `["product", ...]`).
- **`refetch`**: run one specific query's fetch right now (for example a "Refresh" button). It does not look at other queries.
- **`setQueryData`**: write to the cache directly, with no request. Use it when we already know the new value: optimistic updates (`onMutate`), rollback (`onError`), or saving the response a mutation returns.

Rule of thumb: `setQueryData` for what we already know, `invalidateQueries` to confirm with the server, `refetch` for a manual "reload this one".

## 3. `initialData` vs `placeholderData`

- **`initialData`** is real cached data. It is stored under the query key, so `isPending` is false and it counts as loaded. The query may still refetch in the background depending on `staleTime`.
  Used on the details page: the product is read from the cached `["products", ...]` lists, so it shows instantly.
- **`placeholderData`** is fake, temporary data. It is not written to the cache, and it is shown only while the real data loads (`isPlaceholderData` is true).
  Used on the products list: `keepPreviousData` keeps the old list on screen while a new search or category loads.

Use `initialData` when the data is real and complete enough to trust. Use `placeholderData` when it is only a stand-in.

## 4. Next.js: prefetch on the server and hydrate on the client

In a server component, create a new `QueryClient` for each request and `await prefetchQuery` with the same key the client uses. Then wrap the client part in `<HydrationBoundary state={dehydrate(queryClient)}>`. The client `useQuery` with that key finds the data already in the cache, so there is no loading flash and no first request. Set a `staleTime` above 0, or the client refetches right away.
