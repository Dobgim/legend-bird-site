import { Button, Img } from '../components/ui'

export default function NotFound() {
  return (
    <section className="grain relative grid min-h-screen place-items-center overflow-hidden bg-ink px-5 text-center">
      <div className="absolute inset-0 opacity-30"><Img id="photo-1604005387021-78472965cd6e" alt="" className="h-full w-full animate-kenburns object-cover" /></div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/80" />
      <div className="relative">
        <p className="h-display text-[clamp(6rem,22vw,16rem)] leading-none text-amber">404</p>
        <h1 className="h-display mt-2 text-4xl">This bird has flown the coop.</h1>
        <p className="mt-3 text-cream/60">The page you’re after doesn’t exist — but plenty of feathered friends do.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Button to="/">Back home</Button><Button to="/shop" variant="ghost">Visit the shop</Button></div>
      </div>
    </section>
  )
}
