import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Clock, Sparkles } from 'lucide-react'
import { Img, PageHero } from '../components/ui'
import CTA from '../components/CTA'
import { species } from '../data/content'

const groups = ['All', 'Poultry', 'Pet', 'Wild'] as const

export default function Species() {
  const [g, setG] = useState<(typeof groups)[number]>('All')
  const [flipped, setFlipped] = useState<string | null>(null)
  const list = g === 'All' ? species : species.filter((s) => s.group === g)

  return (
    <>
      <PageHero eyebrow="Bird library" title="A field guide to the birds we love." image="photo-1785103023528-b6020bcccfef" text="From the backyard hen to the bald eagle — tap any card for a fact worth sharing." />
      <section className="bg-night py-24">
        <div className="container-x">
          <div className="flex flex-wrap justify-center gap-2">
            {groups.map((x) => (
              <button key={x} onClick={() => setG(x)} className={`relative rounded-full px-6 py-2.5 text-sm font-semibold transition ${g === x ? 'text-ink' : 'text-cream/60 hover:text-cream'}`}>
                {g === x && <motion.span layoutId="sp" className="absolute inset-0 rounded-full bg-amber" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                <span className="relative">{x === 'Pet' ? 'Pet birds' : x === 'Wild' ? 'Wild birds' : x}</span>
              </button>
            ))}
          </div>

          <motion.div layout className="grid-cols-1 mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {list.map((s) => {
                const open = flipped === s.slug
                return (
                  <motion.button
                    key={s.slug} layout
                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    onClick={() => setFlipped(open ? null : s.slug)}
                    className="group relative aspect-[3/4] text-left [perspective:1200px]"
                    aria-label={`${s.name}: ${open ? 'hide' : 'show'} fact`}
                  >
                    <motion.div animate={{ rotateY: open ? 180 : 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="relative h-full w-full [transform-style:preserve-3d]">
                      <div className="absolute inset-0 overflow-hidden rounded-3xl [backface-visibility:hidden]">
                        <Img id={s.image} alt={s.name} ratio={1.33} widths={[400, 700]} sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw" className="h-full w-full object-cover duration-[1.2s] group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                        <span className="absolute top-4 left-4 rounded-full bg-ink/50 px-3 py-1 text-[11px] font-semibold tracking-widest uppercase backdrop-blur">{s.group}</span>
                        <div className="absolute inset-x-0 bottom-0 p-6">
                          <h2 className="h-display text-3xl">{s.name}</h2>
                          <p className="text-sm text-cream/55 italic">{s.latin}</p>
                        </div>
                      </div>
                      <div className="absolute inset-0 flex flex-col justify-between rounded-3xl bg-amber p-7 text-ink [backface-visibility:hidden] [transform:rotateY(180deg)]">
                        <Sparkles className="size-7" />
                        <div>
                          <p className="text-xs font-bold tracking-[0.2em] uppercase opacity-60">Did you know?</p>
                          <p className="h-display mt-3 text-2xl leading-snug">{s.fact}</p>
                        </div>
                        <p className="flex items-center gap-2 text-sm font-semibold"><Clock className="size-4" />Lifespan {s.lifespan}</p>
                      </div>
                    </motion.div>
                  </motion.button>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <CTA title="Thinking of keeping birds?" text="Our keepers will help you choose a species that fits your space, time and family." image="photo-1549608276-5786777e6587" />
    </>
  )
}
