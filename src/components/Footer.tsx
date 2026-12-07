import { useState } from 'react'
import { Link } from 'react-router'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { nav, site } from '../data/site'
import { services } from '../data/content'
import { Logo } from './Navbar'
import { FacebookIcon, Marquee } from './ui'

export default function Footer() {
  const [sent, setSent] = useState(false)
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-night pt-16">
      <Marquee items={['Poultry', 'Pet birds', 'Wild birds', 'Hatchery', 'Avian vets', 'Coops & aviaries']} className="text-cream/10" />

      <div className="grid-cols-1 container-x mt-16 grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/55">
            A family bird farm, hatchery and avian clinic. We raise, care for and supply birds — and help you look after yours.
          </p>
          <form
            className="mt-6 flex max-w-sm gap-2"
            onSubmit={(e) => { e.preventDefault(); setSent(true) }}
          >
            <label htmlFor="foot-email" className="sr-only">Email</label>
            <input id="foot-email" type="email" required placeholder="Your email for the Flock Letter" className="field-dark rounded-full" />
            <button className="grid size-12 shrink-0 place-items-center rounded-full bg-amber text-ink transition hover:bg-amber-soft" aria-label="Subscribe">
              <Send className="size-4" />
            </button>
          </form>
          {sent && <p className="mt-3 text-sm text-leaf">Thanks — you are on the list.</p>}
          <a href={site.facebook.url} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#1877F2] py-2.5 pr-5 pl-2.5 text-sm font-semibold text-white transition hover:bg-[#166fe0]">
            <span className="grid size-8 place-items-center rounded-full bg-white text-[#1877F2]"><FacebookIcon className="size-5" /></span>
            Follow us on Facebook
          </a>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-cream/40 uppercase">Explore</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {[...nav, { to: '/faq', label: 'FAQ' }, { to: '/wishlist', label: 'Wishlist' }].map((n) => (
              <li key={n.to}><Link to={n.to} className="text-cream/70 transition hover:text-amber">{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-cream/40 uppercase">Services</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link to={`/services/${s.slug}`} className="text-cream/70 transition hover:text-amber">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-cream/40 uppercase">Visit the farm</h3>
          <ul className="mt-5 space-y-4 text-sm text-cream/70">
            <li className="flex gap-3"><MapPin className="size-4 shrink-0 text-amber" />{site.address}</li>
            <li className="flex gap-3"><Phone className="size-4 shrink-0 text-amber" /><a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`} className="hover:text-amber">{site.phone}</a></li>
            <li className="flex gap-3"><Mail className="size-4 shrink-0 text-amber" /><a href={`mailto:${site.email}`} className="hover:text-amber">{site.email}</a></li>
          </ul>
          <ul className="mt-5 space-y-1 text-sm">
            {site.hours.map((h) => (
              <li key={h.d} className="flex justify-between gap-4 text-cream/55"><span>{h.d}</span><span>{h.h}</span></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-cream/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. Photography via Unsplash.</p>
          <div className="flex gap-5">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition hover:text-amber">{s.label === 'Facebook' && <FacebookIcon className="size-4" />}{s.label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
