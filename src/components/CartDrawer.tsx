import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { Link } from 'react-router'
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react'
import { FREE_SHIPPING, useCartTotals, useShop } from '../store/shop'
import { money } from '../lib/img'
import { Img } from './ui'

export function QtyStepper({ slug, qty, dark = false }: { slug: string; qty: number; dark?: boolean }) {
  const setQty = useShop((s) => s.setQty)
  return (
    <div className={`inline-flex items-center rounded-full border ${dark ? 'border-white/15' : 'border-ink/15'}`}>
      <button onClick={() => setQty(slug, qty - 1)} className="grid size-8 place-items-center rounded-full transition hover:bg-current/10" aria-label="Decrease quantity"><Minus className="size-3.5" /></button>
      <span className="w-7 text-center text-sm font-semibold tabular-nums">{qty}</span>
      <button onClick={() => setQty(slug, qty + 1)} className="grid size-8 place-items-center rounded-full transition hover:bg-current/10" aria-label="Increase quantity"><Plus className="size-3.5" /></button>
    </div>
  )
}

export function ShippingBar({ subtotal, dark = false }: { subtotal: number; dark?: boolean }) {
  const pct = Math.min(100, (subtotal / FREE_SHIPPING) * 100)
  const left = FREE_SHIPPING - subtotal
  return (
    <div>
      <p className={`flex items-center gap-2 text-xs ${dark ? 'text-cream/70' : 'text-ink/70'}`}>
        <Truck className="size-4 text-amber" />
        {left > 0 ? <>Add <b>{money(left)}</b> more for free delivery</> : <b>You’ve unlocked free delivery</b>}
      </p>
      <div className={`mt-2 h-1.5 overflow-hidden rounded-full ${dark ? 'bg-white/10' : 'bg-ink/10'}`}>
        <motion.div className="h-full rounded-full bg-gradient-to-r from-amber to-ember" animate={{ width: `${pct}%` }} transition={{ duration: 0.6 }} />
      </div>
    </div>
  )
}

export default function CartDrawer() {
  const open = useShop((s) => s.cartOpen)
  const setOpen = useShop((s) => s.openCart)
  const remove = useShop((s) => s.remove)
  const { lines, subtotal, count } = useCartTotals()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setOpen])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-[60] bg-ink/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
          <motion.aside
            role="dialog" aria-label="Shopping cart"
            className="fixed top-0 right-0 z-[61] flex h-full w-full max-w-md flex-col bg-cream text-ink shadow-2xl"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <h2 className="h-display text-2xl">Your cart <span className="text-ink/40">({count})</span></h2>
              <button onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-full transition hover:bg-ink/5" aria-label="Close cart"><X className="size-5" /></button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
                <div className="grid size-20 animate-float place-items-center rounded-full bg-sand"><ShoppingBag className="size-8 text-bark" /></div>
                <p className="h-display text-2xl">Your nest is empty</p>
                <p className="text-sm text-ink/60">Find healthy birds, fresh eggs and everything to care for them.</p>
                <Link to="/shop" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition hover:bg-moss">Browse the shop</Link>
              </div>
            ) : (
              <>
                <div className="px-6 pt-5"><ShippingBar subtotal={subtotal} /></div>
                <ul className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li key={l.slug} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30, height: 0 }} className="flex gap-4">
                        <Link to={`/shop/${l.slug}`} onClick={() => setOpen(false)} className="size-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                          <Img id={l.product.images[0]} alt={l.product.name} widths={[200]} ratio={1} sizes="80px" className="h-full w-full object-cover" />
                        </Link>
                        <div className="flex flex-1 flex-col">
                          <div className="flex justify-between gap-2">
                            <div>
                              <p className="font-semibold leading-tight">{l.product.name}</p>
                              <p className="text-xs text-ink/50">{l.product.unit}</p>
                            </div>
                            <p className="font-semibold">{money(l.total)}</p>
                          </div>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <QtyStepper slug={l.slug} qty={l.qty} />
                            <button onClick={() => remove(l.slug)} className="text-ink/40 transition hover:text-ember" aria-label={`Remove ${l.product.name}`}><Trash2 className="size-4" /></button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="space-y-3 border-t border-ink/10 px-6 py-5">
                  <div className="flex justify-between text-lg font-semibold"><span>Subtotal</span><span>{money(subtotal)}</span></div>
                  <p className="text-xs text-ink/50">Delivery calculated at checkout. Pay with PayPal, Zelle, Chime or gift card.</p>
                  <Link to="/checkout" onClick={() => setOpen(false)} className="block rounded-full bg-amber py-4 text-center font-semibold text-ink transition hover:bg-amber-soft">Checkout · {money(subtotal)}</Link>
                  <Link to="/cart" onClick={() => setOpen(false)} className="block py-1 text-center text-sm font-medium text-ink/60 underline-offset-4 hover:underline">View full cart</Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
