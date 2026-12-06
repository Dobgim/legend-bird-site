import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { Img, PageHero, Reveal } from '../components/ui'
import { posts } from '../data/content'

const fmt = (d: string) => new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

export default function Journal() {
  const [lead, ...rest] = posts
  return (
    <>
      <PageHero eyebrow="The journal" title="Practical notes from people who keep birds." image="photo-1736648935895-7a2566050c82" />
      <section className="bg-cream py-24 text-ink">
        <div className="container-x">
          <Reveal>
            <Link to={`/journal/${lead.slug}`} className="grid-cols-1 group grid items-center gap-10 lg:grid-cols-2">
              <div className="aspect-[4/3] overflow-hidden rounded-3xl">
                <Img id={lead.image} alt={lead.title} ratio={0.75} widths={[600, 1000]} sizes="(min-width:1024px) 50vw, 100vw" className="h-full w-full object-cover duration-[1.2s] group-hover:scale-105" />
              </div>
              <div>
                <span className="rounded-full bg-amber px-3 py-1 text-xs font-bold">Featured</span>
                <p className="mt-6 text-xs font-semibold tracking-widest text-bark uppercase">{lead.category} · {fmt(lead.date)} · {lead.read}</p>
                <h2 className="h-display mt-3 text-4xl leading-tight transition group-hover:text-ember sm:text-5xl">{lead.title}</h2>
                <p className="mt-4 text-lg text-ink/65">{lead.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold">Read article <ArrowUpRight className="size-4" /></span>
              </div>
            </Link>
          </Reveal>
          <div className="grid-cols-1 mt-20 grid gap-10 md:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1}>
                <Link to={`/journal/${p.slug}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden rounded-3xl">
                    <Img id={p.image} alt={p.title} ratio={0.75} widths={[500, 800]} sizes="33vw" className="h-full w-full object-cover duration-[1.2s] group-hover:scale-110" />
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
    </>
  )
}
