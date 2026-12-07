import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, BadgeCheck, Bed, Egg, Home as HomeIcon, Leaf, Quote, ShieldCheck, Sprout, Stethoscope, Trees, Truck } from 'lucide-react'
import { Button, Counter, Heading, Img, Marquee, Reveal, SplitText, Stars } from '../components/ui'
import ProductCard from '../components/ProductCard'
import CTA from '../components/CTA'
import ChristmasShop from '../components/ChristmasShop'
import { Snowfall } from '../components/Christmas'
import { isChristmasSeason } from '../data/christmas'
import { categories, getProduct, products } from '../data/products'
import { useDaily } from '../data/daily'
import { money } from '../lib/img'
import { gallery, posts, services, species } from '../data/content'
import { site, stats, testimonials } from '../data/site'

const slides = [
  { id: 'photo-1763517174761-ace8f989c797', label: 'Poultry', title: 'Raised with care, from shell to sky.' },
  { id: 'photo-1586768045025-f7cacc295831', label: 'Pet birds', title: 'Companions with colour & character.' },
  { id: 'photo-1785963671545-73bcd2ea8664', label: 'Wild birds', title: 'Every wing deserves a safe place.' },
]

function Hero() {
  const [i, setI] = useState(0)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const today = useDaily()
  const pick = getProduct(today.pick) ?? products[0]

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 7000)
    return () => clearInterval(t)
  }, [])

  return (
    <section ref={ref} className="grain relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
      <motion.div style={{ y }} className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.6 }}>
            <Img id={slides[i].id} alt={slides[i].label} eager={i === 0} widths={[800, 1400, 2200]} className="h-full w-full animate-kenburns object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/30 to-transparent" />
      </motion.div>
      {isChristmasSeason() && <Snowfall density={0.7} />}

      <motion.div style={{ opacity: fade }} className="container-x relative flex h-full flex-col justify-end pb-28 sm:justify-center sm:pb-0">
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="eyebrow">
          {today.headline} · Farm · Hatchery · Avian clinic
        </motion.span>
        <AnimatePresence mode="wait">
          <motion.h1
            key={i}
            className="h-display mt-5 max-w-4xl text-[clamp(2.8rem,8vw,7rem)] leading-[0.95]"
            exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
            transition={{ duration: 0.5 }}
          >
            <SplitText text={slides[i].title} delay={0.15} />
          </motion.h1>
        </AnimatePresence>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }} className="mt-6 max-w-xl text-lg leading-relaxed text-cream/75">
          Healthy birds, fresh eggs, handcrafted coops and vets who only treat feathered patients — all from one family farm.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8 }} className="mt-10 flex flex-wrap gap-4">
          <Button to="/shop">Shop birds & supplies</Button>
          <Button to="/services" variant="ghost">Explore services</Button>
        </motion.div>
      </motion.div>

      {/* Slide selector */}
      <div className="absolute right-20 bottom-8 left-5 sm:right-8 sm:left-auto">
        <div className="flex gap-3 sm:gap-6">
          {slides.map((s, n) => (
            <button key={s.id} onClick={() => setI(n)} className="group flex-1 text-left sm:w-36 sm:flex-none" aria-label={`Show ${s.label}`}>
              <div className="h-0.5 overflow-hidden bg-white/20">
                {n === i && <motion.div className="h-full bg-amber" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 7, ease: 'linear' }} />}
              </div>
              <p className={`mt-2 text-xs font-semibold tracking-widest uppercase transition ${n === i ? 'text-cream' : 'text-cream/45 group-hover:text-cream/80'}`}>0{n + 1} {s.label}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Today's pick — changes every day of the week */}
      <motion.div
        initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1, duration: 0.9 }}
        className="absolute top-1/2 right-8 hidden w-72 -translate-y-1/2 animate-float overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl xl:block"
      >
        <Link to={`/shop/${pick.slug}`} className="group block">
          <div className="relative h-36 overflow-hidden">
            <Img id={pick.images[0]} alt={pick.name} ratio={0.5} widths={[400, 600]} sizes="288px" eager className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            <span className="absolute top-3 left-3 rounded-full bg-amber px-3 py-1 text-[11px] font-bold tracking-wide text-ink">{today.headline}</span>
          </div>
          <div className="p-5">
            <p className="text-xs font-semibold tracking-widest text-leaf uppercase">Today’s pick</p>
            <p className="h-display mt-1 text-2xl leading-tight">{pick.name}</p>
            <p className="mt-1 text-sm text-cream/60">{money(pick.price)} · {pick.unit}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-amber transition-all group-hover:gap-2">Shop today’s pick <ArrowRight className="size-4" /></span>
          </div>
        </Link>
      </motion.div>
    </section>
  )
}

function Intro() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80])
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 60])
  return (
    <section ref={ref} className="relative overflow-hidden bg-ink py-28 sm:py-36">
      <div className="grid-cols-1 container-x grid items-center gap-16 lg:grid-cols-2">
        <div className="relative h-[520px] sm:h-[600px]">
          <motion.div style={{ y: y1 }} className="absolute top-0 left-0 h-[78%] w-[68%] overflow-hidden rounded-3xl">
            <Img id="photo-1618346146499-5a503b5e4893" alt="Hens foraging on pasture" sizes="(min-width:1024px) 34vw, 70vw" className="h-full w-full object-cover" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute right-0 bottom-0 h-[55%] w-[52%] overflow-hidden rounded-3xl border-8 border-ink">
            <Img id="photo-1546272989-40c92939c6c2" alt="Two yellow chicks" sizes="(min-width:1024px) 26vw, 52vw" className="h-full w-full object-cover" />
          </motion.div>
          <div className="absolute top-8 right-4 grid size-32 animate-[spin_18s_linear_infinite] place-items-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 fill-cream/70 text-[9px] tracking-[0.3em] uppercase" aria-hidden>
              <defs><path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
              <text><textPath href="#c">Since 2011 · Family farm · Since 2011 · </textPath></text>
            </svg>
            <Leaf className="size-6 text-amber" />
          </div>
        </div>
        <div>
          <Heading eyebrow="Our story" title="A family farm that grew wings." text="What began as twelve hens behind our grandmother’s kitchen is now a working farm, hatchery and avian clinic. We still collect eggs every morning — and we still name the roosters." />
          <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <p className="h-display text-4xl text-amber sm:text-5xl"><Counter value={s.value} suffix={s.suffix} /></p>
                <p className="mt-2 text-sm text-cream/55">{s.label}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3} className="mt-12"><Button to="/about" variant="ghost">Meet the family</Button></Reveal>
        </div>
      </div>
    </section>
  )
}

function Categories() {
  return (
    <section className="bg-cream py-28 text-ink sm:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading light eyebrow="Shop by category" title="Everything a bird could need." />
          <Reveal><Link to="/shop" className="group inline-flex items-center gap-2 font-semibold">View the full shop <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link></Reveal>
        </div>
        <div className="grid-cols-1 mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.slice(0, 6).map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 0.08}>
              <Link to={`/shop?category=${encodeURIComponent(c.name)}`} className="group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-ink">
                <Img id={c.image} alt={c.name} ratio={0.75} widths={[500, 900]} sizes="(min-width:1024px) 33vw, 50vw" className="h-full w-full object-cover opacity-80 duration-[1.2s] group-hover:scale-110 group-hover:opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-cream">
                  <div>
                    <p className="text-xs text-cream/50">0{i + 1}</p>
                    <h3 className="h-display text-3xl">{c.name}</h3>
                    <p className="mt-1 max-h-0 overflow-hidden text-sm text-cream/70 transition-all duration-500 group-hover:max-h-10">{c.blurb}</p>
                  </div>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-cream text-ink transition duration-500 group-hover:rotate-45 group-hover:bg-amber"><ArrowUpRight className="size-5" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Featured() {
  const tabs = ['Bestseller', 'New', 'Sale'] as const
  const [tab, setTab] = useState<(typeof tabs)[number] | 'All'>('All')
  const list = (tab === 'All' ? products : products.filter((p) => p.badge === tab)).slice(0, 8)
  return (
    <section className="bg-sand py-28 text-ink sm:py-32">
      <div className="container-x">
        <Heading light center eyebrow="Fresh from the farm" title="This week’s favourites" text="Hand-picked by our keepers. Order before 2 pm for next-day delivery." />
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {(['All', ...tabs] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition ${tab === t ? 'text-cream' : 'text-ink/60 hover:text-ink'}`}>
              {tab === t && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }} />}
              <span className="relative">{t === 'All' ? 'All' : t === 'Bestseller' ? 'Bestsellers' : t === 'New' ? 'New arrivals' : 'On sale'}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="grid-cols-1 mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}
        </motion.div>
        <div className="mt-14 text-center"><Button to="/shop" variant="dark">Shop all {products.length} products</Button></div>
      </div>
    </section>
  )
}

function SpeciesScroller() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-72%'])
  const list = species.slice(0, 10)
  return (
    <section ref={ref} className="relative h-[320vh] bg-ink">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="container-x mb-10 flex items-end justify-between gap-6">
          <Heading eyebrow="The bird library" title="Meet the flock." />
          <Link to="/species" className="hidden items-center gap-2 font-semibold text-amber sm:inline-flex">All {species.length} species <ArrowRight className="size-4" /></Link>
        </div>
        <motion.div style={{ x }} className="flex gap-6 pl-5 sm:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {list.map((s, n) => (
            <Link key={s.slug} to="/species" className="group relative h-[52vh] w-[72vw] shrink-0 overflow-hidden rounded-3xl sm:w-[34vw] lg:w-[24vw]">
              <Img id={s.image} alt={s.name} ratio={1.4} widths={[500, 800]} sizes="(min-width:1024px) 24vw, 72vw" className="h-full w-full object-cover duration-[1.4s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <span className="absolute top-5 left-5 rounded-full border border-white/20 bg-ink/40 px-3 py-1 text-[11px] font-semibold tracking-widest uppercase backdrop-blur">{s.group}</span>
              <span className="h-display absolute top-4 right-5 text-5xl text-cream/20">{String(n + 1).padStart(2, '0')}</span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="h-display text-3xl">{s.name}</h3>
                <p className="text-sm text-cream/50 italic">{s.latin}</p>
                <p className="mt-3 max-h-0 overflow-hidden text-sm text-cream/75 transition-all duration-700 group-hover:max-h-24">{s.fact}</p>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const icons = { stethoscope: Stethoscope, home: HomeIcon, egg: Egg, bed: Bed, sprout: Sprout, trees: Trees }

function ServicesList() {
  const [active, setActive] = useState(0)
  return (
    <section className="relative overflow-hidden bg-night py-28 sm:py-36">
      <div className="grid-cols-1 container-x grid gap-16 lg:grid-cols-[1fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading eyebrow="What we do" title="Care that goes beyond the coop." text="Six services, one standard: we treat every bird as if it were our own." />
          <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-3xl lg:block">
            <AnimatePresence initial={false}>
              <motion.div key={active} className="absolute inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
                <Img id={services[active].image} alt={services[active].title} ratio={0.75} widths={[600, 1000]} sizes="40vw" className="h-full w-full object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {services.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <li key={s.slug} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                <Link to={`/services/${s.slug}`} className="group flex items-start gap-6 py-8">
                  <span className={`grid size-14 shrink-0 place-items-center rounded-2xl border transition duration-500 ${active === i ? 'border-amber bg-amber text-ink' : 'border-white/10 text-amber'}`}><Icon className="size-6" /></span>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className={`h-display text-2xl transition sm:text-3xl ${active === i ? 'text-cream' : 'text-cream/70'}`}>{s.title}</h3>
                      <span className="shrink-0 text-xs text-cream/40">{s.price}</span>
                    </div>
                    <p className="mt-2 text-cream/55">{s.excerpt}</p>
                  </div>
                  <ArrowUpRight className={`mt-2 size-6 shrink-0 transition duration-500 ${active === i ? 'rotate-45 text-amber' : 'text-cream/30'}`} />
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function Why() {
  const items = [
    { icon: ShieldCheck, title: '7-day health guarantee', text: 'Every live bird is covered. If something is wrong, we make it right.' },
    { icon: BadgeCheck, title: 'Vaccinated & vet-checked', text: 'Health cards with every bird, signed by our avian vets.' },
    { icon: Truck, title: 'Gentle, fast delivery', text: 'Ventilated carriers and our own drivers — never a courier van.' },
    { icon: Leaf, title: 'Pasture-raised', text: 'Space, sunlight and grass. Happier birds simply live better.' },
  ]
  return (
    <section className="bg-cream py-24 text-ink">
      <div className="grid-cols-1 container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.08}>
            <div className="group h-full rounded-3xl border border-ink/10 bg-white/60 p-7 transition duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,.35)]">
              <span className="grid size-12 place-items-center rounded-2xl bg-ink text-amber transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-amber group-hover:text-ink"><it.icon className="size-5" /></span>
              <h3 className="mt-6 text-lg font-bold">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{it.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Process() {
  const steps = [
    { n: '01', t: 'Choose', d: 'Browse birds and supplies online, or book a farm visit to meet them first.' },
    { n: '02', t: 'Talk to a keeper', d: 'We call to confirm your setup is ready — free advice, no pressure.' },
    { n: '03', t: 'Gentle delivery', d: 'Birds travel in ventilated carriers with our own trained drivers.' },
    { n: '04', t: 'Lifetime support', d: 'Questions at 6 am? Message us. Our keepers and vets are a call away.' },
  ]
  return (
    <section className="relative overflow-hidden bg-ink py-28 sm:py-32">
      <div className="container-x">
        <Heading center eyebrow="How it works" title="From our farm to your flock in four steps." />
        <div className="grid-cols-1 relative mt-20 grid gap-12 md:grid-cols-4 md:gap-6">
          <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }} className="absolute top-7 right-[12%] left-[12%] hidden h-px origin-left bg-gradient-to-r from-amber via-amber/40 to-amber md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={0.2 + i * 0.15} className="relative text-center">
              <span className="relative mx-auto grid size-14 place-items-center rounded-full border border-amber/50 bg-ink font-semibold text-amber">{s.n}</span>
              <h3 className="h-display mt-6 text-2xl">{s.t}</h3>
              <p className="mx-auto mt-3 max-w-60 text-sm leading-relaxed text-cream/55">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % testimonials.length), 6000)
    return () => clearInterval(t)
  }, [])
  const t = testimonials[i]
  return (
    <section className="relative overflow-hidden bg-moss py-28 sm:py-36">
      <div className="absolute inset-0 opacity-15"><Img id="photo-1736649236088-9e5abca1c08d" alt="" className="h-full w-full object-cover" /></div>
      <div className="container-x relative text-center">
        <span className="eyebrow justify-center">Kind words</span>
        <Quote className="mx-auto mt-8 size-12 text-amber/60" />
        <div className="mx-auto mt-6 min-h-[220px] max-w-4xl sm:min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }} transition={{ duration: 0.6 }}>
              <blockquote className="h-display text-2xl leading-snug sm:text-4xl">“{t.text}”</blockquote>
              <figcaption className="mt-8 flex items-center justify-center gap-4">
                <span className="grid size-12 place-items-center rounded-full bg-amber font-bold text-ink">{t.name[0]}</span>
                <span className="text-left">
                  <span className="block font-semibold">{t.name}</span>
                  <span className="block text-sm text-cream/55">{t.role}</span>
                </span>
                <Stars value={t.rating} className="ml-2" />
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-10 flex justify-center gap-2">
          {testimonials.map((_, n) => (
            <button key={n} onClick={() => setI(n)} className={`h-2 rounded-full transition-all duration-500 ${n === i ? 'w-8 bg-amber' : 'w-2 bg-cream/25 hover:bg-cream/50'}`} aria-label={`Testimonial ${n + 1}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

function GalleryStrip() {
  const pics = gallery.slice(0, 6)
  const spans = ['row-span-2', '', '', 'row-span-2', '', '']
  return (
    <section className="bg-ink py-28 sm:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading eyebrow="Gallery" title="Moments from the farm & the wild." />
          <div className="flex flex-wrap gap-3">
            <Button to="/gallery" variant="ghost">Open the gallery</Button>
            <Button href={site.facebook.url} variant="ghost">More on Facebook</Button>
          </div>
        </div>
        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[220px] md:grid-cols-4">
          {pics.map((g, i) => (
            <Reveal key={g.id} delay={i * 0.06} className={`${spans[i]} h-full`}>
              <Link to="/gallery" className="group relative block h-full overflow-hidden rounded-2xl">
                <Img id={g.id} alt={g.alt} widths={[400, 800]} sizes="(min-width:768px) 25vw, 50vw" className="h-full w-full object-cover duration-[1.2s] group-hover:scale-110" />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 to-transparent p-4 opacity-0 transition duration-500 group-hover:opacity-100">
                  <p className="text-sm">{g.alt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Journal() {
  return (
    <section className="bg-cream py-28 text-ink sm:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading light eyebrow="The journal" title="Notes from the keepers." />
          <Reveal><Link to="/journal" className="group inline-flex items-center gap-2 font-semibold">All articles <ArrowUpRight className="size-4" /></Link></Reveal>
        </div>
        <div className="grid-cols-1 mt-14 grid gap-8 md:grid-cols-3">
          {posts.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1}>
              <Link to={`/journal/${p.slug}`} className="group block">
                <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-sand">
                  <Img id={p.image} alt={p.title} ratio={0.75} widths={[500, 800]} sizes="(min-width:768px) 33vw, 100vw" className="h-full w-full object-cover duration-[1.2s] group-hover:scale-110" />
                </div>
                <p className="mt-5 text-xs font-semibold tracking-widest text-bark uppercase">{p.category} · {p.read}</p>
                <h3 className="h-display mt-2 text-2xl leading-tight transition group-hover:text-ember">{p.title}</h3>
                <p className="mt-2 text-sm text-ink/60">{p.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Offer() {
  const [copied, setCopied] = useState(false)
  return (
    <section className="bg-cream pb-28 text-ink">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-amber via-amber-soft to-ember p-10 sm:p-16">
            <div className="absolute -right-10 -bottom-16 hidden size-80 overflow-hidden rounded-full border-8 border-cream/40 md:block">
              <Img id="photo-1780832612785-4fa4e83f3e7c" alt="" ratio={1} widths={[400, 700]} sizes="320px" className="h-full w-full object-cover" />
            </div>
            <div className="relative max-w-xl">
              <p className="text-xs font-bold tracking-[0.3em] uppercase">First flight offer</p>
              <h2 className="h-display mt-4 text-4xl leading-tight sm:text-6xl">15% off your first order.</h2>
              <p className="mt-4 text-ink/70">Use the code below at checkout on any bird, feed or coop. New customers only.</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => { navigator.clipboard?.writeText('FIRSTFLIGHT'); setCopied(true) }}
                  className="rounded-full border-2 border-dashed border-ink/40 px-6 py-3 font-mono text-lg font-bold tracking-widest transition hover:border-ink"
                >
                  {copied ? 'Copied' : 'FIRSTFLIGHT'}
                </button>
                <Button to="/shop" variant="dark">Start shopping</Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <div className="border-y border-white/5 bg-ink py-8 text-cream/80">
        <Marquee items={species.map((s) => s.name)} />
      </div>
      {isChristmasSeason() && <ChristmasShop />}
      <Intro />
      <Categories />
      <Featured />
      <SpeciesScroller />
      <ServicesList />
      <Why />
      <Process />
      {testimonials.length > 0 && <Testimonials />}
      <GalleryStrip />
      <Journal />
      <Offer />
      <CTA />
    </>
  )
}
