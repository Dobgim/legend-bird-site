import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { countdown, daysToChristmas, seasonEnd, useNow } from '../data/christmas'

/** Lightweight canvas snowfall. Pauses when off-screen or the tab is hidden; off for reduced motion. */
export function Snowfall({ density = 1, className = '' }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')!
    let w = 0, h = 0, raf = 0, visible = true
    type Flake = { x: number; y: number; r: number; s: number; d: number; o: number }
    let flakes: Flake[] = []
    const make = (top = false): Flake => ({ x: Math.random() * w, y: top ? -10 : Math.random() * h, r: 0.6 + Math.random() * 2.2, s: 0.3 + Math.random() * 0.9, d: Math.random() * Math.PI * 2, o: 0.35 + Math.random() * 0.55 })
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      flakes = Array.from({ length: Math.round((w * h) / 9000 * density) }, () => make())
    }
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.4
        if (f.y > h + 5) Object.assign(f, make(true))
        ctx.globalAlpha = f.o
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill()
      }
      raf = visible ? requestAnimationFrame(tick) : 0
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden
      if (visible && !raf) raf = requestAnimationFrame(tick)
    })
    const onVis = () => { visible = !document.hidden; if (visible && !raf) raf = requestAnimationFrame(tick) }
    resize(); io.observe(canvas)
    const ro = new ResizeObserver(resize); ro.observe(canvas)
    document.addEventListener('visibilitychange', onVis)
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', onVis) }
  }, [density])
  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}

/** Real Santa hat photo, cut out — sits on logos and headings. */
export function SantaHat({ className = '' }: { className?: string }) {
  return <img src="/christmas/santa-hat.webp" alt="" width={126} height={180} decoding="async" className={`pointer-events-none select-none drop-shadow-md ${className}`} />
}

function Unit({ value, label }: { value: number; label: string }) {
  const v = String(value).padStart(2, '0')
  return (
    <div className="flex flex-col items-center">
      <div className="relative grid h-20 w-[4.5rem] place-items-center overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md sm:h-24 sm:w-24">
        <span className="absolute inset-x-0 top-1/2 h-px bg-ink/30" />
        <motion.span key={v} initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35 }} className="h-display text-4xl tabular-nums sm:text-5xl">{v}</motion.span>
      </div>
      <span className="mt-2 text-[11px] font-semibold tracking-[0.2em] text-cream/60 uppercase">{label}</span>
    </div>
  )
}

/** Live countdown to the end of the December Christmas campaign, plus days to Christmas Day. */
export function ChristmasCountdown({ compact = false }: { compact?: boolean }) {
  const now = useNow()
  const c = countdown(seasonEnd(now), now)
  const toXmas = daysToChristmas(now)
  const dayOfMonth = now.getMonth() === 11 ? now.getDate() : 0
  return (
    <div>
      <div className={`flex ${compact ? 'gap-2 sm:gap-3' : 'gap-3 sm:gap-4'}`} role="timer" aria-label={`${c.days} days ${c.hours} hours ${c.minutes} minutes left`}>
        <Unit value={c.days} label="Days" />
        <Unit value={c.hours} label="Hours" />
        <Unit value={c.minutes} label="Mins" />
        <Unit value={c.seconds} label="Secs" />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
        <span className="rounded-full bg-berry px-4 py-1.5 font-semibold text-cream">
          {toXmas > 1 ? `${toXmas} days until Christmas Day` : toXmas === 1 ? 'Christmas Day is tomorrow' : 'Merry Christmas from all of us'}
        </span>
        {dayOfMonth > 0 && <span className="text-cream/60">Day {dayOfMonth} of our 31 days of Christmas</span>}
      </div>
      {dayOfMonth > 0 && (
        <div className="mt-3 h-1.5 max-w-md overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-berry via-amber to-amber-soft" initial={{ width: 0 }} whileInView={{ width: `${(dayOfMonth / 31) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }} />
        </div>
      )}
    </div>
  )
}
