import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, Gift } from 'lucide-react'
import { Button, Img, Reveal, SplitText } from './ui'
import { ChristmasCountdown, SantaHat, Snowfall } from './Christmas'
import { christmasPicks, christmasPromo } from '../data/christmas'
import { getProduct } from '../data/products'
import { money } from '../lib/img'

/** Home page "Christmas Shop" section: tree backdrop, snow, countdown and gift picks. */
export default function ChristmasShop() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const picks = christmasPicks.slice(0, 4).flatMap((s) => getProduct(s) ?? [])

  return (
    <section ref={ref} className="grain relative overflow-hidden bg-pine py-28 sm:py-36">
      <motion.div style={{ y }} className="absolute -inset-y-[15%] inset-x-0">
        <Img id="photo-1513208523717-6836c37c5289" alt="" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      <Snowfall density={0.9} />

      <div className="grid-cols-1 container-x relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Reveal><span className="eyebrow text-amber-soft">The Christmas Shop</span></Reveal>
          <h2 className="h-display relative mt-14 text-5xl leading-[1] sm:text-7xl">
            <SantaHat className="absolute -top-[0.62em] -left-[0.16em] z-10 w-[0.62em] -rotate-[20deg]" />
            <SplitText text="A very feathered Christmas." />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-lg text-lg text-cream/70">
              Gifts for every bird lover on your list — from hand-tamed budgies to cedar nest boxes and gift cards that arrive instantly.
              Use code <b className="font-mono tracking-widest text-amber">{christmasPromo.code}</b> for {christmasPromo.rate * 100}% off all December.
            </p>
          </Reveal>
          <Reveal delay={0.25} className="mt-10">
            <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-cream/50 uppercase">Christmas offer ends in</p>
            <ChristmasCountdown />
          </Reveal>
          <Reveal delay={0.35} className="mt-10 flex flex-wrap gap-4">
            <Button to="/christmas">Shop Christmas gifts</Button>
            <Button to="/shop/plumora-gift-card" variant="ghost">Send a gift card</Button>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {picks.map((p, i) => (
            <Reveal key={p.slug} delay={0.1 + i * 0.08} className={i % 2 ? 'mt-10' : ''}>
              <Link to={`/shop/${p.slug}`} className="group relative block aspect-[3/4] overflow-hidden rounded-3xl border border-white/10">
                <Img id={p.images[0]} alt={p.name} ratio={1.33} widths={[400, 700]} sizes="(min-width:1024px) 22vw, 45vw" className="h-full w-full object-cover duration-[1.2s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-berry px-3 py-1 text-[11px] font-bold tracking-wide text-cream"><Gift className="size-3.5" />Gift idea</span>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-semibold leading-tight">{p.name}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-sm text-amber">{money(p.price)}</span>
                    <ArrowUpRight className="size-5 text-cream/70 transition group-hover:rotate-45 group-hover:text-amber" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
