# Star Marketing

AI marketing studio site for **Star Marketing**, owned by **Marta Beňáková**.

Payments are processed through **FlowPOS**.

## Develop

```bash
npm install
cp .env.example .env
```

Add your FlowPOS API key to `.env` (`Settings → API keys` in the FlowPOS dashboard), then:

```bash
npm run dev
```

## Build

```bash
npm run build
npm start
```

`SITE_URL` must be an `https://` address before FlowPOS can return customers to `/payment/complete`.

## Pages

- `/` — Home
- `/services` — All AI services in detail
- `/services/:id` — Individual service pages
- `/about` — Owner and studio
- `/contact` — Enquiry form
- `/payment` — Checkout, then redirect to FlowPOS
- `/payment/complete` — FlowPOS return page

Update contact details in `src/data/company.ts`.
Keep `server/catalog.mjs` prices aligned with `src/data/services.ts`.
