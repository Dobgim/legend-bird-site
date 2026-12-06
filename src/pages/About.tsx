import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { HeartHandshake, Leaf, Microscope, Users } from 'lucide-react'
import { Counter, Heading, Img, PageHero, Reveal } from '../components/ui'
import CTA from '../components/CTA'
import { stats } from '../data/site'

const timeline = [
  { y: '2011', t: 'Twelve hens', d: 'Our family starts selling eggs from a garden flock at the weekend market.' },
  { y: '2014', t: 'The first hatchery', d: 'Two incubators in a converted barn — and our first 1,000 chicks.' },
  { y: '2017', t: 'Avian clinic opens', d: 'Dr. Ada joins and we open a clinic just for birds, poultry to parrots.' },
  { y: '2020', t: 'Coop workshop', d: 'We start building cedar coops after customers keep asking for ours.' },
  { y: '2024', t: 'Habitat programme', d: 'Schools and estates begin working with us to bring wild birds back.' },
  { y: 'Today', t: '48 species, one standard', d: 'Still family-run. Still collecting eggs every morning.' },
]

const values = [
  { icon: HeartHandshake, t: 'Welfare first', d: 'Space, sunlight and calm handling. We never cut corners on how birds live.' },
  { icon: Microscope, t: 'Science-led', d: 'Our vets and nutritionist set every feed ration and health protocol.' },
  { icon: Leaf, t: 'Grown sustainably', d: 'Solar-heated brooders, composted bedding and native hedgerows.' },
  { icon: Users, t: 'Keepers helping keepers', d: 'Free advice for life. Ask us anything, any time.' },
]

const team = [
  { n: 'Ruth Okafor', r: 'Founder & head keeper', fav: 'Brown hens', img: 'photo-1606443589134-2c65a11ac828' },
  { n: 'Dr. Ada Mensah', r: 'Lead avian veterinarian', fav: 'Parrots', img: 'photo-1515442304705-de3793c6cce0' },
  { n: 'Samuel Okafor', r: 'Hatchery manager', fav: 'Day-old chicks', img: 'photo-1546833629-86e5534d5496' },
  { n: 'Lena Brooks', r: 'Coop workshop lead', fav: 'Heritage hens', img: 'photo-1553531009-c4605f302b47' },
]

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const line = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <>
      <PageHero eyebrow="About us" title="Fifteen years of feathers, family and early mornings." image="photo-1667504485890-ec335b29b5a6" text="We’re a family farm, hatchery and avian clinic — built on the belief that well-kept birds make for happier keepers." />

      <section className="bg-cream py-28 text-ink">
        <div className="grid-cols-1 container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Heading light eyebrow="Who we are" title="Small farm roots. Serious bird care." />
            <Reveal delay={0.2}>
              <div className="mt-6 space-y-4 leading-relaxed text-ink/70">
                <p>Plumora started with twelve hens and a hand-painted egg sign. Neighbours kept asking for advice, then for chicks, then for help when a bird fell ill. Each question became a part of what we do today.</p>
                <p>Now our team of keepers, vets and builders looks after everything from day-old chicks to forty-year-old macaws — and we still answer the phone ourselves.</p>
              </div>
            </Reveal>
          </div>
          <Reveal className="grid grid-cols-2 gap-4">
            <div className="mt-12 aspect-[3/4] overflow-hidden rounded-3xl"><Img id="photo-1761839258830-81f87b1c6d62" alt="Opening the coop in the morning" ratio={1.33} widths={[400, 700]} sizes="25vw" className="h-full w-full object-cover" /></div>
            <div className="aspect-[3/4] overflow-hidden rounded-3xl"><Img id="photo-1631135089595-e1ae118c7e85" alt="Our barn" ratio={1.33} widths={[400, 700]} sizes="25vw" className="h-full w-full object-cover" /></div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20">
        <div className="container-x grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="border-l border-white/10 pl-6">
              <p className="h-display text-4xl text-amber sm:text-6xl"><Counter value={s.value} suffix={s.suffix} /></p>
              <p className="mt-2 text-sm text-cream/55">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-night py-28">
        <div className="container-x">
          <Heading center eyebrow="Our journey" title="How a garden flock grew into a farm." />
          <div ref={ref} className="relative mx-auto mt-20 max-w-4xl">
            <div className="absolute top-0 bottom-0 left-5 w-px bg-white/10 md:left-1/2" />
            <motion.div style={{ height: line }} className="absolute top-0 left-5 w-px bg-amber md:left-1/2" />
            {timeline.map((t, i) => (
              <Reveal key={t.y} className={`relative mb-14 pl-16 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right'}`}>
                <span className={`absolute top-1 left-3 size-4 rounded-full border-4 border-night bg-amber md:top-1.5 ${i % 2 ? 'md:-left-2' : 'md:left-auto md:-right-2'}`} />
                <p className="h-display text-4xl text-amber">{t.y}</p>
                <h3 className="mt-2 text-xl font-bold">{t.t}</h3>
                <p className="mt-2 text-cream/55">{t.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-28 text-ink">
        <div className="container-x">
          <Heading light eyebrow="What we stand for" title="Four promises we keep." />
          <div className="grid-cols-1 mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.08}>
                <div className="h-full rounded-3xl bg-white p-8 transition duration-500 hover:-translate-y-2 hover:shadow-xl">
                  <v.icon className="size-8 text-ember" />
                  <h3 className="mt-6 text-lg font-bold">{v.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-28">
        <div className="container-x">
          <Heading eyebrow="The team" title="The people behind the feathers." />
          <div className="grid-cols-1 mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.n} delay={i * 0.08}>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-3xl">
                  <Img id={m.img} alt="" ratio={1.33} widths={[400, 700]} sizes="25vw" className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-6">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-amber font-bold text-ink">{m.n.split(' ').map((w) => w[0]).join('').replace('.', '')}</span>
                    <div>
                      <p className="font-semibold">{m.n}</p>
                      <p className="text-sm text-cream/60">{m.r}</p>
                      <p className="text-xs text-amber/80">Favourite bird: {m.fav}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Come and meet the flock." text="Saturday farm tours run every week from 9 am. Bring the kids — the ducklings insist." image="photo-1748524291921-711d5a929e8c" />
    </>
  )
}
