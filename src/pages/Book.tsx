import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { useSearchParams, Link } from 'react-router'
import { ArrowLeft, CalendarCheck, CheckCircle2 } from 'lucide-react'
import { PageHero } from '../components/ui'
import { services } from '../data/content'
import { sendToOwner } from '../lib/send'
import { site } from '../data/site'

const times = ['08:00', '09:30', '11:00', '13:00', '14:30', '16:00']

export default function Book() {
  const [params] = useSearchParams()
  const plan = params.get('plan')
  const [step, setStep] = useState(0)
  const [service, setService] = useState(params.get('service') ?? (plan ? 'plan' : 'farm-visit'))
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const options = [{ slug: 'farm-visit', title: 'Farm visit & tour' }, ...(plan ? [{ slug: 'plan', title: `${plan} care plan` }] : []), ...services]
  const chosen = options.find((o) => o.slug === service)?.title
  const today = new Date().toISOString().slice(0, 10)

  return (
    <>
      <PageHero eyebrow="Book a visit" title="Pick a time. We’ll take care of the rest." image="photo-1475265030331-ec191c580a5c" />
      <section className="bg-cream py-20 text-ink">
        <div className="mx-auto max-w-3xl px-5">
          <div className="mb-10 flex items-center gap-3">
            {['Service', 'Date & time', 'Your details'].map((s, i) => (
              <div key={s} className="flex flex-1 items-center gap-3">
                <span className={`grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold transition ${i <= step || done ? 'bg-ink text-amber' : 'bg-ink/10 text-ink/40'}`}>{i + 1}</span>
                <span className={`hidden text-sm font-semibold sm:block ${i <= step ? '' : 'text-ink/40'}`}>{s}</span>
                {i < 2 && <span className={`h-px flex-1 ${i < step ? 'bg-ink' : 'bg-ink/15'}`} />}
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-white p-7 sm:p-10">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
                  <CheckCircle2 className="mx-auto size-16 text-leaf" />
                  <h2 className="h-display mt-5 text-4xl">You’re booked in!</h2>
                  <p className="mt-3 text-ink/65"><b>{chosen}</b> on <b>{new Date(date + 'T12:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</b> at <b>{time}</b>. We’ll call to confirm.</p>
                  <Link to="/" className="mt-8 inline-flex rounded-full bg-ink px-7 py-3.5 font-semibold text-cream">Back home</Link>
                </motion.div>
              ) : step === 0 ? (
                <motion.div key="s0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                  <h2 className="h-display text-3xl">What can we help with?</h2>
                  <div className="grid-cols-1 mt-6 grid gap-3 sm:grid-cols-2">
                    {options.map((o) => (
                      <button key={o.slug} onClick={() => setService(o.slug)} className={`rounded-2xl border-2 p-4 text-left font-semibold transition ${service === o.slug ? 'border-ink bg-sand' : 'border-ink/10 hover:border-ink/30'}`}>{o.title}</button>
                    ))}
                  </div>
                  <button onClick={() => setStep(1)} className="mt-8 w-full rounded-full bg-ink py-4 font-semibold text-cream transition hover:bg-moss">Continue</button>
                </motion.div>
              ) : step === 1 ? (
                <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
                  <h2 className="h-display text-3xl">When suits you?</h2>
                  <label className="mt-6 block text-sm font-semibold">Date<input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="field mt-2" /></label>
                  <p className="mt-6 text-sm font-semibold">Time</p>
                  <div className="mt-2 grid grid-cols-3 gap-3">
                    {times.map((t) => (
                      <button key={t} onClick={() => setTime(t)} className={`rounded-xl border-2 py-3 text-sm font-semibold transition ${time === t ? 'border-ink bg-ink text-amber' : 'border-ink/10 hover:border-ink/30'}`}>{t}</button>
                    ))}
                  </div>
                  <div className="mt-8 flex gap-3">
                    <button onClick={() => setStep(0)} className="grid size-14 place-items-center rounded-full border border-ink/15" aria-label="Back"><ArrowLeft className="size-5" /></button>
                    <button disabled={!date || !time} onClick={() => setStep(2)} className="flex-1 rounded-full bg-ink py-4 font-semibold text-cream transition hover:bg-moss disabled:opacity-40">Continue</button>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="s2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} onSubmit={async (e) => {
                  e.preventDefault()
                  const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
                  setBusy(true); setFailed(false)
                  const ok = await sendToOwner(`New booking: ${chosen} — ${date} ${time}`, { Service: chosen ?? service, Date: date, Time: time, ...f }, f.email)
                  setBusy(false)
                  if (ok) setDone(true); else setFailed(true)
                }}>
                  <h2 className="h-display text-3xl">Almost there</h2>
                  <p className="mt-2 flex items-center gap-2 text-sm text-ink/60"><CalendarCheck className="size-4" />{chosen} · {date} · {time}</p>
                  <div className="grid-cols-1 mt-6 grid gap-4 sm:grid-cols-2">
                    <input required name="name" placeholder="Full name" autoComplete="name" className="field" />
                    <input required name="phone" type="tel" placeholder="Phone" autoComplete="tel" className="field" />
                    <input required name="email" type="email" placeholder="Email" autoComplete="email" className="field sm:col-span-2" />
                    <textarea name="message" rows={3} placeholder="Tell us about your birds (species, how many…)" className="field sm:col-span-2" />
                  </div>
                  {failed && <p className="mt-5 text-sm text-ember">Your booking couldn’t be sent. Please try again, or call {site.phone}.</p>}
                  <div className="mt-8 flex gap-3">
                    <button type="button" onClick={() => setStep(1)} className="grid size-14 place-items-center rounded-full border border-ink/15" aria-label="Back"><ArrowLeft className="size-5" /></button>
                    <button disabled={busy} className="flex-1 rounded-full bg-amber py-4 font-semibold transition hover:bg-amber-soft disabled:opacity-60">{busy ? "Sending…" : "Confirm booking"}</button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  )
}
