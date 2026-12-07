import { motion, useInView, useMotionValue, useSpring, animate } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, Star } from 'lucide-react'
import { img, srcSet } from '../lib/img'

/* ---------- Responsive, lazy image that fades in once loaded ---------- */
export function Img({
  id, alt, className = '', sizes = '100vw', ratio, eager = false, widths,
}: { id: string; alt: string; className?: string; sizes?: string; ratio?: number; eager?: boolean; widths?: number[] }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <img
      src={img(id, 1200, ratio ? Math.round(1200 * ratio) : undefined)}
      srcSet={srcSet(id, widths, ratio)}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      onLoad={() => setLoaded(true)}
      // Tiny (~1 kB) blurred preview shows instantly while the full photo streams in
      style={loaded ? undefined : { backgroundImage: `url(${img(id, 24, ratio ? Math.round(24 * ratio) : undefined, 30)})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      className={`${className} transition-[filter,transform,opacity] duration-700 ${loaded ? 'blur-0' : 'blur-lg'}`}
    />
  )
}

/* ---------- Scroll reveal ---------- */
export function Reveal({ children, delay = 0, y = 40, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ---------- Word-by-word headline reveal ---------- */
export function SplitText({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-top" aria-hidden>
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: delay + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/* ---------- Section heading ---------- */
export function Heading({ eyebrow, title, text, center = false, light = false }: { eyebrow: string; title: string; text?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <Reveal><span className={`eyebrow ${center ? 'justify-center' : ''} ${light ? 'text-ember' : ''}`}>{eyebrow}</span></Reveal>
      <h2 className={`h-display mt-4 text-4xl leading-[1.05] sm:text-5xl ${light ? 'text-ink' : 'text-cream'}`}>
        <SplitText text={title} />
      </h2>
      {text && (
        <Reveal delay={0.15}>
          <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-ink/65' : 'text-cream/65'}`}>{text}</p>
        </Reveal>
      )}
    </div>
  )
}

/* ---------- Magnetic CTA button ---------- */
type BtnProps = { to?: string; href?: string; onClick?: () => void; children: ReactNode; variant?: 'primary' | 'ghost' | 'dark'; className?: string; type?: 'button' | 'submit'; icon?: boolean; disabled?: boolean }

export function Button({ to, href, onClick, children, variant = 'primary', className = '', type = 'button', icon = true, disabled }: BtnProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 })
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 })
  const styles = {
    primary: 'bg-amber text-ink hover:bg-amber-soft shadow-[0_10px_40px_-10px] shadow-amber/60',
    ghost: 'border border-current/25 text-current hover:bg-white/10 backdrop-blur',
    dark: 'bg-ink text-cream hover:bg-moss',
  }[variant]
  const cls = `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 disabled:opacity-50 ${styles} ${className}`
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && <ArrowUpRight className="relative z-10 size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
    </>
  )
  const move = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.25)
    y.set((e.clientY - r.top - r.height / 2) * 0.35)
  }
  const reset = () => { x.set(0); y.set(0) }
  return (
    <motion.div ref={ref} style={{ x, y }} onMouseMove={move} onMouseLeave={reset} className="inline-block">
      {to ? <Link to={to} className={cls}>{inner}</Link>
        : href ? <a href={href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>
        : <button type={type} onClick={onClick} disabled={disabled} className={cls}>{inner}</button>}
    </motion.div>
  )
}

/* ---------- Animated counter ---------- */
export function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView || !ref.current) return
    const el = ref.current
    const c = animate(0, value, { duration: 2.2, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => (el.textContent = Math.round(v).toLocaleString() + suffix) })
    return () => c.stop()
  }, [inView, value, suffix])
  return <span ref={ref}>0{suffix}</span>
}

/* ---------- Star rating ---------- */
export function Stars({ value, className = '' }: { value: number; className?: string }) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-label={`${value} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`size-3.5 ${i < Math.round(value) ? 'fill-amber text-amber' : 'text-current/25'}`} />
      ))}
    </span>
  )
}

/* ---------- Infinite marquee ---------- */
export function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const row = [...items, ...items]
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="h-display text-3xl italic sm:text-5xl">{t}</span>
            <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-amber" aria-hidden><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" /></svg>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------- Inner page hero (cinematic banner) ---------- */
export function PageHero({ title, eyebrow, image, text, children }: { title: string; eyebrow: string; image: string; text?: string; children?: ReactNode }) {
  return (
    <section className="grain relative flex min-h-[62vh] items-end overflow-hidden bg-ink pt-40 pb-16">
      <div className="absolute inset-0">
        <Img id={image} alt="" eager className="h-full w-full animate-kenburns object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 to-transparent" />
      </div>
      <div className="container-x relative">
        <motion.span initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="eyebrow">{eyebrow}</motion.span>
        <h1 className="h-display mt-4 max-w-4xl text-5xl leading-[0.98] sm:text-7xl"><SplitText text={title} delay={0.1} /></h1>
        {text && (
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4 }} className="mt-6 max-w-xl text-lg text-cream/70">
            {text}
          </motion.p>
        )}
        {children}
      </div>
    </section>
  )
}

/* ---------- Facebook brand mark ---------- */
export function FacebookIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="currentColor" d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07" />
    </svg>
  )
}
