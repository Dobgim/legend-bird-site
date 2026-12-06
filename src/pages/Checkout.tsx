import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'
import { AlertCircle, ArrowLeft, Check, CheckCircle2, Loader2, Lock, Store, Tag, Truck } from 'lucide-react'
import { Img } from '../components/ui'
import { useCartTotals, useShop } from '../store/shop'
import { money } from '../lib/img'
import { sendToOwner } from '../lib/send'
import { PAYMENT_DETAILS } from '../config'
import { site } from '../data/site'
import { christmasPromo, isChristmasSeason } from '../data/christmas'

const PROMOS: Record<string, number> = { FIRSTFLIGHT: 0.15 }
const activePromos = (): Record<string, number> => (isChristmasSeason() ? { ...PROMOS, [christmasPromo.code]: christmasPromo.rate } : PROMOS)

type PayId = 'paypal' | 'zelle' | 'chime' | 'giftcard'
const payments: { id: PayId; name: string; logo: string; note: string; bg: string }[] = [
  { id: 'paypal', name: 'PayPal', logo: '/payments/paypal.svg', note: 'Pay with your PayPal balance or linked card', bg: 'bg-white' },
  { id: 'zelle', name: 'Zelle', logo: '/payments/zelle.svg', note: 'Send from your bank app in minutes', bg: 'bg-white' },
  { id: 'chime', name: 'Chime', logo: '/payments/chime.svg', note: 'Pay with Chime Pay Anyone', bg: 'bg-white' },
  { id: 'giftcard', name: 'Plumora Gift Card', logo: '/payments/giftcard.svg', note: 'Redeem a Plumora gift card code', bg: 'bg-ink' },
]

const steps = ['Your details', 'Payment', 'Review & confirm']

interface Details { name: string; email: string; phone: string }

function Stepper({ step }: { step: number }) {
  return (
    <ol className="flex items-center gap-3">
      {steps.map((s, i) => (
        <li key={s} className="flex flex-1 items-center gap-3">
          <span className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors duration-500 ${i < step ? 'bg-leaf text-ink' : i === step ? 'bg-ink text-amber' : 'bg-ink/10 text-ink/40'}`}>
            {i < step ? <Check className="size-4" /> : i + 1}
          </span>
          <span className={`hidden text-sm font-semibold sm:block ${i <= step ? 'text-ink' : 'text-ink/40'}`}>{s}</span>
          {i < steps.length - 1 && (
            <span className="relative h-0.5 flex-1 overflow-hidden rounded bg-ink/10">
              <motion.span className="absolute inset-y-0 left-0 bg-ink" animate={{ width: i < step ? '100%' : '0%' }} transition={{ duration: 0.5 }} />
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

const slide = { initial: { opacity: 0, x: 40 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -40 }, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const } }

export default function Checkout() {
  const { lines, subtotal, shipping } = useCartTotals()
  const clear = useShop((s) => s.clear)

  const [step, setStep] = useState(0)
  const [details, setDetails] = useState<Details>({ name: '', email: '', phone: '' })
  const [pay, setPay] = useState<PayId | null>(null)
  const [giftCode, setGiftCode] = useState('')
  const [method, setMethod] = useState<'delivery' | 'pickup'>('delivery')
  const [address, setAddress] = useState({ street: '', city: '', date: '', notes: '' })
  const [code, setCode] = useState('')
  const [promo, setPromo] = useState<{ code: string; rate: number } | null>(null)
  const [promoError, setPromoError] = useState('')
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  const [order, setOrder] = useState<{ id: string; total: number; name: string; pay: PayId } | null>(null)

  const discount = promo ? Math.round(subtotal * promo.rate * 100) / 100 : 0
  const ship = method === 'pickup' ? 0 : shipping
  const total = subtotal - discount + ship
  const payment = payments.find((p) => p.id === pay)

  const applyPromo = () => {
    const c = code.trim().toUpperCase()
    const codes = activePromos()
    if (codes[c]) { setPromo({ code: c, rate: codes[c] }); setPromoError('') }
    else { setPromo(null); setPromoError('That code isn’t valid.') }
  }

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!payment) return
    setSending(true); setSendError(false)
    const id = 'PLM-' + Math.random().toString(36).slice(2, 8).toUpperCase()
    const ok = await sendToOwner(`New order ${id} — ${money(total)} — ${payment.name}`, {
      'Order number': id,
      'Customer name': details.name,
      'Customer email': details.email,
      'Customer phone': details.phone,
      'Payment method': payment.name + (pay === 'giftcard' ? ` (code: ${giftCode.trim().toUpperCase()})` : ''),
      Fulfilment: method === 'pickup' ? 'Farm pickup' : 'Home delivery',
      Address: method === 'pickup' ? '—' : `${address.street}, ${address.city}`,
      'Preferred date': address.date || 'Any',
      Items: lines.map((l) => `${l.qty} x ${l.product.name} (${l.product.unit}) = ${money(l.total)}`).join('\n'),
      Subtotal: money(subtotal),
      Discount: promo ? `${promo.code} −${money(discount)}` : 'None',
      Delivery: ship ? money(ship) : 'Free',
      Total: money(total),
      Notes: address.notes || '—',
    }, details.email)
    setSending(false)
    if (!ok) { setSendError(true); return }
    setOrder({ id, total, name: details.name.split(' ')[0], pay: payment.id })
    clear()
  }

  /* ---------- Confirmation ---------- */
  if (order) {
    const p = payments.find((x) => x.id === order.pay)!
    const handle = order.pay === 'giftcard' ? null : PAYMENT_DETAILS[order.pay]
    return (
      <section className="grid min-h-screen place-items-center bg-cream px-5 pt-28 pb-16 text-ink">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-xl sm:p-10">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}><CheckCircle2 className="mx-auto size-16 text-leaf" /></motion.div>
          <h1 className="h-display mt-6 text-4xl">Thank you, {order.name}!</h1>
          <p className="mt-3 text-ink/65">Order <b className="text-ink">{order.id}</b> has been sent to our team. A confirmation will follow by email.</p>
          <div className="mt-8 rounded-2xl border border-ink/10 bg-cream p-6 text-left">
            <div className="flex items-center gap-4">
              <span className={`grid h-12 w-20 shrink-0 place-items-center overflow-hidden rounded-lg ${p.bg} ring-1 ring-ink/10`}><img src={p.logo} alt={p.name} className={p.id === 'giftcard' ? 'h-full w-full object-cover' : 'max-h-8 max-w-16 object-contain'} /></span>
              <div><p className="text-sm text-ink/55">Amount due</p><p className="h-display text-3xl">{money(order.total)}</p></div>
            </div>
            {handle ? (
              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                Send your payment via <b className="text-ink">{p.name}</b> to <b className="break-all text-ink">{handle}</b> and write <b className="text-ink">{order.id}</b> in the note so we can match it to your order.
              </p>
            ) : (
              <p className="mt-5 text-sm leading-relaxed text-ink/70">We’ll verify your gift card balance and email you if anything is left to pay.</p>
            )}
          </div>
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
    <section className="bg-cream pt-40 pb-24 text-ink">
      <div className="grid-cols-1 container-x grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div>
          <h1 className="h-display text-5xl">Checkout</h1>
          <div className="mt-8"><Stepper step={step} /></div>
          <p className="mt-3 text-sm font-semibold sm:hidden">Step {step + 1} of 3 · <span className="text-ink/60">{steps[step]}</span></p>

          <div className="mt-10 rounded-3xl bg-white p-6 sm:p-9">
            <AnimatePresence mode="wait">
              {/* ---------- Step 1: details ---------- */}
              {step === 0 && (
                <motion.form key="s1" {...slide} onSubmit={(e) => { e.preventDefault(); setStep(1) }}>
                  <h2 className="h-display text-3xl">Who’s ordering?</h2>
                  <p className="mt-1 text-sm text-ink/55">We’ll use these to confirm your order and arrange delivery.</p>
                  <div className="grid-cols-1 mt-6 grid gap-4 sm:grid-cols-2">
                    <label className="text-sm font-semibold sm:col-span-2">Full name
                      <input required value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} autoComplete="name" placeholder="Jane Doe" className="field mt-2 font-normal" />
                    </label>
                    <label className="text-sm font-semibold">Email
                      <input required type="email" value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} autoComplete="email" placeholder="jane@email.com" className="field mt-2 font-normal" />
                    </label>
                    <label className="text-sm font-semibold">Phone
                      <input required type="tel" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} autoComplete="tel" placeholder="+1 555 000 0000" className="field mt-2 font-normal" />
                    </label>
                  </div>
                  <button className="mt-8 w-full rounded-full bg-ink py-4 font-semibold text-cream transition hover:bg-moss">Continue to payment</button>
                </motion.form>
              )}

              {/* ---------- Step 2: payment ---------- */}
              {step === 1 && (
                <motion.form key="s2" {...slide} onSubmit={(e) => { e.preventDefault(); if (pay) setStep(2) }}>
                  <h2 className="h-display text-3xl">How would you like to pay?</h2>
                  <p className="mt-1 text-sm text-ink/55">Nothing is charged now. You’ll get payment instructions after placing your order.</p>
                  <div className="grid-cols-1 mt-6 grid gap-4 sm:grid-cols-2" role="radiogroup" aria-label="Payment method">
                    {payments.map((p) => {
                      const on = pay === p.id
                      return (
                        <motion.button
                          type="button" key={p.id} role="radio" aria-checked={on}
                          whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}
                          onClick={() => setPay(p.id)}
                          className={`relative flex flex-col items-start gap-4 rounded-2xl border-2 p-5 text-left transition-colors ${on ? 'border-ink bg-sand/40 shadow-lg' : 'border-ink/10 hover:border-ink/30'}`}
                        >
                          <span className={`grid h-16 w-full place-items-center overflow-hidden rounded-xl ${p.bg} ring-1 ring-ink/5`}>
                            <img src={p.logo} alt={`${p.name} logo`} className={p.id === 'giftcard' ? 'h-full w-full object-cover' : 'max-h-10 max-w-[70%] object-contain'} />
                          </span>
                          <span>
                            <span className="block font-bold">{p.name}</span>
                            <span className="text-xs text-ink/55">{p.note}</span>
                          </span>
                          <span className={`absolute top-3 right-3 grid size-6 place-items-center rounded-full transition ${on ? 'bg-ink text-amber' : 'border-2 border-ink/20'}`}>{on && <Check className="size-3.5" />}</span>
                        </motion.button>
                      )
                    })}
                  </div>
                  <AnimatePresence>
                    {pay === 'giftcard' && (
                      <motion.label initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-5 block overflow-hidden text-sm font-semibold">
                        Gift card code
                        <input required value={giftCode} onChange={(e) => setGiftCode(e.target.value)} placeholder="PLUM-XXXX-XXXX" className="field mt-2 font-mono font-normal uppercase" />
                      </motion.label>
                    )}
                  </AnimatePresence>
                  <div className="mt-8 flex gap-3">
                    <button type="button" onClick={() => setStep(0)} className="grid size-14 shrink-0 place-items-center rounded-full border border-ink/15 transition hover:border-ink" aria-label="Back"><ArrowLeft className="size-5" /></button>
                    <button disabled={!pay} className="flex-1 rounded-full bg-ink py-4 font-semibold text-cream transition hover:bg-moss disabled:opacity-40">Continue to review</button>
                  </div>
                </motion.form>
              )}

              {/* ---------- Step 3: delivery + review ---------- */}
              {step === 2 && payment && (
                <motion.form key="s3" {...slide} onSubmit={placeOrder}>
                  <h2 className="h-display text-3xl">Delivery & review</h2>
                  <div className="grid-cols-1 mt-6 grid gap-3 sm:grid-cols-2">
                    {([['delivery', Truck, 'Home delivery', shipping ? `${money(shipping)} · free over $150` : 'Free'], ['pickup', Store, 'Farm pickup', 'Free · Mon–Sat']] as const).map(([v, Icon, label, sub]) => (
                      <button type="button" key={v} onClick={() => setMethod(v)} className={`flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition ${method === v ? 'border-ink bg-sand/40' : 'border-ink/10 hover:border-ink/30'}`}>
                        <Icon className="size-5 text-ember" />
                        <span className="flex-1"><span className="block font-semibold">{label}</span><span className="text-xs text-ink/55">{sub}</span></span>
                        <span className={`size-5 rounded-full border-2 ${method === v ? 'border-[6px] border-ink' : 'border-ink/25'}`} />
                      </button>
                    ))}
                  </div>
                  {method === 'delivery' && (
                    <div className="grid-cols-1 mt-4 grid gap-4 sm:grid-cols-2">
                      <input required value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} placeholder="Street address" autoComplete="street-address" className="field sm:col-span-2" />
                      <input required value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} placeholder="Town / city" autoComplete="address-level2" className="field" />
                      <input type="date" value={address.date} onChange={(e) => setAddress({ ...address, date: e.target.value })} className="field" aria-label="Preferred delivery date" />
                    </div>
                  )}
                  <textarea value={address.notes} onChange={(e) => setAddress({ ...address, notes: e.target.value })} rows={2} placeholder="Notes for our team (optional)" className="field mt-4" />

                  <dl className="grid-cols-1 mt-6 grid gap-3 rounded-2xl bg-cream p-5 text-sm sm:grid-cols-2">
                    <div><dt className="text-ink/50">Contact</dt><dd className="font-semibold">{details.name}</dd><dd className="text-ink/65">{details.email} · {details.phone}</dd></div>
                    <div>
                      <dt className="text-ink/50">Payment</dt>
                      <dd className="mt-1 flex items-center gap-3">
                        <span className={`grid h-8 w-14 place-items-center overflow-hidden rounded-md ${payment.bg} ring-1 ring-ink/10`}><img src={payment.logo} alt="" className={payment.id === 'giftcard' ? 'h-full w-full object-cover' : 'max-h-5 max-w-11 object-contain'} /></span>
                        <span className="font-semibold">{payment.name}</span>
                        <button type="button" onClick={() => setStep(1)} className="text-xs underline underline-offset-2">Change</button>
                      </dd>
                    </div>
                  </dl>

                  {sendError && (
                    <p className="mt-5 flex gap-3 rounded-2xl bg-ember/10 p-4 text-sm text-ink">
                      <AlertCircle className="size-5 shrink-0 text-ember" />
                      <span>We couldn’t send your order just now. Please try again, or call us on <b>{site.phone}</b> and we’ll take it by phone.</span>
                    </p>
                  )}
                  <div className="mt-8 flex gap-3">
                    <button type="button" onClick={() => setStep(1)} className="grid size-14 shrink-0 place-items-center rounded-full border border-ink/15 transition hover:border-ink" aria-label="Back"><ArrowLeft className="size-5" /></button>
                    <motion.button whileTap={{ scale: 0.97 }} disabled={sending} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-amber py-4 font-semibold text-ink transition hover:bg-amber-soft disabled:opacity-60">
                      {sending ? <><Loader2 className="size-5 animate-spin" />Sending your order…</> : <><Lock className="size-4" />Place order · {money(total)}</>}
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ---------- Summary ---------- */}
        <aside className="h-fit rounded-3xl bg-ink p-7 text-cream lg:sticky lg:top-28">
          <h2 className="h-display text-2xl">Your order</h2>
          <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">
            {lines.map((l) => (
              <li key={l.slug} className="flex items-center gap-4">
                <span className="relative size-14 shrink-0 overflow-hidden rounded-xl">
                  <Img id={l.product.images[0]} alt="" ratio={1} widths={[160]} sizes="56px" className="h-full w-full object-cover" />
                  <span className="absolute top-0.5 right-0.5 grid size-5 place-items-center rounded-full bg-amber text-[10px] font-bold text-ink">{l.qty}</span>
                </span>
                <span className="flex-1 text-sm font-semibold">{l.product.name}</span>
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
          <div className="mt-6 flex items-center justify-center gap-2 border-t border-white/10 pt-5">
            {payments.map((p) => (
              <span key={p.id} className={`grid h-8 w-14 place-items-center overflow-hidden rounded-md ${p.bg}`}><img src={p.logo} alt={p.name} className={p.id === 'giftcard' ? 'h-full w-full object-cover' : 'max-h-5 max-w-11 object-contain'} /></span>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-cream/45">Questions? Call {site.phone}</p>
        </aside>
      </div>
    </section>
  )
}
