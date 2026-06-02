# The Artisan Kiln

Responsive one-page ceramic tile order form built for the Tile Expert test task.

## Stack

- Next.js
- TypeScript
- Tailwind CSS
- Redux Toolkit
- Vitest
- Framer Motion

## Features

- Mobile order form matching the provided vertical layout.
- Desktop layout with shopping cart, 6x6 design tool, design palette, and order summary.
- Redux-powered cart quantities, item removal, and design grid state.
- Dynamic subtotal, shipping, and grand total calculation.
- Checkout payment method switching and validation for required fields, email, card number, expiry, and CVV.
- Unit tests for cart calculation rules.

## Run Locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Quality Checks

```bash
pnpm test
pnpm build
```
