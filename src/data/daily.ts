import { useEffect, useState } from 'react'

export interface DailyMessage {
  day: string
  headline: string
  message: string
  cta: string
  to: string
  image: string // Unsplash photo id
  pick: string // product slug featured in the home hero that day
}

// Index 0 = Sunday … 6 = Saturday (JavaScript's Date.getDay order)
export const daily: DailyMessage[] = [
  { day: 'Sunday', headline: 'Happy Sunday', message: 'Plan this week’s flock with us — order today and we deliver from Monday.', cta: 'Browse the shop', to: '/shop', image: 'photo-1548148491-90655471726c', pick: 'indian-peafowl-pair' },
  { day: 'Monday', headline: 'Happy Monday', message: 'Start the week with new feathers — shop with us and get your preferred bird.', cta: 'Choose your bird', to: '/shop?category=Live%20Birds', image: 'photo-1606443589134-2c65a11ac828', pick: 'point-of-lay-hens' },
  { day: 'Tuesday', headline: 'Happy Tuesday', message: 'Fresh-egg Tuesday — farm eggs collected this morning, at your door tomorrow.', cta: 'Order fresh eggs', to: '/shop?category=Eggs', image: 'photo-1593462430565-94f606c65e71', pick: 'free-range-eggs' },
  { day: 'Wednesday', headline: 'Happy Wednesday', message: 'Midweek check-up — book a gentle health visit with our avian vets.', cta: 'Book a vet visit', to: '/services/avian-vet-care', image: 'photo-1560595643-90bb555b2eaa', pick: 'budgie-pair' },
  { day: 'Thursday', headline: 'Happy Thursday', message: 'Hatch day on the farm — reserve your day-old chicks before the weekend.', cta: 'Reserve chicks', to: '/shop/day-old-broiler-chicks', image: 'photo-1546833629-86e5534d5496', pick: 'day-old-broiler-chicks' },
  { day: 'Friday', headline: 'Happy Friday', message: 'Weekend coop project? Our cedar coops arrive built and ready for your hens.', cta: 'See coops & cages', to: '/shop?category=Housing', image: 'photo-1761839258830-81f87b1c6d62', pick: 'cedar-chicken-coop' },
  { day: 'Saturday', headline: 'Happy Saturday', message: 'Farm tours from 9 am today — come and meet the flock in person.', cta: 'Book a farm visit', to: '/book', image: 'photo-1759296207466-1ffa84064931', pick: 'pekin-ducklings' },
]

/** Today's message; switches automatically at midnight if the page stays open. */
export function useDaily() {
  const [day, setDay] = useState(() => new Date().getDay())
  useEffect(() => {
    const t = setInterval(() => setDay(new Date().getDay()), 60_000)
    return () => clearInterval(t)
  }, [])
  return daily[day]
}
