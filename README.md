# Plumora — bird farm, shop & avian care website

React 19 + TypeScript + Tailwind CSS v4 + Vite. Animations with Motion, smooth scrolling with Lenis, cart/wishlist with Zustand (saved in the browser).

```bash
npm install
npm run dev      # http://localhost:5370
npm run build    # production build in dist/
npm run preview
```

## Pages
Home · About · Services (+ detail pages) · Shop (+ product pages) · Cart · Checkout (3 steps) · Wishlist · Bird Library · Gallery · Journal (+ articles) · FAQ · Contact · Book a visit · 404

## Before taking real orders
1. **Order email** — set `ORDER_EMAIL` in `src/config.ts` (or add `VITE_ORDER_EMAIL` in Vercel → Settings → Environment Variables, then redeploy).
   Then place one test order: FormSubmit emails you a one-time activation link. Click it, and every order, booking and contact message arrives in your inbox from then on.
   Until the email is set, checkout refuses orders (with a "call us" message) instead of losing them.
2. **Payment details** — your PayPal.Me link, Zelle email/phone and $ChimeSign in `src/config.ts`. Customers see these after placing an order.
3. **Business details** — phone, email, address and hours in `src/data/site.ts`. Also replace the sample About-page story, team and stats with your real ones.
4. **Reviews** — add real customer reviews to a product's `reviews` list in `src/data/products.ts`, and real testimonials in `src/data/site.ts`. Stars, the Reviews tab and the testimonial section appear automatically.

## Christmas
The Christmas design (real Santa hat on the logo and headings, snowfall, Christmas Shop section, /christmas page, menu item, countdown) switches on automatically from 20 November and off after 31 December. Settings, the promo code (MERRYFLOCK, 10%), gift guide and delivery dates live in `src/data/christmas.ts`.

## Where to edit
- Daily good-news bar and "Today's pick" (one per weekday): `src/data/daily.ts`
- Products and shop categories: `src/data/products.ts`
- Services, species, journal posts, gallery: `src/data/content.ts`
- Payment logos: `public/payments/`
- Colours and fonts: `@theme` block in `src/index.css`
- Promo codes: `PROMOS` in `src/pages/Checkout.tsx` (default `FIRSTFLIGHT` = 15% off)

## Link previews
When the site link is shared, apps show the title, description and `public/og-image.jpg` (set in `index.html`). On Vercel the full site address is filled in automatically; if you add a custom domain, set the environment variable `SITE_URL` (for example `https://yourdomain.com`) and redeploy.

## Deploying on Vercel
Import the GitHub repo in Vercel — it detects Vite automatically (build `npm run build`, output `dist`). `vercel.json` handles page routing and caching.

Photos are hot-linked from the Unsplash CDN (free licence). Payment logos are from Wikimedia Commons and belong to their respective companies.
