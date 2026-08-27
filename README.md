# NICE — Mini E-Commerce Store

A small React storefront built for the Week 1–3 final assessment. Users can
browse products, search and filter by category, view product details, manage
a cart, and complete checkout with form validation and an API request.

## API used

[DummyJSON](https://dummyjson.com) — no backend or API key required.

| Purpose | Endpoint |
|---|---|
| List products | `GET /products` |
| One product | `GET /products/:id` |
| Search | `GET /products/search?q=` |
| Categories | `GET /products/categories` |
| Filter by category | `GET /products/category/:slug` |
| Place order (practice) | `POST /products/add` |

## Project structure

```
src/
  components/   Navbar, ProductCard, CartItem, Button, Input, Loader, StateMessage, ProtectedRoute
  pages/        Home, ProductDetails, Cart, Checkout, Login
  context/      CartContext, ThemeContext, AuthContext
  App.jsx       Routes only — no page logic lives here
  main.jsx      Entry point, wraps App in BrowserRouter + providers
```

## How the pieces fit together

- **Home** — `useEffect` fetches products (or search/category results) into
  `useState`, then `map()`s them into `ProductCard`s. Search and category are
  stored in the URL (`?q=` / `?category=`) so results are shareable/bookmarkable.
- **ProductDetails** — fetches a single product by the `:id` route param.
- **Cart** — reads shared state from `CartContext`; quantity +/- and remove
  update that context directly.
- **Login** — posts credentials to DummyJSON's `/auth/login`. Use test account
  `emilys` / `emilyspass` (more at dummyjson.com/users). On success, saves the
  user to `AuthContext` and redirects back to wherever the user was headed.
- **ProtectedRoute** — wraps `/checkout`. If there's no logged-in user, it
  redirects to `/login` and remembers the original destination so Login can
  send the user straight back after signing in.
- **Checkout** — controlled form with validation before submit, `POST`s the
  order to DummyJSON's practice endpoint, and shows loading/success/error states.
- **Loading / error / empty states** — every fetch-driven page shows a
  `Loader` while pending, a `StateMessage` on failure or empty results.

## Setup

```bash
npm install
npm run dev        # start local dev server
npm run build       # production build
```

## Postman

See `postman_collection.json` in the project root — import it into Postman to
run every required request (GET list/one/search/categories, POST, PATCH, DELETE).

## Notes

- DummyJSON simulates POST/PATCH/DELETE — responses look real but nothing is
  permanently saved on their server, per their own docs.
- Cart state is in-memory (React state) and resets on page refresh