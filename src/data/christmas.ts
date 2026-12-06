import { useEffect, useState } from 'react'

/**
 * Christmas season settings.
 * The whole Christmas design (Santa hat on the logo, snow, Christmas section, menu item)
 * shows automatically from SEASON_START until the end of December, then hides itself.
 */
const SEASON_START = { month: 10, day: 20 } // 20 November (months are 0-based)

export const christmasPromo = { code: 'MERRYFLOCK', rate: 0.1 } // 10% off, valid until 31 December

/** End of the December Christmas campaign: 31 Dec, 23:59:59 local time. */
export const seasonEnd = (now = new Date()) => new Date(now.getFullYear(), 11, 31, 23, 59, 59)
export const christmasDay = (now = new Date()) => new Date(now.getFullYear(), 11, 25)

export function isChristmasSeason(now = new Date()) {
  const start = new Date(now.getFullYear(), SEASON_START.month, SEASON_START.day)
  return now >= start && now <= seasonEnd(now)
}

/** Whole days from today until Christmas Day (0 on the day itself). */
export function daysToChristmas(now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.max(0, Math.round((christmasDay(now).getTime() - today.getTime()) / 86_400_000))
}

/** Live clock, ticking every second (or every minute when `fine` is false). */
export function useNow(fine = true) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), fine ? 1000 : 60_000)
    return () => clearInterval(t)
  }, [fine])
  return now
}

export function countdown(target: Date, now: Date) {
  const ms = Math.max(0, target.getTime() - now.getTime())
  return {
    done: ms === 0,
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    minutes: Math.floor(ms / 60_000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  }
}

/** Products featured in the Christmas Shop. */
export const christmasPicks = ['plumora-gift-card', 'budgie-pair', 'cedar-bird-house', 'hanging-peanut-feeder', 'wild-bird-seed-mix', 'cedar-chicken-coop', 'indian-peafowl-pair', 'poultry-health-kit']

export const giftGuide = [
  { title: 'For backyard keepers', text: 'Coops, hens and health kits for the flock-proud.', image: 'photo-1553531009-c4605f302b47', to: '/shop?category=Housing' },
  { title: 'For pet bird lovers', text: 'Hand-tamed budgies, cages and treats.', image: 'photo-1776225322401-6f8976a7531b', to: '/shop?category=Live%20Birds' },
  { title: 'For garden birdwatchers', text: 'Feeders, nest boxes and winter seed.', image: 'photo-1770261047156-eab70672f29f', to: '/shop?category=Feeders' },
  { title: 'Stocking fillers', text: 'Thoughtful gifts under $30.', image: 'photo-1545608444-f045a6db6133', to: '/shop?category=Gifts' },
]

/** Order-by dates so gifts arrive before Christmas Day. */
export const deadlines = [
  { date: 'Dec 18', title: 'Live birds', text: 'Last day to order live birds for delivery before Christmas.' },
  { date: 'Dec 20', title: 'Coops & cages', text: 'Built, delivered and assembled in time for the big day.' },
  { date: 'Dec 22', title: 'Feed, feeders & supplies', text: 'Last standard delivery date before Christmas.' },
  { date: 'Dec 24', title: 'Gift cards', text: 'Sent by email instantly — the perfect last-minute gift.' },
]
