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

## Where to edit
- Business name, phone, email, address, hours, socials, testimonials, FAQ: `src/data/site.ts`
- Products and shop categories: `src/data/products.ts`
- Services, species, journal posts, gallery: `src/data/content.ts`
- Colours and fonts: `@theme` block in `src/index.css`
- Promo codes: `PROMOS` in `src/pages/Checkout.tsx` (default `FIRSTFLIGHT` = 15% off)

Contact details are placeholders. Forms (contact, booking, checkout) show a confirmation but do not send anywhere yet — connect them to email, WhatsApp or a backend before launch.

Photos are hot-linked from the Unsplash CDN (free licence); photographers are credited in the gallery.
