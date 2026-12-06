import { Link, Navigate, useParams } from 'react-router'
import { ArrowUpRight, Check, Clock, Phone } from 'lucide-react'
import { Button, Img, PageHero, Reveal } from '../components/ui'
import CTA from '../components/CTA'
import { services } from '../data/content'
import { site } from '../data/site'
import { serviceIcons } from '../data/icons'

export default function ServiceDetail() {
  const { slug } = useParams()
  const s = services.find((x) => x.slug === slug)
  if (!s) return <Navigate to="/services" replace />
  const Icon = serviceIcons[s.icon]
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3)

  return (
    <>
      <PageHero eyebrow="Service" title={s.title} image={s.image} text={s.excerpt} />
      <section className="bg-cream py-24 text-ink">
        <div className="grid-cols-1 container-x grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <span className="grid size-16 place-items-center rounded-2xl bg-ink text-amber"><Icon className="size-7" /></span>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/75">{s.body.map((p) => <p key={p}>{p}</p>)}</div>
            <h2 className="h-display mt-12 text-3xl">What’s included</h2>
            <ul className="grid-cols-1 mt-6 grid gap-3 sm:grid-cols-2">
              {s.includes.map((it) => (
                <li key={it} className="flex items-center gap-3 rounded-2xl bg-white p-4"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-leaf/30"><Check className="size-4 text-ink" /></span>{it}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <aside className="sticky top-28 rounded-3xl bg-ink p-8 text-cream">
              <p className="text-sm text-cream/55">Pricing</p>
              <p className="h-display mt-1 text-4xl text-amber">{s.price}</p>
              <p className="mt-4 flex items-center gap-2 text-sm text-cream/60"><Clock className="size-4" />Usually booked within 48 hours</p>
              <div className="mt-8 grid gap-3">
                <Button to={`/book?service=${s.slug}`} className="w-full">Book this service</Button>
                <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`} className="flex items-center justify-center gap-2 rounded-full border border-white/15 py-3.5 text-sm font-semibold transition hover:bg-white/10"><Phone className="size-4" />Call {site.phone}</a>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
      <section className="bg-sand py-24 text-ink">
        <div className="container-x">
          <h2 className="h-display text-4xl">Other services</h2>
          <div className="grid-cols-1 mt-10 grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} to={`/services/${o.slug}`} className="group relative aspect-[4/3] overflow-hidden rounded-3xl">
                <Img id={o.image} alt={o.title} ratio={0.75} widths={[500, 800]} sizes="33vw" className="h-full w-full object-cover duration-[1.2s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-6 text-cream">
                  <h3 className="h-display text-2xl">{o.title}</h3>
                  <ArrowUpRight className="size-6 transition group-hover:rotate-45" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}
