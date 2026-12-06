import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router'
import { ArrowLeft, ShoppingBag, Trash2 } from 'lucide-react'
import { Img } from '../components/ui'
import { QtyStepper, ShippingBar } from '../components/CartDrawer'
import ProductCard from '../components/ProductCard'
import { useCartTotals, useShop } from '../store/shop'
import { products } from '../data/products'
import { money } from '../lib/img'

export default function Cart() {
  const { lines, subtotal, shipping, total, count } = useCartTotals()
  const remove = useShop((s) => s.remove)
  const clear = useShop((s) => s.clear)
  const suggestions = products.filter((p) => !lines.some((l) => l.slug === p.slug)).slice(0, 4)

  return (
    <>
      <section className="bg-cream pt-40 pb-24 text-ink">
        <div className="container-x">
          <h1 className="h-display text-5xl sm:text-6xl">Your cart</h1>
          <p className="mt-2 text-ink/55">{count} {count === 1 ? 'item' : 'items'}</p>

          {lines.length === 0 ? (
            <div className="mt-12 rounded-3xl bg-white py-20 text-center">
              <div className="mx-auto grid size-20 animate-float place-items-center rounded-full bg-sand"><ShoppingBag className="size-8 text-bark" /></div>
              <p className="h-display mt-6 text-3xl">Your nest is empty</p>
              <Link to="/shop" className="mt-6 inline-flex rounded-full bg-ink px-7 py-3.5 font-semibold text-cream transition hover:bg-moss">Start shopping</Link>
            </div>
          ) : (
            <div className="grid-cols-1 mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
              <div>
                <ul className="divide-y divide-ink/10 rounded-3xl bg-white px-4 sm:px-6">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li key={l.slug} layout exit={{ opacity: 0, height: 0 }} className="flex gap-3 py-5 sm:gap-5 sm:py-6">
                        <Link to={`/shop/${l.slug}`} className="size-20 shrink-0 overflow-hidden rounded-2xl bg-sand sm:size-28">
                          <Img id={l.product.images[0]} alt={l.product.name} ratio={1} widths={[240]} sizes="112px" className="h-full w-full object-cover" />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex justify-between gap-3">
                            <div className="min-w-0">
                              <Link to={`/shop/${l.slug}`} className="font-semibold hover:text-ember">{l.product.name}</Link>
                              <p className="text-sm text-ink/50">{money(l.product.price)} · {l.product.unit}</p>
                            </div>
                            <p className="font-semibold">{money(l.total)}</p>
                          </div>
                          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                            <QtyStepper slug={l.slug} qty={l.qty} />
                            <button onClick={() => remove(l.slug)} className="flex items-center gap-1 p-1 text-sm text-ink/45 hover:text-ember" aria-label={`Remove ${l.product.name}`}><Trash2 className="size-4" /><span className="hidden sm:inline">Remove</span></button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="mt-5 flex justify-between text-sm">
                  <Link to="/shop" className="flex items-center gap-2 font-semibold hover:text-ember"><ArrowLeft className="size-4" />Continue shopping</Link>
                  <button onClick={clear} className="text-ink/45 hover:text-ember">Clear cart</button>
                </div>
              </div>

              <aside className="h-fit rounded-3xl bg-ink p-7 text-cream lg:sticky lg:top-28">
                <h2 className="h-display text-2xl">Order summary</h2>
                <div className="mt-5"><ShippingBar subtotal={subtotal} dark /></div>
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between"><dt className="text-cream/60">Subtotal</dt><dd>{money(subtotal)}</dd></div>
                  <div className="flex justify-between"><dt className="text-cream/60">Delivery</dt><dd>{shipping ? money(shipping) : 'Free'}</dd></div>
                  <div className="flex justify-between border-t border-white/10 pt-3 text-lg font-semibold"><dt>Total</dt><dd>{money(total)}</dd></div>
                </dl>
                <p className="mt-3 text-xs text-cream/45">Have a promo code? Apply it at checkout.</p>
                <Link to="/checkout" className="mt-6 block rounded-full bg-amber py-4 text-center font-semibold text-ink transition hover:bg-amber-soft">Proceed to checkout</Link>
              </aside>
            </div>
          )}
        </div>
      </section>
      <section className="bg-sand py-24 text-ink">
        <div className="container-x">
          <h2 className="h-display text-4xl">Popular with our keepers</h2>
          <div className="grid-cols-1 mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{suggestions.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}</div>
        </div>
      </section>
    </>
  )
}
