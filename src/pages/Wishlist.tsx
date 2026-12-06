import { Link } from 'react-router'
import { Heart } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'
import { useShop } from '../store/shop'

export default function Wishlist() {
  const wishlist = useShop((s) => s.wishlist)
  const add = useShop((s) => s.add)
  const items = products.filter((p) => wishlist.includes(p.slug))
  return (
    <section className="min-h-screen bg-cream pt-40 pb-24 text-ink">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="h-display text-5xl sm:text-6xl">Wishlist</h1>
            <p className="mt-2 text-ink/55">{items.length} saved {items.length === 1 ? 'item' : 'items'}</p>
          </div>
          {items.length > 0 && (
            <button onClick={() => items.forEach((p) => add(p.slug))} className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition hover:bg-moss">Add all to cart</button>
          )}
        </div>
        {items.length === 0 ? (
          <div className="mt-12 rounded-3xl bg-white py-20 text-center">
            <div className="mx-auto grid size-20 animate-float place-items-center rounded-full bg-sand"><Heart className="size-8 text-ember" /></div>
            <p className="h-display mt-6 text-3xl">Nothing saved yet</p>
            <p className="mt-2 text-ink/60">Tap the heart on any product to keep it here.</p>
            <Link to="/shop" className="mt-6 inline-flex rounded-full bg-ink px-7 py-3.5 font-semibold text-cream">Explore the shop</Link>
          </div>
        ) : (
          <div className="grid-cols-1 mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{items.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}</div>
        )}
      </div>
    </section>
  )
}
