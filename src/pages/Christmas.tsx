import { motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, Copy, Gift, Truck } from 'lucide-react'
import { Button, Heading, Img, Reveal, SplitText } from '../components/ui'
import { ChristmasCountdown, SantaHat, Snowfall } from '../components/Christmas'
import ProductCard from '../components/ProductCard'
import CTA from '../components/CTA'
import { christmasPicks, christmasPromo, deadlines, giftGuide } from '../data/christmas'
import { getProduct } from '../data/products'

export default function Christmas() {
  const [copied, setCopied] = useState(false)
  const picks = christmasPicks.flatMap((s) => getProduct(s) ?? [])

  return (
    <>
      {/* Hero */}
      <section className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-pine pt-36 pb-20">
        <div className="absolute inset-0">
          <Img id="photo-1481366574263-f643ed72bccc" alt="" eager widths={[800, 1400, 2200]} className="h-full w-full animate-kenburns object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        </div>
        <Snowfall density={1.2} />
        <div className="grid-cols-1 container-x relative grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <motion.span initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="eyebrow text-amber-soft">Christmas at Plumora</motion.span>
            <h1 className="h-display relative mt-16 text-5xl leading-[0.98] sm:text-7xl lg:text-8xl">
              <SantaHat className="absolute -top-[0.62em] -left-[0.16em] z-10 w-[0.62em] -rotate-[20deg]" />
              <SplitText text="Gifts that make spirits soar." delay={0.1} />
            </h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className="mt-6 max-w-xl text-lg text-cream/75">
              Thirty-one days of Christmas on the farm: hand-picked gifts, festive delivery dates and {christmasPromo.rate * 100}% off everything until the countdown ends.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8 }} className="mt-10">
              <ChristmasCountdown />
            </motion.div>
          </div>

          {/* Offer card */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.9 }} className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-8 backdrop-blur-xl">
            <div className="absolute -top-16 -right-16 size-48 rounded-full bg-berry/40 blur-3xl" />
            <div className="relative">
              <span className="grid size-14 place-items-center rounded-2xl bg-berry"><Gift className="size-6" /></span>
              <p className="h-display mt-6 text-4xl leading-tight">{christmasPromo.rate * 100}% off everything</p>
              <p className="mt-2 text-cream/65">Birds, feed, coops, gift cards — all December long.</p>
              <button
                onClick={() => { navigator.clipboard?.writeText(christmasPromo.code); setCopied(true) }}
                className="mt-6 flex w-full items-center justify-between rounded-2xl border-2 border-dashed border-amber/60 px-5 py-4 font-mono text-xl font-bold tracking-[0.3em] text-amber transition hover:border-amber"
              >
                {christmasPromo.code}
                <span className="flex items-center gap-2 font-sans text-xs font-semibold tracking-normal text-cream/70"><Copy className="size-4" />{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <div className="mt-6"><Button onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })} className="w-full">Shop the collection</Button></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gift guide */}
      <section className="bg-cream py-28 text-ink">
        <div className="container-x">
          <Heading light eyebrow="Gift guide" title="A present for every bird lover." />
          <div className="grid-cols-1 mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {giftGuide.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.08}>
                <Link to={g.to} className="group relative block aspect-[3/4] overflow-hidden rounded-3xl">
                  <Img id={g.image} alt={g.title} ratio={1.33} widths={[400, 700]} sizes="(min-width:1024px) 25vw, 50vw" className="h-full w-full object-cover duration-[1.2s] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-cream">
                    <h3 className="h-display text-2xl">{g.title}</h3>
                    <p className="mt-1 text-sm text-cream/70">{g.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber">Explore <ArrowUpRight className="size-4 transition group-hover:rotate-45" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Collection */}
      <section id="collection" className="scroll-mt-24 bg-sand py-28 text-ink">
        <div className="container-x">
          <Heading light center eyebrow="The Christmas collection" title="Wrapped, ribboned and ready to fly." text={`Use code ${christmasPromo.code} at checkout for ${christmasPromo.rate * 100}% off.`} />
          <div className="grid-cols-1 mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {picks.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}
          </div>
        </div>
      </section>

      {/* Delivery deadlines */}
      <section className="relative overflow-hidden bg-ink py-28">
        <Snowfall density={0.5} />
        <div className="container-x relative">
          <Heading center eyebrow="Order by" title="Christmas delivery dates." text="Order by these dates and it arrives before Christmas Day." />
          <div className="grid-cols-1 relative mt-16 grid gap-6 md:grid-cols-4">
            {deadlines.map((d, i) => (
              <Reveal key={d.date} delay={i * 0.1}>
                <div className="h-full rounded-3xl border border-white/10 bg-moss p-7 transition duration-500 hover:-translate-y-2 hover:border-amber/40">
                  <Truck className="size-6 text-amber" />
                  <p className="h-display mt-5 text-4xl text-amber">{d.date}</p>
                  <h3 className="mt-2 font-bold">{d.title}</h3>
                  <p className="mt-2 text-sm text-cream/55">{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Still searching for the perfect gift?" text="A Plumora gift card arrives instantly by email and can be spent on birds, feed, coops or vet care." image="photo-1546512347-b93b3f59e231" />
    </>
  )
}
