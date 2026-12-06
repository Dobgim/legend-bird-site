import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { Check, ChevronRight, Heart, Minus, Plus, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { Img, Reveal, Stars } from '../components/ui'
import ProductCard from '../components/ProductCard'
import { avgRating, getProduct, products } from '../data/products'
import { useShop } from '../store/shop'
import { money } from '../lib/img'

export default function Product() {
  const { slug } = useParams()
  const p = getProduct(slug ?? '')
  const [active, setActive] = useState(0)
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState<'details' | 'delivery' | 'reviews'>('details')
  const add = useShop((s) => s.add)
  const toggleWish = useShop((s) => s.toggleWish)
  const wished = useShop((s) => s.wishlist.includes(slug ?? ''))
  if (!p) return <Navigate to="/shop" replace />
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).concat(products.filter((x) => x.category !== p.category)).slice(0, 4)

  return (
    <>
      <section className="bg-cream pt-36 pb-24 text-ink">
        <div className="container-x">
          <nav className="flex items-center gap-1 text-sm text-ink/50" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-ink">Home</Link><ChevronRight className="size-3.5" />
            <Link to="/shop" className="hover:text-ink">Shop</Link><ChevronRight className="size-3.5" />
            <Link to={`/shop?category=${encodeURIComponent(p.category)}`} className="hover:text-ink">{p.category}</Link><ChevronRight className="size-3.5" />
            <span className="text-ink">{p.name}</span>
          </nav>

          <div className="grid-cols-1 mt-8 grid gap-12 lg:grid-cols-2">
            {/* Gallery */}
            <div className="flex flex-col-reverse gap-4 sm:flex-row">
              <div className="flex gap-3 sm:flex-col">
                {p.images.map((id, i) => (
                  <button key={id} onClick={() => setActive(i)} className={`size-20 overflow-hidden rounded-xl border-2 transition ${i === active ? 'border-ink' : 'border-transparent opacity-60 hover:opacity-100'}`} aria-label={`Image ${i + 1}`}>
                    <Img id={id} alt="" ratio={1} widths={[200]} sizes="80px" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <div className="relative aspect-[4/5] flex-1 overflow-hidden rounded-3xl bg-sand">
                <AnimatePresence initial={false}>
                  <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                    <Img id={p.images[active]} alt={p.name} eager ratio={1.25} widths={[600, 1000, 1400]} sizes="(min-width:1024px) 45vw, 100vw" className="h-full w-full object-cover" />
                  </motion.div>
                </AnimatePresence>
                {p.badge && <span className="absolute top-5 left-5 rounded-full bg-ink px-3 py-1 text-xs font-bold text-amber">{p.badge}</span>}
              </div>
            </div>

            {/* Info */}
            <div className="lg:pt-4">
              <p className="text-xs font-semibold tracking-[0.2em] text-bark uppercase">{p.category}</p>
              <h1 className="h-display mt-3 text-5xl leading-tight">{p.name}</h1>
              {p.reviews?.length ? <div className="mt-3 flex items-center gap-3"><Stars value={avgRating(p.reviews)} /><span className="text-sm text-ink/55">{avgRating(p.reviews).toFixed(1)} · {p.reviews.length} reviews</span></div> : null}
              <div className="mt-6 flex items-baseline gap-3">
                <span className="h-display text-4xl">{money(p.price)}</span>
                {p.compareAt && <span className="text-lg text-ink/40 line-through">{money(p.compareAt)}</span>}
                <span className="text-sm text-ink/50">/ {p.unit}</span>
              </div>
              <p className="mt-6 text-lg leading-relaxed text-ink/70">{p.short}</p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-ink/15">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-12 place-items-center" aria-label="Decrease"><Minus className="size-4" /></button>
                  <span className="w-8 text-center font-semibold tabular-nums">{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)} className="grid size-12 place-items-center" aria-label="Increase"><Plus className="size-4" /></button>
                </div>
                <motion.button whileTap={{ scale: 0.96 }} onClick={() => { add(p.slug, qty); setQty(1) }} className="flex-1 rounded-full bg-ink py-4 font-semibold text-cream transition hover:bg-moss sm:flex-none sm:px-10">
                  Add to cart · {money(p.price * qty)}
                </motion.button>
                <button onClick={() => toggleWish(p.slug)} className={`grid size-12 place-items-center rounded-full border transition ${wished ? 'border-ember bg-ember text-cream' : 'border-ink/15 hover:border-ink'}`} aria-label="Toggle wishlist" aria-pressed={wished}>
                  <Heart className={`size-5 ${wished ? 'fill-current' : ''}`} />
                </button>
              </div>
              <Link to="/checkout" onClick={() => add(p.slug, qty, false)} className="mt-3 block rounded-full bg-amber py-4 text-center font-semibold transition hover:bg-amber-soft">Buy it now</Link>

              <ul className="grid-cols-1 mt-8 grid gap-3 rounded-2xl bg-white p-5 text-sm sm:grid-cols-3">
                <li className="flex items-center gap-2"><Truck className="size-4 text-ember" />Free over $150</li>
                <li className="flex items-center gap-2"><ShieldCheck className="size-4 text-ember" />7-day guarantee</li>
                <li className="flex items-center gap-2"><RotateCcw className="size-4 text-ember" />Easy returns</li>
              </ul>

              {/* Tabs */}
              <div className="mt-10">
                <div className="flex gap-6 border-b border-ink/10">
                  {(p.reviews?.length ? (['details', 'delivery', 'reviews'] as const) : (['details', 'delivery'] as const)).map((t) => (
                    <button key={t} onClick={() => setTab(t)} className={`relative pb-3 text-sm font-semibold capitalize transition ${tab === t ? 'text-ink' : 'text-ink/45 hover:text-ink'}`}>
                      {t}
                      {tab === t && <motion.span layoutId="ptab" className="absolute inset-x-0 -bottom-px h-0.5 bg-ink" />}
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="pt-6 text-ink/70">
                    {tab === 'details' && (
                      <>
                        <p className="leading-relaxed">{p.description}</p>
                        <ul className="grid-cols-1 mt-5 grid gap-2 sm:grid-cols-2">{p.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-leaf" />{f}</li>)}</ul>
                      </>
                    )}
                    {tab === 'delivery' && <p className="leading-relaxed">Supplies ship within 1–2 working days. Live birds are delivered by our own drivers in ventilated carriers on scheduled days within 150 km — we’ll call to arrange a time. Pay securely with PayPal, Zelle, Chime or a Plumora gift card.</p>}
                    {tab === 'reviews' && (
                      <div className="space-y-5">
                        {p.reviews?.map((r) => (
                          <div key={r.name + r.text} className="rounded-2xl bg-white p-5"><div className="flex items-center justify-between"><b className="text-ink">{r.name}</b><Stars value={r.rating} /></div><p className="mt-2">{r.text}</p></div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand py-24 text-ink">
        <div className="container-x">
          <Reveal><h2 className="h-display text-4xl">You may also like</h2></Reveal>
          <div className="grid-cols-1 mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r, i) => <ProductCard key={r.slug} p={r} i={i} />)}
          </div>
        </div>
      </section>
    </>
  )
}
