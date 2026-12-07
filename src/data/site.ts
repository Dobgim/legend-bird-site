// Placeholder business details — replace with the real ones before launch.
export const site = {
  name: 'Plumora',
  tagline: 'Every feather, cared for.',
  phone: '+1 (555) 014-2290',
  whatsapp: '15550142290',
  email: 'hello@plumora.example',
  address: '42 Meadowlark Lane, Green Valley',
  hours: [
    { d: 'Mon – Fri', h: '7:00 – 18:00' },
    { d: 'Saturday', h: '8:00 – 16:00' },
    { d: 'Sunday', h: 'Emergency vet only' },
  ],
  // Facebook page — new birds and hatches are posted here first
  facebook: { name: 'Hawaii Game Fowl', url: 'https://www.facebook.com/share/1FJNhvH4RZ/' },
  // Add more as { label: 'Instagram', href: 'https://instagram.com/yourpage' }
  socials: [{ label: 'Facebook', href: 'https://www.facebook.com/share/1FJNhvH4RZ/' }],
}

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/shop', label: 'Shop' },
  { to: '/species', label: 'Bird Library' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/journal', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
]

export const stats = [
  { value: 12000, suffix: '+', label: 'Healthy birds raised' },
  { value: 48, suffix: '', label: 'Species we care for' },
  { value: 3400, suffix: '+', label: 'Happy keepers' },
  { value: 15, suffix: ' yrs', label: 'On the farm' },
]

/**
 * Real customer testimonials only. The Home page section stays hidden until this has entries.
 * Format: { name: 'First L.', role: 'Backyard keeper', text: 'What they said…', rating: 5 },
 */
export const testimonials: { name: string; role: string; text: string; rating: number }[] = []

export const faqs = [
  { q: 'Do you deliver live birds?', a: 'Yes. Live birds travel in ventilated, climate-aware carriers with our own drivers within 150 km. Further away, we arrange collection days at partner farms.' },
  { q: 'Are your birds vaccinated?', a: 'All poultry leave the farm vaccinated against Newcastle disease and Marek’s, with a health card listing every treatment and date.' },
  { q: 'What is your guarantee on live birds?', a: 'If a bird shows illness within 7 days of arrival, send us a photo or video and we will replace it or refund you — no long forms.' },
  { q: 'Can I visit the farm before buying?', a: 'Of course. Book a visit from the Book page; weekend tours run every Saturday morning.' },
  { q: 'Do you treat pet birds as well as poultry?', a: 'Our avian vets see everything from day-old chicks to macaws, including home visits for flocks of 20 birds or more.' },
  { q: 'How do I pay?', a: 'Choose PayPal, Zelle, Chime or a Plumora gift card at checkout. After you place your order we email you the payment details — nothing is charged on the website itself.' },
  { q: 'Can you build a coop to my measurements?', a: 'Yes. Book a Coop Design consultation, and we will measure, draw and quote before any work begins.' },
  { q: 'Do you buy birds or eggs from local keepers?', a: 'We partner with certified local breeders. Reach out through the Contact page with your flock details.' },
]
