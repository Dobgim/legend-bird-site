import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button, PageHero, Reveal } from '../components/ui'
import { faqs } from '../data/site'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <>
      <PageHero eyebrow="Help centre" title="Questions, answered." image="photo-1781191814502-98a37f139f3d" />
      <section className="bg-cream py-24 text-ink">
        <div className="grid-cols-1 container-x grid gap-14 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <h2 className="h-display text-4xl">Still wondering?</h2>
            <p className="mt-4 text-ink/65">If your question isn’t here, our keepers reply to every message — usually within the hour.</p>
            <div className="mt-8"><Button to="/contact" variant="dark">Ask a keeper</Button></div>
          </Reveal>
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {faqs.map((f, i) => (
              <li key={f.q}>
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={open === i}>
                  <span className="text-lg font-semibold">{f.q}</span>
                  <motion.span animate={{ rotate: open === i ? 45 : 0 }} className={`grid size-10 shrink-0 place-items-center rounded-full transition ${open === i ? 'bg-amber' : 'bg-ink/5'}`}><Plus className="size-5" /></motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
                      <p className="max-w-2xl pb-6 leading-relaxed text-ink/65">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
