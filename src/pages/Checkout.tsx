import { motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { Banknote, CheckCircle2, CreditCard, Smartphone, Store, Tag, Truck } from 'lucide-react'
import { Img } from '../components/ui'
import { useCartTotals, useShop } from '../store/shop'
import { money } from '../lib/img'
import { site } from '../data/site'

const PROMOS: Record<string, number> = { FIRSTFLIGHT: 0.15 }

function Opt({ value, cur, set, icon: Icon, label, sub }: { value: string; cur: string; set: (v: never) => void; icon: typeof Truck; label: string; sub: string }) {
  return (
  <label className={`flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 transition ${cur === value ? 'border-ink bg-white' : 'border-ink/10 hover:border-ink/30'}`}>
    <input type="radio" className="sr-only" checked={cur === value} onChange={() => set(value as never)} />
    <Icon className="size-5 text-ember" />
    <span className="flex-1"><span className="block font-semibold">{label}</span><span className="text-xs text-ink/55">{sub}</span></span>
    <span className={`size-5 rounded-full border-2 ${cur === value ? 'border-[6px] border-ink' : 'border-ink/25'}`} />
  </label>
  )
}

export default function Checkout() {
  const { lines, subtotal, shipping } = useCartTotals()
  const clear = useShop((s) => s.clear)
  const [method, setMethod] = useState<'delivery' | 'pickup'>('delivery')
  const [pay, setPay] = useState('cash')
  const [code, setCode] = useState('')
  const [promo, setPromo] = useState<{ code: string; rate: number } | null>(null)
  const [promoError, setPromoError] = useState('')
  const [order, setOrder] = useState<{ id: string; total: number; name: string } | null>(null)

  const discount = promo ? Math.round(subtotal * promo.rate * 100) / 100 : 0
  const ship = method === 'pickup' ? 0 : shipping
  const total = subtotal - discount + ship

  const applyPromo = () => {
    const c = code.trim().toUpperCase()
    if (PROMOS[c]) { setPromo({ code: c, rate: PROMOS[c] }); setPromoError('') }
    else { setPromo(null); setPromoError('That code isn’t valid.') }
  }

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setOrder({ id: 'PLM-' + Math.random().toString(36).slice(2, 8).toUpperCase(), total, name: String(data.get('name')).split(' ')[0] })
    clear()
  }

  if (order) {
    return (
      <section className="grid min-h-screen place-items-center bg-cream px-5 pt-24 pb-16 text-ink">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-lg rounded-3xl bg-white p-10 text-center shadow-xl">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}><CheckCircle2 className="mx-auto size-16 text-leaf" /></motion.div>
          <h1 className="h-display mt-6 text-4xl">Thank you, {order.name}!</h1>
          <p className="mt-3 text-ink/65">Order <b className="text-ink">{order.id}</b> is confirmed. A keeper will call you within the hour to arrange {method === 'pickup' ? 'your farm pickup' : 'delivery'}.</p>
          <p className="mt-6 text-sm text-ink/50">Total due on {method === 'pickup' ? 'pickup' : 'delivery'}</p>
          <p className="h-display text-4xl">{money(order.total)}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/shop" className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream">Keep shopping</Link>
            <Link to="/" className="rounded-full border border-ink/15 px-6 py-3 text-sm font-semibold">Back home</Link>
          </div>
        </motion.div>
      </section>
    )
  }

  if (lines.length === 0) {
    return (
      <section className="grid min-h-[80vh] place-items-center bg-cream pt-24 text-center text-ink">
        <div>
          <h1 className="h-display text-4xl">Nothing to check out yet</h1>
          <Link to="/shop" className="mt-6 inline-flex rounded-full bg-ink px-7 py-3.5 font-semibold text-cream">Browse the shop</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-cream pt-32 pb-24 text-ink">
      <form onSubmit={submit} className="container-x grid gap-10 lg:grid-cols-[1fr_400px]">
        <div className="space-y-10">
          <h1 className="h-display text-5xl">Checkout</h1>

          <fieldset>
            <legend className="text-lg font-bold">1. Your details</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <input name="name" required placeholder="Full name" autoComplete="name" className="field" />
              <input name="phone" required type="tel" placeholder="Phone number" autoComplete="tel" className="field" />
              <input name="email" type="email" placeholder="Email (for your receipt)" autoComplete="email" className="field sm:col-span-2" />
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-lg font-bold">2. Delivery</legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Opt value="delivery" cur={method} set={setMethod} icon={Truck} label="Home delivery" sub={shipping ? `${money(shipping)} · free over $150` : 'Free'} />
              <Opt value="pickup" cur={method} set={setMethod} icon={Store} label="Farm pickup" sub="Free · Mon–Sat" />
            </div>
            {method === 'delivery' && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4 grid gap-4 sm:grid-cols-2">
                <input name="address" required placeholder="Street address" autoComplete="street-address" className="field sm:col-span-2" />
                <input name="city" required placeholder="Town / city" autoComplete="address-level2" className="field" />
                <input name="date" type="date" className="field" aria-label="Preferred delivery date" />
              </motion.div>
            )}
            <textarea name="notes" rows={3} placeholder="Notes for our team (gate code, coop ready?, etc.)" className="field mt-4" />
          </fieldset>

          <fieldset>
            <legend className="text-lg font-bold">3. Payment — on {method === 'pickup' ? 'pickup' : 'delivery'}</legend>
            <p className="mt-1 text-sm text-ink/55">Nothing is charged online. You pay when your order arrives.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <Opt value="cash" cur={pay} set={setPay} icon={Banknote} label="Cash" sub="Exact change helps" />
              <Opt value="card" cur={pay} set={setPay} icon={CreditCard} label="Card" sub="Terminal on arrival" />
              <Opt value="momo" cur={pay} set={setPay} icon={Smartphone} label="Mobile money" sub="Pay to our number" />
            </div>
          </fieldset>
        </div>

        <aside className="h-fit rounded-3xl bg-ink p-7 text-cream lg:sticky lg:top-28">
          <h2 className="h-display text-2xl">Your order</h2>
          <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">
            {lines.map((l) => (
              <li key={l.slug} className="flex items-center gap-4">
                <span className="relative size-14 shrink-0 overflow-hidden rounded-xl">
                  <Img id={l.product.images[0]} alt="" ratio={1} widths={[160]} sizes="56px" className="h-full w-full object-cover" />
                </span>
                <span className="flex-1 text-sm"><span className="block font-semibold">{l.product.name}</span><span className="text-cream/50">Qty {l.qty}</span></span>
                <span className="text-sm font-semibold">{money(l.total)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-2">
            <label className="relative flex-1">
              <span className="sr-only">Promo code</span>
              <Tag className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-cream/40" />
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code" className="field-dark pl-11 uppercase" />
            </label>
            <button type="button" onClick={applyPromo} className="rounded-xl bg-white/10 px-4 text-sm font-semibold transition hover:bg-white/20">Apply</button>
          </div>
          {promo && <p className="mt-2 text-xs text-leaf">{promo.code} applied — {promo.rate * 100}% off</p>}
          {promoError && <p className="mt-2 text-xs text-ember">{promoError}</p>}
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-cream/60">Subtotal</dt><dd>{money(subtotal)}</dd></div>
            {discount > 0 && <div className="flex justify-between text-leaf"><dt>Discount</dt><dd>−{money(discount)}</dd></div>}
            <div className="flex justify-between"><dt className="text-cream/60">{method === 'pickup' ? 'Farm pickup' : 'Delivery'}</dt><dd>{ship ? money(ship) : 'Free'}</dd></div>
            <div className="flex justify-between border-t border-white/10 pt-3 text-xl font-semibold"><dt>Total</dt><dd>{money(total)}</dd></div>
          </dl>
          <motion.button whileTap={{ scale: 0.97 }} type="submit" className="mt-6 w-full rounded-full bg-amber py-4 font-semibold text-ink transition hover:bg-amber-soft">Place order · {money(total)}</motion.button>
          <p className="mt-4 text-center text-xs text-cream/45">Questions? Call {site.phone}</p>
        </aside>
      </form>
    </section>
  )
}
