import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Phone } from 'lucide-react'
import { site } from '../data/site'
import { Button, Img, SplitText } from './ui'

/** Full-bleed cinematic call-to-action with parallax background. */
export default function CTA({
  title = 'Ready to welcome new feathers home?',
  text = 'Book a farm visit, talk to an avian vet, or order today — our team answers within the hour.',
  image = 'photo-1557401622-cfc0aa5d146c',
}: { title?: string; text?: string; image?: string }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])
  return (
    <section ref={ref} className="grain relative overflow-hidden bg-ink py-32 sm:py-44">
      <motion.div style={{ y }} className="absolute -inset-y-[20%] inset-x-0">
        <Img id={image} alt="" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/20" />
      <div className="container-x relative">
        <span className="eyebrow">Let’s get started</span>
        <h2 className="h-display mt-5 max-w-3xl text-5xl leading-[1] sm:text-7xl"><SplitText text={title} /></h2>
        <p className="mt-6 max-w-lg text-lg text-cream/70">{text}</p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button to="/book">Book a visit</Button>
          <Button to="/shop" variant="ghost">Shop the farm</Button>
          <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`} className="ml-2 flex items-center gap-3 text-sm text-cream/80 transition hover:text-amber">
            <span className="grid size-11 place-items-center rounded-full border border-white/20"><Phone className="size-4" /></span>
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
