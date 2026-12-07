# Varahi Flowers — UI review demo

A complete, clickable version of the Varahi Flowers shop and admin for client review.
**No database, no photo storage and no environment variables are needed.** All content comes from one TypeScript file.

## Demo admin login

Open `/admin` (there is also a "Shop admin" link in the footer).

| Email | Password |
|---|---|
| `admin@varahiflowers.com` | `varahi@2026` |

The login page shows these details and has a "Fill in demo login" button.

## What reviewers can check

**Shop:** home (banner, categories, bestsellers), Shop all (search, category filter, sort), 8 category pages, 48 product pages with sizes, cart, and "Send enquiry on WhatsApp" (opens WhatsApp with the full order typed out).

**Admin:** overview dashboard, products with quick price/stock edits, full product form with photo upload, bulk price adjustment, 16 sample enquiries with statuses and notes, categories, and settings.

Every admin action works. Changes are kept in server memory, so they are **temporary**: they reset whenever the site is redeployed or the server restarts. Enquiries sent from the cart appear in the admin the same way.

## Deploy on Vercel

1. Push this folder to GitHub and import it in Vercel (Next.js is detected automatically).
2. Click **Deploy**. No settings needed.
3. Optional: set `NEXT_PUBLIC_SITE_URL` to the deployed address so share cards and the sitemap use it.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000, admin at /admin
```

## Changing the demo content

Edit `src/lib/mock-data.ts`:
- `settings`: shop name, tagline, WhatsApp number, phone, hours, announcement bar
- `categories`: name, description, order
- `products`: name, category, prices and sizes, stock, featured, description
- `enquiries`: sample customer enquiries shown in the admin

The demo login is in `src/lib/demo.ts`. Products without a photo show drawn artwork chosen from the product name; to use real photos, put files in `public/images/` and list them in a product's `images`, e.g. `["/images/rose-bouquet.jpg"]`.

## Project map

```
src/
  lib/mock-data.ts    all demo content (catalogue, enquiries, settings)
  lib/store.ts        in-memory copy of the demo content that admin edits change
  app/(store)/        shop pages (home, shop, category, product, cart)
  app/admin/          admin login + panel
  app/api/            enquiry + admin endpoints, working against the demo store
  components/         store/, admin/, brand/ (drawn flowers and artwork)
```
