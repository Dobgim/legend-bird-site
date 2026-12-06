import { Link } from 'react-router'
import { ArrowUpRight, Check } from 'lucide-react'
import { serviceIcons } from '../data/icons'
import { Heading, Img, PageHero, Reveal } from '../components/ui'
import CTA from '../components/CTA'
import { services } from '../data/content'


const plans = [
  { name: 'Backyard', price: 19, per: 'month', items: ['Quarterly flock health check', '10% off feed & supplies', 'Keeper hotline'], featured: false },
  { name: 'Homestead', price: 49, per: 'month', items: ['Monthly health check', '15% off everything', 'Priority vet appointments', 'Free coop deep-clean twice a year'], featured: true },
  { name: 'Farm', price: 149, per: 'month', items: ['Bi-weekly farm visits', 'Feed conversion reporting', 'Biosecurity plan & audits', 'Staff training'], featured: false },
]

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="Expert care for every kind of bird." image="photo-1549608276-5786777e6587" text="Vets, builders, hatchery staff and consultants — one team that knows birds inside out." />

      <section className="bg-cream py-28 text-ink">
        <div className="grid-cols-1 container-x grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon]
            return (
              <Reveal key={s.slug} delay={(i % 3) * 0.08}>
                <Link to={`/services/${s.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white transition duration-500 hover:-translate-y-2 hover:shadow-[0_40px_80px_-40px_rgba(0,0,0,.45)]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Img id={s.image} alt={s.title} ratio={0.625} widths={[500, 900]} sizes="(min-width:1024px) 33vw, 50vw" className="h-full w-full object-cover duration-[1.2s] group-hover:scale-110" />
                    <span className="absolute top-4 left-4 grid size-12 place-items-center rounded-2xl bg-ink text-amber"><Icon className="size-5" /></span>
                    <span className="absolute top-4 right-4 rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold backdrop-blur">{s.price}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h2 className="h-display text-2xl">{s.title}</h2>
                    <p className="mt-2 flex-1 text-ink/60">{s.excerpt}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ember">Learn more <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="bg-ink py-28">
        <div className="container-x">
          <Heading center eyebrow="Care plans" title="Ongoing care, one simple price." text="Cancel any time. Every plan includes our keeper hotline." />
          <div className="grid-cols-1 mt-16 grid items-center gap-6 lg:grid-cols-3">
            {plans.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <div className={`relative rounded-3xl p-9 ${p.featured ? 'bg-amber text-ink lg:scale-105 lg:py-12' : 'border border-white/10 bg-moss'}`}>
                  {p.featured && <span className="absolute -top-3 left-9 rounded-full bg-ink px-3 py-1 text-xs font-bold text-amber">Most popular</span>}
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <p className="mt-4"><span className="h-display text-6xl">${p.price}</span><span className="opacity-60"> / {p.per}</span></p>
                  <ul className="mt-8 space-y-3 text-sm">
                    {p.items.map((it) => <li key={it} className="flex gap-3"><Check className={`size-4 shrink-0 ${p.featured ? '' : 'text-amber'}`} />{it}</li>)}
                  </ul>
                  <Link to={`/book?plan=${p.name}`} className={`mt-9 block rounded-full py-3.5 text-center text-sm font-semibold transition ${p.featured ? 'bg-ink text-cream hover:bg-moss' : 'bg-white/10 hover:bg-white/20'}`}>Choose {p.name}</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Not sure which service you need?" text="Tell us about your birds and we’ll recommend the right care — free, in one phone call." image="photo-1785103023528-b6020bcccfef" />
    </>
  )
}
