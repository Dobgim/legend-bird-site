import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Suspense, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import Lenis from 'lenis'
import { ArrowUp, Check, MessageCircle } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'
import CartDrawer from './CartDrawer'
import { useShop } from '../store/shop'
import { site } from '../data/site'
import { getProduct } from '../data/products'
import { posts, services } from '../data/content'

const titles: Record<string, string> = {
  '/about': 'About Us', '/services': 'Services', '/shop': 'Shop', '/cart': 'Your Cart', '/checkout': 'Checkout',
  '/wishlist': 'Wishlist', '/species': 'Bird Library', '/gallery': 'Gallery', '/journal': 'Journal', '/faq': 'FAQ',
  '/contact': 'Contact', '/book': 'Book a Visit', '/christmas': 'Christmas Shop',
}

function pageTitle(path: string) {
  const home = 'Plumora | Birds, Poultry & Avian Care'
  if (path === '/') return home
  const [, section, slug] = path.split('/')
  let name: string | undefined = titles['/' + section]
  if (slug && section === 'shop') name = getProduct(slug)?.name
  if (slug && section === 'services') name = services.find((x) => x.slug === slug)?.title
  if (slug && section === 'journal') name = posts.find((x) => x.slug === slug)?.title
  return name ? `${name} | Plumora` : 'Page not found | Plumora'
}

let lenis: Lenis | null = null

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-gradient-to-r from-amber to-ember" />
}

function Toast() {
  const toast = useShop((s) => s.toast)
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (!toast) return
    setShow(true)
    const t = setTimeout(() => setShow(false), 2200)
    return () => clearTimeout(t)
  }, [toast])
  return (
    <AnimatePresence>
      {show && toast && (
        <motion.div
          key={toast.id}
          role="status"
          initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-6 left-1/2 z-[80] flex -translate-x-1/2 items-center gap-3 rounded-full bg-cream px-5 py-3 text-sm font-semibold text-ink shadow-2xl"
        >
          <span className="grid size-6 place-items-center rounded-full bg-leaf"><Check className="size-3.5" /></span>
          {toast.text}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Floaters() {
  const [up, setUp] = useState(false)
  useEffect(() => {
    const on = () => setUp(window.scrollY > 900)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div className="fixed right-3 bottom-3 z-40 flex flex-col gap-2 sm:right-5 sm:bottom-5 sm:gap-3">
      <AnimatePresence>
        {up && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }))}
            className="grid size-11 place-items-center rounded-full border border-white/10 bg-moss/90 sm:size-12 text-cream shadow-xl backdrop-blur transition hover:bg-fern"
            aria-label="Back to top"
          >
            <ArrowUp className="size-5" />
          </motion.button>
        )}
      </AnimatePresence>
      <a
        href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"
        className="group relative grid size-11 place-items-center rounded-full bg-[#25D366] sm:size-12 text-white shadow-xl transition hover:scale-105"
        aria-label="Chat on WhatsApp"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
        <MessageCircle className="relative size-5" />
      </a>
    </div>
  )
}

function PageLoader() {
  return (
    <div className="grid min-h-screen place-items-center bg-ink">
      <div className="size-10 animate-spin rounded-full border-2 border-amber/20 border-t-amber" />
    </div>
  )
}

export default function Layout() {
  const location = useLocation()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    let id = 0
    const raf = (t: number) => { lenis?.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis?.destroy(); lenis = null }
  }, [])

  // New page always opens at the top, with its own tab title
  useEffect(() => {
    document.title = pageTitle(location.pathname)
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      <a href="#main" className="sr-only z-[90] rounded bg-amber px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <ScrollProgress />
      <Navbar />
      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </motion.main>
      <Footer />
      <CartDrawer />
      <Toast />
      <Floaters />
    </>
  )
}
