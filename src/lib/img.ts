/** Builds an optimised Unsplash CDN URL (auto WebP/AVIF, cropped, compressed). */
export function img(id: string, w = 1200, h?: number, q = 70) {
  // Your own photos: put them in public/birds/ and use '/birds/name.jpg' as the image id
  if (id.startsWith('/') || id.startsWith('http')) return id
  const p = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(w), q: String(q) })
  if (h) p.set('h', String(h))
  return `https://images.unsplash.com/${id}?${p.toString()}`
}

/** A srcset across common widths so phones never download desktop-sized images. */
export function srcSet(id: string, widths = [480, 800, 1200, 1800], ratio?: number): string | undefined {
  if (id.startsWith('/') || id.startsWith('http')) return undefined
  return widths.map((w) => `${img(id, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`).join(', ')
}

export const money = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: n % 1 ? 2 : 0 }).format(n)
