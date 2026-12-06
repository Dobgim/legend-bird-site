import { motion } from 'motion/react'
import { Link } from 'react-router'
import { Heart, Plus } from 'lucide-react'
import { avgRating, type Product } from '../data/products'
import { useShop } from '../store/shop'
import { money } from '../lib/img'
import { Img, Stars } from './ui'

const badgeColor = { Bestseller: 'bg-amber text-ink', New: 'bg-leaf text-ink', Sale: 'bg-ember text-cream', Limited: 'bg-ink text-cream' }

export default function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  const add = useShop((s) => s.add)
  const toggleWish = useShop((s) => s.toggleWish)
  const wished = useShop((s) => s.wishlist.includes(p.slug))

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay: (i % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
        <Link to={`/shop/${p.slug}`} aria-label={p.name}>
          <Img id={p.images[0]} alt={p.name} ratio={1.25} widths={[400, 700]} sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="h-full w-full object-cover duration-[1.2s] group-hover:scale-110" />
          {p.images[1] && (
            <Img id={p.images[1]} alt="" ratio={1.25} widths={[400, 700]} sizes="(min-width:1024px) 25vw, 50vw" className="absolute inset-0 h-full w-full object-cover !opacity-0 transition-opacity duration-700 group-hover:!opacity-100" />
          )}
        </Link>
        {p.badge && <span className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide ${badgeColor[p.badge]}`}>{p.badge}</span>}
        <button
          onClick={() => toggleWish(p.slug)}
          className={`absolute top-3 right-3 grid size-9 place-items-center rounded-full backdrop-blur transition ${wished ? 'bg-ember text-cream' : 'bg-cream/80 text-ink hover:bg-cream'}`}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={wished}
        >
          <Heart className={`size-4 ${wished ? 'fill-current' : ''}`} />
        </button>
        <button
          onClick={() => add(p.slug)}
          className="absolute inset-x-3 bottom-3 flex translate-y-[130%] items-center justify-center gap-2 rounded-full bg-ink/90 py-3 text-sm font-semibold text-cream backdrop-blur transition-transform duration-500 ease-out-expo group-hover:translate-y-0 focus:translate-y-0 max-lg:translate-y-0"
        >
          <Plus className="size-4" /> Add to cart
        </button>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-bark uppercase">{p.category}</p>
          <Link to={`/shop/${p.slug}`} className="mt-1 block font-semibold leading-snug text-ink transition hover:text-ember">{p.name}</Link>
          {p.reviews?.length ? <div className="mt-1.5 flex items-center gap-2 text-ink"><Stars value={avgRating(p.reviews)} /><span className="text-xs text-ink/45">({p.reviews.length})</span></div> : null}
        </div>
        <div className="text-right">
          <p className="font-semibold text-ink">{money(p.price)}</p>
          {p.compareAt && <p className="text-xs text-ink/40 line-through">{money(p.compareAt)}</p>}
          <p className="text-[11px] text-ink/45">{p.unit}</p>
        </div>
      </div>
    </motion.article>
  )
}
