import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Img, PageHero } from '../components/ui'
import { gallery } from '../data/content'
import { img } from '../lib/img'

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  const go = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + gallery.length) % gallery.length)), [])

  useEffect(() => {
    if (open === null) return
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [open, go])

  return (
    <>
      <PageHero eyebrow="Gallery" title="Feathers, light and quiet moments." image="photo-1763996313498-8c60ed0610ac" />
      <section className="bg-ink py-20">
        <div className="container-x columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gallery.map((g, i) => (
            <motion.button
              key={g.id}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setOpen(i)}
              className="group relative mb-4 block w-full overflow-hidden rounded-2xl break-inside-avoid"
            >
              <Img id={g.id} alt={g.alt} ratio={i % 3 === 0 ? 1.25 : i % 3 === 1 ? 0.75 : 1} widths={[500, 900]} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="w-full object-cover duration-[1.2s] group-hover:scale-105" />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/85 via-transparent to-transparent p-5 text-left opacity-0 transition duration-500 group-hover:opacity-100">
                <div><p className="font-semibold">{g.alt}</p><p className="text-xs text-cream/55">Photo · {g.by} / Unsplash</p></div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {open !== null && (
          <motion.div className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} role="dialog" aria-label="Image viewer">
            <AnimatePresence mode="wait">
              <motion.figure key={open} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3 }} className="max-h-full" onClick={(e) => e.stopPropagation()}>
                <img src={img(gallery[open].id, 1800)} alt={gallery[open].alt} className="max-h-[82vh] w-auto rounded-2xl object-contain" />
                <figcaption className="mt-4 text-center text-sm text-cream/70">{gallery[open].alt} · <span className="text-cream/45">{gallery[open].by} / Unsplash</span> · {open + 1}/{gallery.length}</figcaption>
              </motion.figure>
            </AnimatePresence>
            <button onClick={(e) => { e.stopPropagation(); go(-1) }} className="absolute left-4 grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Previous"><ChevronLeft /></button>
            <button onClick={(e) => { e.stopPropagation(); go(1) }} className="absolute right-4 grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Next"><ChevronRight /></button>
            <button onClick={() => setOpen(null)} className="absolute top-5 right-5 grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close"><X /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
