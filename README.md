# React Practice Store

A small store app for a practice task. It already runs. Your personal task is in **TASK.md**.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

- The app opens on http://localhost:5173
- A mock API runs on http://localhost:4000 (json-server). It answers slowly on purpose (600 ms), so loading states are visible.

## Mock API

| Route | What it returns |
|---|---|
| `GET /products` | All products. Supports `?q=`, `?category=`, `?_page=&_limit=` |
| `GET /products/:id` | One product |
| `PATCH /products/:id` | Change a product, e.g. `{ "price": 20 }` |
| `GET /users?email=&password=` | Practice login (not real auth) |
| `GET/POST/DELETE /favorites` | Favorites list |
| `GET/POST /orders` | Orders |

Test users:

| Email | Password | Role |
|---|---|---|
| admin@example.com | admin123 | admin |
| user@example.com | user123 | user |
| admin.lina@example.com | lina123 | user |

The data lives in `db.json`. To reset it, undo your changes to that file with git.

## Project layout

```
src/
  api/client.js        axios instance
  store/index.js       Redux store (has a small ui slice)
  pages/               the pages
  components/          shared components
```

## How to submit

1. On GitHub, click **Use this template** to make your own copy, then clone it.
2. Commit as you work (small commits with clear messages).
3. Fill in **NOTES.md** if your task asks for it.
4. Send us your repository link.
