# Plumora — bird farm, shop & avian care website

React 19 + TypeScript + Tailwind CSS v4 + Vite. Animations with Motion, smooth scrolling with Lenis, cart/wishlist with Zustand (saved in the browser).

```bash
npm install
npm run dev      # http://localhost:5370
npm run build    # production build in dist/
npm run preview
```

## Pages
Home · About · Services (+ detail pages) · Shop (+ product pages) · Cart · Checkout · Wishlist · Bird Library · Gallery · Journal (+ articles) · FAQ · Contact · Book a visit · 404

## Before taking real orders
1. **Order email** — set  in  (or add  in Vercel → Settings → Environment Variables, then redeploy).
   Place one test order afterwards: FormSubmit emails you a one-time activation link. Click it, and every order, booking and contact message arrives in your inbox from then on.
   Until the email is set, checkout refuses orders (with a “call us” message) instead of losing them.
2. **Payment details** — your PayPal.Me link, Zelle email/phone and  in . Customers see these after placing an order.
3. **Business details** — phone, email, address, hours in . Also replace the sample About-page story, team and stats with your real ones.
4. **Reviews** — add real customer reviews to a product's  list in , and real testimonials in . Stars, the Reviews tab and the testimonial section appear automatically.

## Where to edit
- Daily good-news bar and “Today’s pick” (one per weekday): - Products and shop categories: - Services, species, journal posts, gallery: - Payment logos: - Colours and fonts:  block in - Promo codes:  in  (default  = 15% off)

## Deploying on Vercel
Import the GitHub repo in Vercel — it detects Vite automatically (build , output ).  handles page routing and caching.

Photos are hot-linked from the Unsplash CDN (free licence). Payment logos are from Wikimedia Commons and belong to their respective companies.
