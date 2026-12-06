export type Category = 'Live Birds' | 'Eggs' | 'Feed & Seed' | 'Housing' | 'Feeders' | 'Health' | 'Gifts'

export interface Review { name: string; rating: number; text: string }

export const avgRating = (r: Review[]) => r.reduce((a, x) => a + x.rating, 0) / r.length

export interface Product {
  slug: string
  name: string
  category: Category
  price: number
  compareAt?: number
  unit: string
  /** Real customer reviews only — leave empty until you have them. Stars and the Reviews tab appear automatically. */
  reviews?: Review[]
  images: string[]
  badge?: 'Bestseller' | 'New' | 'Sale' | 'Limited'
  short: string
  description: string
  features: string[]
}

export const categories: { name: Category; image: string; blurb: string }[] = [
  { name: 'Live Birds', image: 'photo-1606443589134-2c65a11ac828', blurb: 'Vaccinated poultry, ducks, quail & pet birds' },
  { name: 'Eggs', image: 'photo-1585355611266-f01530088d60', blurb: 'Fertile hatching & farm-fresh table eggs' },
  { name: 'Feed & Seed', image: 'photo-1645520718914-41f26f22e107', blurb: 'Balanced rations for every beak' },
  { name: 'Housing', image: 'photo-1761839258830-81f87b1c6d62', blurb: 'Coops, aviaries & cages built to last' },
  { name: 'Feeders', image: 'photo-1767341634510-c24bf0deb86c', blurb: 'Feeders & houses for garden birds' },
  { name: 'Health', image: 'photo-1628511360216-2f385a84aace', blurb: 'Vet-approved care kits & supplements' },
  { name: 'Gifts', image: 'photo-1545608444-f045a6db6133', blurb: 'Gift cards & presents for bird lovers' },
]

export const products: Product[] = [
  {
    slug: 'day-old-broiler-chicks', name: 'Day-Old Chicks', category: 'Live Birds', price: 24, unit: 'pack of 10',
    badge: 'Bestseller',
    images: ['photo-1546833629-86e5534d5496', 'photo-1546272989-40c92939c6c2', 'photo-1780832612785-4fa4e83f3e7c'],
    short: 'Lively, vaccinated chicks from our own hatchery.',
    description: 'Hatched on our farm and vaccinated on day one, these chicks are sorted for vigour before they ever leave the brooder. Each pack ships with a starter guide covering heat, water and the first two weeks of feeding.',
    features: ['Marek’s vaccinated at hatch', 'Ships within 24 h of hatching', 'Free brooder setup guide', '7-day health guarantee'],
  },
  {
    slug: 'point-of-lay-hens', name: 'Point-of-Lay Hens', category: 'Live Birds', price: 18, unit: 'per bird',
   
    images: ['photo-1606443589134-2c65a11ac828', 'photo-1687766824050-037c75d8f03b', 'photo-1700038129254-d31d232e8658'],
    short: '18-week hens, ready to lay within days.',
    description: 'Gentle, productive brown hens raised free-range on pasture. They are handled daily, so they settle quickly into a new coop and typically begin laying within one to two weeks.',
    features: ['Up to 300 eggs a year', 'Fully vaccinated', 'Calm, hand-tamed temperament', 'Health card included'],
  },
  {
    slug: 'heritage-rooster', name: 'Heritage Rooster', category: 'Live Birds', price: 35, unit: 'per bird',
    badge: 'Limited',
    images: ['photo-1605490552919-bb0a239812c1', 'photo-1579088092239-0f893322cfdc', 'photo-1763517174761-ace8f989c797'],
    short: 'Strong heritage-line cockerel for breeding flocks.',
    description: 'Selected from our heritage breeding pens for good conformation, sound legs and an even temper with hens. A natural protector for free-ranging flocks.',
    features: ['Heritage bloodline', 'Fertility checked', 'Ideal for 8–12 hens', 'Raised on pasture'],
  },
  {
    slug: 'pekin-ducklings', name: 'Pekin Ducklings', category: 'Live Birds', price: 22, unit: 'pair',
    badge: 'New',
    images: ['photo-1759296207466-1ffa84064931', 'photo-1610834298273-a2ec97ba979d', 'photo-1564149567196-0c1d8bb7148f'],
    short: 'Friendly, fast-growing white ducks.',
    description: 'Pekins are cheerful, hardy and wonderful foragers that keep slugs out of the garden. Sold in pairs because ducks thrive in company.',
    features: ['Excellent foragers', 'Great with families', 'Lays 150–200 eggs a year', 'Pond optional, water bath essential'],
  },
  {
    slug: 'japanese-quail', name: 'Japanese Quail', category: 'Live Birds', price: 30, unit: 'group of 6',
   
    images: ['photo-1766758437254-9ff076fd3b3a', 'photo-1787855910308-27c5d543e36a'],
    short: 'Compact layers — perfect for small spaces.',
    description: 'Quail mature in just six weeks and lay small, speckled eggs almost every day. Quiet enough for urban gardens and balconies.',
    features: ['Laying at 6–8 weeks', 'Quiet & space-efficient', '1 male : 5 females', 'Care sheet included'],
  },
  {
    slug: 'bronze-turkey-poults', name: 'Bronze Turkey Poults', category: 'Live Birds', price: 40, unit: 'per bird',
   
    images: ['photo-1760315199636-373d3fc4dc25', 'photo-1769289950914-9669f55786ac', 'photo-1606081165491-3384c9156db9'],
    short: 'Classic bronze turkeys, raised slowly on pasture.',
    description: 'Started poults (4 weeks) past the delicate early stage. Bronze turkeys are curious, personable and grow into impressive birds.',
    features: ['Started at 4 weeks', 'Vaccinated', 'Pasture-raised parents', 'Feeding plan included'],
  },
  {
    slug: 'budgie-pair', name: 'Hand-Tamed Budgie Pair', category: 'Live Birds', price: 45, unit: 'pair',
    badge: 'Bestseller',
    images: ['photo-1560813562-fd09315f5ce8', 'photo-1560595643-90bb555b2eaa', 'photo-1758253292835-0c649b7ad1cc'],
    short: 'Sociable, colourful companions for any home.',
    description: 'Our budgies are raised in a large flight aviary and handled from fledging, so they step up readily. A vet check is completed before they go home.',
    features: ['Hand-tamed', 'Vet-checked', 'Mixed colour pair', 'Starter seed pack included'],
  },
  {
    slug: 'indian-peafowl-pair', name: 'Indian Peafowl Pair', category: 'Live Birds', price: 320, compareAt: 380, unit: 'pair',
    badge: 'Sale',
    images: ['photo-1548148491-90655471726c', 'photo-1554658506-487b008909d1', 'photo-1785103023528-b6020bcccfef'],
    short: 'Breathtaking ornamental birds for estates & farms.',
    description: 'A one-year-old peacock and peahen from our ornamental pens. They need generous space and a tall roost, and repay you with an unforgettable display every spring.',
    features: ['12 months old', 'Unrelated pair', 'Delivered by our team', 'Housing consultation included'],
  },
  {
    slug: 'fertile-hatching-eggs', name: 'Fertile Hatching Eggs', category: 'Eggs', price: 16, unit: 'dozen',
   
    images: ['photo-1585355611266-f01530088d60', 'photo-1664339307400-9c22e5f44496'],
    short: 'Candled, fresh eggs from our breeding pens.',
    description: 'Collected daily and candled before dispatch. Packed point-down in cushioned trays so they arrive ready to set in your incubator.',
    features: ['Candled for fertility', 'Under 5 days old', 'Shock-safe packaging', 'Hatching guide included'],
  },
  {
    slug: 'free-range-eggs', name: 'Free-Range Table Eggs', category: 'Eggs', price: 9, unit: 'tray of 30',
    badge: 'Bestseller',
    images: ['photo-1593462430565-94f606c65e71', 'photo-1664339307400-9c22e5f44496'],
    short: 'Deep-yolk eggs from hens on open pasture.',
    description: 'Our hens roam grass all day, which shows in the rich orange yolks. Collected each morning and delivered within 48 hours.',
    features: ['Collected daily', 'Pasture-raised hens', 'No antibiotics', 'Recyclable tray'],
  },
  {
    slug: 'layer-pellets-25kg', name: 'Layer Pellets 25 kg', category: 'Feed & Seed', price: 32, unit: 'bag',
   
    images: ['photo-1694984717433-061c8060473f', 'photo-1641893638805-5942e0afbec4'],
    short: '16% protein ration for strong shells.',
    description: 'A balanced, milled layer ration with calcium, vitamins and natural marigold for colourful yolks. Formulated with our consulting nutritionist.',
    features: ['16% protein', 'Added calcium & D3', 'No growth promoters', 'Lasts 10 hens ~6 weeks'],
  },
  {
    slug: 'wild-bird-seed-mix', name: 'Garden Bird Seed Mix 5 kg', category: 'Feed & Seed', price: 14, unit: 'bag',
   
    images: ['photo-1645520718914-41f26f22e107', 'photo-1733516858066-324f793bec01'],
    short: 'No-mess blend that attracts more species.',
    description: 'Husk-free sunflower hearts, millet, kibbled peanuts and nyjer. Less waste under the feeder and a bigger variety of visitors.',
    features: ['Husk-free, no-mess', 'Attracts 20+ species', 'No wheat fillers', 'Resealable bag'],
  },
  {
    slug: 'cedar-chicken-coop', name: 'Cedar Chicken Coop', category: 'Housing', price: 389, compareAt: 449, unit: 'houses 6 hens',
    badge: 'Sale',
    images: ['photo-1761839258830-81f87b1c6d62', 'photo-1553531009-c4605f302b47'],
    short: 'Solid cedar, predator-proof, easy to clean.',
    description: 'Built in our workshop from rot-resistant cedar with a pull-out droppings tray, two nest boxes and fox-proof latches. Delivery and assembly included.',
    features: ['Solid cedar construction', 'Pull-out cleaning tray', 'Fox-proof latches', 'Free assembly'],
  },
  {
    slug: 'vintage-aviary-cage', name: 'Vintage Aviary Cage', category: 'Housing', price: 129, unit: 'each',
    badge: 'New',
    images: ['photo-1784922991561-5abd9b91cae1', 'photo-1626016941451-728b7b11bc11'],
    short: 'Powder-coated dome cage for small parrots.',
    description: 'A roomy dome cage with bar spacing for budgies, canaries and finches. Includes two perches, two bowls and a seed guard.',
    features: ['Non-toxic powder coat', '12 mm bar spacing', 'Seed guard included', 'Hang or stand'],
  },
  {
    slug: 'cedar-bird-house', name: 'Cedar Nest Box', category: 'Feeders', price: 29, unit: 'each',
   
    images: ['photo-1590238750866-f99d3febe496', 'photo-1610895307603-3c8161390bff'],
    short: 'Hand-built nest box for tits & sparrows.',
    description: 'A 32 mm entrance hole, drainage, and a hinged roof for end-of-season cleaning. Untreated cedar keeps nestlings safe.',
    features: ['32 mm entrance', 'Hinged cleaning roof', 'Untreated cedar', 'Mounting kit included'],
  },
  {
    slug: 'hanging-peanut-feeder', name: 'Hanging Peanut Feeder', category: 'Feeders', price: 19, unit: 'each',
   
    images: ['photo-1767341634510-c24bf0deb86c', 'photo-1621807147195-580cddd8f758'],
    short: 'Squirrel-resistant steel mesh feeder.',
    description: 'A heavy-gauge steel mesh tube that lets birds peck safely while keeping whole nuts in. Twist-lock lid for quick refills.',
    features: ['Steel mesh', 'Twist-lock lid', 'Holds 750 g', 'Weatherproof'],
  },
  {
    slug: 'poultry-health-kit', name: 'Flock Health Kit', category: 'Health', price: 27, unit: 'kit',
   
    images: ['photo-1628511360216-2f385a84aace', 'photo-1606443589134-2c65a11ac828'],
    short: 'Everything for routine checks & first aid.',
    description: 'Put together by our avian vets: wound spray, electrolytes, mite powder, leg-band set and a printed health-check routine.',
    features: ['Vet-assembled', 'Wound spray & electrolytes', 'Mite & lice powder', 'Health-check guide'],
  },
  {
    slug: 'plumora-gift-card', name: 'Plumora Gift Card', category: 'Gifts', price: 50, unit: 'emailed instantly',
    badge: 'New',
    images: ['photo-1545608444-f045a6db6133', 'photo-1513885535751-8b9238bd345a', 'photo-1546512347-b93b3f59e231'],
    short: 'The easiest gift for any bird lover — spend it on birds, feed, coops or vet care.',
    description: 'A Plumora gift card delivered by email with a personal message. It can be used on anything in the shop, plus our services, and never expires. Add several to your cart for a larger amount.',
    features: ['Emailed with your message', 'Use on products & services', 'Never expires', 'Perfect last-minute gift'],
  },
]

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
