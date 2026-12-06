import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { PageHero } from '../components/ui'
import ProductCard from '../components/ProductCard'
import { categories, products, type Category } from '../data/products'

const sorts = { featured: 'Featured', 'price-asc': 'Price: low to high', 'price-desc': 'Price: high to low', rating: 'Top rated' } as const
type Sort = keyof typeof sorts

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') as Category | null
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<Sort>('featured')

  const list = useMemo(() => {
    let l = products.filter((p) => (!category || p.category === category) && (p.name + p.short + p.category).toLowerCase().includes(q.toLowerCase()))
    if (sort === 'price-asc') l = [...l].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') l = [...l].sort((a, b) => b.price - a.price)
    if (sort === 'rating') l = [...l].sort((a, b) => b.rating - a.rating)
    return l
  }, [category, q, sort])

  const setCat = (c: Category | null) => setParams(c ? { category: c } : {}, { replace: true })

  return (
    <>
      <PageHero eyebrow="The farm shop" title="Birds, eggs & everything they need." image="photo-1641893638805-5942e0afbec4" text="Free delivery over $150 · Pay on delivery · 7-day health guarantee on live birds." />

      <section className="bg-cream pt-10 pb-28 text-ink">
        <div className="container-x">
          {/* Toolbar */}
          <div className="sticky top-20 z-30 -mx-5 border-b border-ink/10 bg-cream/90 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
                {[null, ...categories.map((c) => c.name)].map((c) => {
                  const active = category === c
                  return (
                    <button key={c ?? 'all'} onClick={() => setCat(c)} className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${active ? 'text-cream' : 'text-ink/60 hover:text-ink'}`}>
                      {active && <motion.span layoutId="shop-cat" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                      <span className="relative">{c ?? 'All'}</span>
                    </button>
                  )
                })}
              </div>
              <div className="flex gap-3">
                <label className="relative flex-1 lg:w-64">
                  <span className="sr-only">Search products</span>
                  <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink/40" />
                  <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the shop…" className="field rounded-full pl-11" />
                  {q && <button onClick={() => setQ('')} className="absolute top-1/2 right-3 -translate-y-1/2 text-ink/40 hover:text-ink" aria-label="Clear search"><X className="size-4" /></button>}
                </label>
                <label className="relative">
                  <span className="sr-only">Sort by</span>
                  <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink/40" />
                  <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field cursor-pointer appearance-none rounded-full pr-6 pl-11">
                    {Object.entries(sorts).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </label>
              </div>
            </div>
          </div>

          <p className="mt-8 text-sm text-ink/50">{list.length} {list.length === 1 ? 'product' : 'products'}{category ? ` in ${category}` : ''}</p>

          <motion.div layout className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.div key={p.slug} layout exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}>
                  <ProductCard p={p} i={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {list.length === 0 && (
            <div className="py-24 text-center">
              <p className="h-display text-3xl">No birds found there.</p>
              <p className="mt-2 text-ink/60">Try a different search or category.</p>
              <button onClick={() => { setQ(''); setCat(null) }} className="mt-6 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream">Reset filters</button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
