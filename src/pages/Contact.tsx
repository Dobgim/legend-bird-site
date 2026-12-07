import { motion } from 'motion/react'
import { useState } from 'react'
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { FacebookIcon, PageHero, Reveal } from '../components/ui'
import { site } from '../data/site'
import { sendToOwner } from '../lib/send'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    setBusy(true); setFailed(false)
    const ok = await sendToOwner(`Website message: ${f.topic || "General"} — ${f.name}`, f, f.email)
    setBusy(false)
    if (ok) setSent(true); else setFailed(true)
  }
  const cards = [
    { icon: Phone, t: 'Call us', v: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, '')}` },
    { icon: MessageCircle, t: 'WhatsApp', v: 'Chat with a keeper', href: `https://wa.me/${site.whatsapp}` },
    { icon: Mail, t: 'Email', v: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, t: 'Visit', v: site.address, href: 'https://www.openstreetmap.org' },
  ]
  return (
    <>
      <PageHero eyebrow="Contact" title="Say hello — we’re usually in the barn." image="photo-1631135089595-e1ae118c7e85" text="Questions about birds, orders, vet visits or coops? A real person replies within the hour during opening times." />

      <section className="bg-cream py-24 text-ink">
        <div className="container-x">
          <div className="grid-cols-1 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08}>
                <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group block h-full rounded-3xl bg-white p-7 transition duration-500 hover:-translate-y-1.5 hover:bg-ink hover:text-cream">
                  <span className="grid size-12 place-items-center rounded-2xl bg-sand text-ember transition group-hover:bg-amber group-hover:text-ink"><c.icon className="size-5" /></span>
                  <p className="mt-6 text-sm opacity-60">{c.t}</p>
                  <p className="mt-1 font-semibold break-words">{c.v}</p>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-5">
            <a href={site.facebook.url} target="_blank" rel="noreferrer" className="group flex flex-col items-start gap-5 rounded-3xl bg-[#1877F2] p-7 text-white transition hover:bg-[#166fe0] sm:flex-row sm:items-center">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-[#1877F2]"><FacebookIcon className="size-8" /></span>
              <span className="flex-1">
                <span className="block text-sm text-white/75">Find us on Facebook</span>
                <span className="h-display block text-2xl">{site.facebook.name}</span>
                <span className="mt-1 block text-sm text-white/80">See our latest birds, new hatches and updates — and message us directly.</span>
              </span>
              <span className="shrink-0 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1877F2] transition group-hover:scale-105">Visit our page</span>
            </a>
          </Reveal>

          <div className="grid-cols-1 mt-16 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
            <Reveal>
              <div className="rounded-3xl bg-white p-8 sm:p-10">
                {sent ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-16 text-center">
                    <CheckCircle2 className="mx-auto size-14 text-leaf" />
                    <h2 className="h-display mt-5 text-3xl">Message received!</h2>
                    <p className="mt-2 text-ink/60">A keeper will get back to you shortly.</p>
                    <button onClick={() => setSent(false)} className="mt-6 text-sm font-semibold underline underline-offset-4">Send another</button>
                  </motion.div>
                ) : (
                  <form onSubmit={submit} className="grid-cols-1 grid gap-4 sm:grid-cols-2">
                    <h2 className="h-display text-3xl sm:col-span-2">Send us a message</h2>
                    <input required name="name" placeholder="Your name" autoComplete="name" className="field" />
                    <input required name="email" type="email" placeholder="Email" autoComplete="email" className="field" />
                    <input name="phone" type="tel" placeholder="Phone (optional)" autoComplete="tel" className="field" />
                    <select name="topic" className="field" defaultValue="">
                      <option value="" disabled>What’s it about?</option>
                      <option>Buying birds</option><option>An existing order</option><option>Vet appointment</option><option>Coop or aviary build</option><option>Something else</option>
                    </select>
                    <textarea required name="message" rows={5} placeholder="Tell us about your birds…" className="field sm:col-span-2" />
                    {failed && <p className="text-sm text-ember sm:col-span-2">Your message couldn’t be sent. Please try again, or call {site.phone}.</p>}
                    <button disabled={busy} className="rounded-full bg-ink py-4 font-semibold text-cream transition hover:bg-moss disabled:opacity-60 sm:col-span-2">{busy ? "Sending…" : "Send message"}</button>
                  </form>
                )}
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex h-full flex-col gap-5">
                <div className="min-h-72 flex-1 overflow-hidden rounded-3xl bg-sand">
                  <iframe
                    title="Map"
                    loading="lazy"
                    className="h-full min-h-72 w-full grayscale-[60%]"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-0.20%2C51.48%2C-0.05%2C51.54&layer=mapnik"
                  />
                </div>
                <div className="rounded-3xl bg-ink p-7 text-cream">
                  <p className="flex items-center gap-2 font-semibold"><Clock className="size-4 text-amber" />Opening hours</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {site.hours.map((h) => <li key={h.d} className="flex justify-between"><span className="text-cream/60">{h.d}</span><span>{h.h}</span></li>)}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
