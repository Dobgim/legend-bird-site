import { Link, Navigate, useParams } from 'react-router'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Img, PageHero, Reveal } from '../components/ui'
import CTA from '../components/CTA'
import { posts } from '../data/content'

export default function Post() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)
  if (!post) return <Navigate to="/journal" replace />
  const next = posts[(posts.indexOf(post) + 1) % posts.length]
  return (
    <>
      <PageHero eyebrow={`${post.category} · ${post.read} read`} title={post.title} image={post.image} />
      <article className="bg-cream py-20 text-ink">
        <div className="mx-auto max-w-2xl px-5">
          <Link to="/journal" className="inline-flex items-center gap-2 text-sm font-semibold text-ink/55 hover:text-ink"><ArrowLeft className="size-4" />All articles</Link>
          <p className="h-display mt-8 text-2xl leading-relaxed text-ink/85">{post.excerpt}</p>
          {post.body.map((b, i) => (
            <Reveal key={i}>
              {b.h && <h2 className="h-display mt-12 text-3xl">{b.h}</h2>}
              <p className="mt-4 text-lg leading-relaxed text-ink/70">{b.p}</p>
            </Reveal>
          ))}
          <Link to={`/journal/${next.slug}`} className="group mt-20 flex items-center gap-5 rounded-3xl bg-white p-5 transition hover:shadow-xl">
            <span className="size-24 shrink-0 overflow-hidden rounded-2xl"><Img id={next.image} alt="" ratio={1} widths={[200]} sizes="96px" className="h-full w-full object-cover" /></span>
            <span className="flex-1"><span className="text-xs font-semibold tracking-widest text-bark uppercase">Next article</span><span className="h-display mt-1 block text-xl leading-snug">{next.title}</span></span>
            <ArrowUpRight className="size-6 shrink-0 transition group-hover:rotate-45" />
          </Link>
        </div>
      </article>
      <CTA />
    </>
  )
}
