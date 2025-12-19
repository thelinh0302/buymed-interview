# test-buymed

## How to run

- Node 18+
- Install deps: `npm install`
- Start dev server: `npm run dev`
- Open the URL printed by Vite (typically http://localhost:5173)

## Task 1 – Responsive "Product Search & Order" Web Page

This app implements the Buymed screening test Task 1 as a single-page UI.

### Features
- Product List with name, category, price, and "Rx" badge when `isPrescription` is true
- Search by name and filter by category
- Per-row quantity controls (0–99) with buttons and direct input
- Order Summary shows selected SKUs with quantity, per-item subtotal, and grand total
- Responsive layout
  - Mobile: single-column layout, cart summary below the list
  - Desktop: two-column layout (products + cart summary)
- UX & Error Handling
  - Graceful empty-state when no results match
  - Disabled controls when quantity is at min/max

### State management & architecture
- The page is implemented in `src/features/shop/ProductSearchOrderPage.tsx`
- Local product data lives in `src/features/shop/data.ts`
- Types in `src/features/shop/types.ts`
- Components:
  - Filters: search + category select
  - ProductTable: renders list and headers
  - ProductRow: per-product information, Rx badge, quantity controls
  - CartSummary: renders selected items and totals
- State kept in the page component:
  - `search` and `category` filter the in-memory `SAMPLE_PRODUCTS`
  - `quantities: Record<number, number>` stores per-product quantity (0–99)
  - Derived values using `useMemo`: `filtered` list and `cartItems` for summary

### Responsive design
- Tailwind utilities and a simple `grid` layout:
  - `grid grid-cols-1` for mobile, `lg:grid-cols-3` for desktop
  - Product list spans `lg:col-span-2`, summary occupies the remaining column
- Spacing and color tokens follow Tailwind defaults; dark mode respects OS preference.

### Notes
- TailwindCSS v4 with `@tailwindcss/postcss` is configured in `postcss.config.js`
- Vite + React + TypeScript scaffold
