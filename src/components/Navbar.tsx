import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ArrowRight, Heart, Menu, ShoppingBag, X } from 'lucide-react'
import { nav, site } from '../data/site'
import { useShop } from '../store/shop'
import { useDaily } from '../data/daily'
import { daysToChristmas, isChristmasSeason } from '../data/christmas'
import { SantaHat } from './Christmas'
import { Img } from './ui'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`group relative flex items-center gap-2.5 ${className}`} aria-label={`${site.name} home`}>
      {isChristmasSeason() && <SantaHat className="absolute -top-4 -left-2.5 z-10 w-7 -rotate-[28deg] transition-transform duration-500 group-hover:-rotate-[40deg]" />}
      <svg viewBox="0 0 40 40" className="size-9 transition-transform duration-500 group-hover:-rotate-12" aria-hidden>
        <circle cx="20" cy="20" r="19" className="fill-amber" />
        <path d="M11 27c3-9 9-15 19-17-3 3-5 6-6 9 2 0 3-1 5-2-3 6-8 10-14 10l-4 3z" className="fill-ink" />
        <circle cx="25.5" cy="14" r="1.2" className="fill-amber" />
      </svg>
      <span className="h-display text-2xl">{site.name}</span>
    </Link>
  )
}

export default function Navbar() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const count = useShop((s) => s.cart.reduce((a, l) => a + l.qty, 0))
  const wish = useShop((s) => s.wishlist.length)
  const openCart = useShop((s) => s.openCart)
  const today = useDaily()
  const xmas = isChristmasSeason()
  const menu = xmas ? [...nav.slice(1, 4), { to: '/christmas', label: 'Christmas' }, ...nav.slice(4)] : nav.slice(1)
  // Pages that start on a light background (no dark hero) need a solid bar from the top
  const lightTop = ['/cart', '/checkout', '/wishlist'].includes(pathname) || pathname.startsWith('/shop/')

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 300 && !open && pathname !== '/shop')
    setSolid(y > 40)
  })

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-110%' : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border-color] duration-500 ${
          lightTop ? 'border-b border-white/5 bg-ink' : solid || open ? 'border-b border-white/5 bg-ink/75 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        {/* Daily good-news bar — a different message every day of the week */}
        <AnimatePresence initial={false}>
          {!solid && !open && (
            <motion.div initial={{ height: 0 }} animate={{ height: 40 }} exit={{ height: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden bg-gradient-to-r from-amber via-amber-soft to-amber text-ink">
              <Link to={today.to} className="container-x group flex h-10 items-center justify-center gap-3 text-sm">
                <span className="size-6 shrink-0 overflow-hidden rounded-full ring-2 ring-ink/15"><Img id={today.image} alt="" ratio={1} widths={[96]} sizes="24px" eager className="h-full w-full object-cover" /></span>
                <b className="shrink-0">{today.headline}</b>
                <span className="hidden truncate text-ink/75 md:inline">— {today.message}</span>
                {xmas && daysToChristmas() > 0 && <span className="hidden shrink-0 rounded-full bg-berry px-2.5 py-0.5 text-xs font-bold text-cream lg:inline">{daysToChristmas()} days to Christmas</span>}
                <span className="flex shrink-0 items-center gap-1 font-semibold underline-offset-4 group-hover:underline">{today.cta}<ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" /></span>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <Logo />
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {menu.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${n.to === '/christmas' ? 'bg-berry/90 text-cream hover:bg-berry' : isActive ? 'text-amber' : 'text-cream/75 hover:text-cream'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {n.label}
                    {isActive && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-amber" />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-1.5">
            <Link to="/wishlist" className="relative grid size-10 place-items-center rounded-full text-cream/80 transition hover:bg-white/10 hover:text-cream" aria-label="Wishlist">
              <Heart className="size-5" />
              {wish > 0 && <Badge n={wish} />}
            </Link>
            <button onClick={() => openCart(true)} className="relative grid size-10 place-items-center rounded-full text-cream/80 transition hover:bg-white/10 hover:text-cream" aria-label="Open cart">
              <ShoppingBag className="size-5" />
              {count > 0 && <Badge n={count} />}
            </button>
            <Link to="/book" className="ml-2 hidden rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-amber-soft sm:inline-flex">
              Book a visit
            </Link>
            <button onClick={() => setOpen((o) => !o)} className="grid size-10 place-items-center rounded-full text-cream transition hover:bg-white/10 xl:hidden" aria-label="Menu" aria-expanded={open}>
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 grid bg-ink pt-32 xl:hidden"
          >
            <div className="absolute inset-0 opacity-25">
              <Img id="photo-1785963671545-73bcd2ea8664" alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/40" />
            </div>
            <nav className="container-x relative flex flex-col gap-1 overflow-y-auto pb-10" aria-label="Mobile">
              {[nav[0], ...menu, { to: '/faq', label: 'FAQ' }, { to: '/book', label: 'Book a visit' }].map((n, i) => (
                <motion.div key={n.to} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                  <NavLink to={n.to} className={({ isActive }) => `h-display flex items-baseline gap-4 py-2 text-4xl ${isActive ? 'text-amber' : 'text-cream'}`}>
                    <span className="font-sans text-xs text-cream/40">{String(i + 1).padStart(2, '0')}</span>
                    {n.label}
                  </NavLink>
                </motion.div>
              ))}
              <p className="mt-8 text-sm text-cream/50">{site.phone} · {site.email}</p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Badge({ n }: { n: number }) {
  return (
    <motion.span key={n} initial={{ scale: 0.4 }} animate={{ scale: 1 }} className="absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full bg-amber px-1 text-[10px] leading-5 font-bold text-ink">
      {n}
    </motion.span>
  )
}
