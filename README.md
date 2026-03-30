# Cafe Checkout

A small cafe checkout app built with React, TypeScript, Redux Toolkit, and a local mocked API. It supports fuzzy menu search, sorting, cart management with drink sizes, checkout totals with a 10% service charge, and timestamped receipts.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Run the test suite:

   ```bash
   npm test
   ```

4. Build for production:

   ```bash
   npm run build
   ```

## Design decisions

### State shape

- `menu` stores fetched products, async status, fetch errors, the active search term, and the active sort option.
- `cart` stores the current order items plus the most recent receipt generated during checkout.
- Totals are derived through selectors so subtotal, service charge, and final total stay consistent everywhere in the UI.

### Component structure

- `SearchControls` handles the menu search and sort controls.
- `ProductCard` renders each menu item and lets users pick drink sizes before adding items to the cart.
- `CartItemRow` handles quantity controls and item removal.
- `OrderSummary` and `ReceiptPanel` keep checkout math and receipt display isolated from the page shell.

### API and data handling

- The menu is loaded via an async thunk from `public/api/menu.json`, which acts as a lightweight mocked API for local development.
- Duplicate menu entries are removed in the thunk flow using the combination of `name + price + category`.
- Fuzzy search is implemented as a case-insensitive subsequence match across name, category, and price values.

### Testing approach

- Unit coverage includes search helper behavior and cart reducer behavior.
- Component coverage uses React Testing Library with Vitest to verify mocked menu loading, deduplication, search, and cart interaction.
- Vitest was used instead of Jest because it integrates naturally with Vite while keeping a Jest-like testing API.

## Known limitations

- The mock API is static and local, so there is no persistence layer or admin editing workflow.
- Receipt history is limited to the most recent checkout and resets on page refresh.
- The fuzzy search is intentionally simple and predictable; it does not score results or rank partial matches.
