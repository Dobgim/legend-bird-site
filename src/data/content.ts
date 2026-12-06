export interface Service {
  slug: string
  title: string
  icon: 'stethoscope' | 'home' | 'egg' | 'bed' | 'sprout' | 'trees'
  image: string
  price: string
  excerpt: string
  body: string[]
  includes: string[]
}

export const services: Service[] = [
  {
    slug: 'avian-vet-care', title: 'Avian Vet Care', icon: 'stethoscope', image: 'photo-1515442304705-de3793c6cce0', price: 'from $35',
    excerpt: 'Check-ups, vaccinations and emergency care from vets who only treat birds.',
    body: ['Birds hide illness until it is serious, so regular checks matter. Our avian vets see poultry, waterfowl and pet birds at the clinic, on the farm, or at home.', 'Every visit ends with a written plan you can follow — no jargon, no guesswork.'],
    includes: ['Full health examination', 'Vaccination programmes', 'Faecal & parasite testing', 'Home & farm visits', 'Same-day emergency slots'],
  },
  {
    slug: 'coop-design-build', title: 'Coop Design & Build', icon: 'home', image: 'photo-1553531009-c4605f302b47', price: 'from $290',
    excerpt: 'Custom coops, runs and aviaries — measured, drawn and built by our team.',
    body: ['We visit, measure your space and draw a coop around how you actually keep your birds. Then our workshop builds it from cedar and galvanised mesh, and our crew installs it.', 'Every build is fox-proof, ventilated and designed to be cleaned in minutes.'],
    includes: ['Site visit & measurement', '3D sketch & fixed quote', 'Predator-proof build', 'Installation & clean-up', '2-year workmanship warranty'],
  },
  {
    slug: 'hatchery-incubation', title: 'Hatchery & Incubation', icon: 'egg', image: 'photo-1546272989-40c92939c6c2', price: 'from $60',
    excerpt: 'Custom hatching of your own eggs, plus incubator rental and coaching.',
    body: ['Bring us your eggs and we hatch them in our calibrated incubators, or rent a unit and let us coach you through your own hatch day by day.'],
    includes: ['Custom hatching service', 'Incubator & brooder rental', 'Candling sessions', 'Day-by-day hatch coaching'],
  },
  {
    slug: 'bird-boarding', title: 'Bird Boarding', icon: 'bed', image: 'photo-1707480057814-623e3ca0675e', price: 'from $8 / day',
    excerpt: 'Going away? Your birds stay with us in calm, clean, supervised aviaries.',
    body: ['Pet birds and small flocks board in quiet, temperature-controlled rooms with daily enrichment and a photo update every evening.'],
    includes: ['Daily photo updates', 'Vet on site', 'Diet kept exactly as at home', 'Flight time & enrichment'],
  },
  {
    slug: 'farm-consulting', title: 'Poultry Farm Consulting', icon: 'sprout', image: 'photo-1694984717433-061c8060473f', price: 'from $150',
    excerpt: 'Feed, biosecurity and housing advice that improves margins and welfare.',
    body: ['From 50 birds to 50,000, we audit housing, feed conversion, biosecurity and records, then give you a prioritised action plan with costs.'],
    includes: ['Farm audit & report', 'Feed conversion review', 'Biosecurity plan', 'Staff training', 'Follow-up visit'],
  },
  {
    slug: 'wild-bird-habitats', title: 'Wild Bird Habitats', icon: 'trees', image: 'photo-1590238750866-f99d3febe496', price: 'from $120',
    excerpt: 'Gardens, schools and estates turned into havens for wild birds.',
    body: ['We design planting, nest boxes, water and feeding stations that bring wild birds back — and build in observation spots for people.'],
    includes: ['Habitat survey', 'Native planting plan', 'Nest box & feeder installation', 'Species logbook for owners'],
  },
]

export interface Species {
  slug: string
  name: string
  latin: string
  group: 'Poultry' | 'Pet' | 'Wild'
  image: string
  lifespan: string
  fact: string
}

export const species: Species[] = [
  { slug: 'chicken', name: 'Chicken', latin: 'Gallus gallus domesticus', group: 'Poultry', image: 'photo-1545251765-6aad90d25972', lifespan: '5–10 years', fact: 'Chickens can recognise over 100 individual faces, including humans.' },
  { slug: 'duck', name: 'Mallard Duck', latin: 'Anas platyrhynchos', group: 'Poultry', image: 'photo-1459682687441-7761439a709d', lifespan: '5–10 years', fact: 'Ducks’ feathers are so waterproof that the down beneath stays completely dry.' },
  { slug: 'turkey', name: 'Turkey', latin: 'Meleagris gallopavo', group: 'Poultry', image: 'photo-1543069422-15ebb2128804', lifespan: '3–10 years', fact: 'A turkey’s head changes colour from red to blue to white with its mood.' },
  { slug: 'quail', name: 'Quail', latin: 'Coturnix japonica', group: 'Poultry', image: 'photo-1787855910308-27c5d543e36a', lifespan: '2–5 years', fact: 'Quail can start laying eggs at just six weeks old.' },
  { slug: 'peafowl', name: 'Peafowl', latin: 'Pavo cristatus', group: 'Poultry', image: 'photo-1781834399941-8621ce1370ae', lifespan: '15–20 years', fact: 'A peacock’s train holds around 200 feathers and is regrown every year.' },
  { slug: 'goose', name: 'Canada Goose', latin: 'Branta canadensis', group: 'Wild', image: 'photo-1484704324500-528d0ae4dc7d', lifespan: '10–24 years', fact: 'Flying in a V saves each goose energy by riding the lead bird’s updraft.' },
  { slug: 'budgerigar', name: 'Budgerigar', latin: 'Melopsittacus undulatus', group: 'Pet', image: 'photo-1560595643-90bb555b2eaa', lifespan: '7–15 years', fact: 'Some budgies learn hundreds of words — one famously knew over 1,700.' },
  { slug: 'macaw', name: 'Scarlet Macaw', latin: 'Ara macao', group: 'Pet', image: 'photo-1551189013-03cf5bc1c73c', lifespan: '40–60 years', fact: 'Macaws’ beaks are strong enough to crack a Brazil nut in one bite.' },
  { slug: 'cockatoo', name: 'Cockatoo', latin: 'Cacatua galerita', group: 'Pet', image: 'photo-1782729849393-21a2d5c0d51b', lifespan: '40–70 years', fact: 'Cockatoos raise their crest to signal excitement or alarm.' },
  { slug: 'pigeon', name: 'Rock Dove', latin: 'Columba livia', group: 'Pet', image: 'photo-1507126882445-434b04530d1a', lifespan: '6–15 years', fact: 'Homing pigeons can find their way home from over 1,000 km away.' },
  { slug: 'owl', name: 'Barn Owl', latin: 'Tyto alba', group: 'Wild', image: 'photo-1553264701-d138db4fd5d4', lifespan: '4–10 years', fact: 'Barn owls can hunt in total darkness using hearing alone.' },
  { slug: 'eagle', name: 'Bald Eagle', latin: 'Haliaeetus leucocephalus', group: 'Wild', image: 'photo-1557401620-67270b61ea82', lifespan: '20–30 years', fact: 'An eagle’s eyesight is four to eight times sharper than ours.' },
  { slug: 'flamingo', name: 'Flamingo', latin: 'Phoenicopterus roseus', group: 'Wild', image: 'photo-1625870307943-1e3f5940c321', lifespan: '20–30 years', fact: 'Flamingos are pink because of pigments in the shrimp and algae they eat.' },
  { slug: 'hummingbird', name: 'Hummingbird', latin: 'Trochilidae', group: 'Wild', image: 'photo-1520638023360-6def43369781', lifespan: '3–5 years', fact: 'Hummingbirds beat their wings up to 80 times per second.' },
  { slug: 'kingfisher', name: 'Kingfisher', latin: 'Alcedo atthis', group: 'Wild', image: 'photo-1444464666168-49d633b86797', lifespan: '2–4 years', fact: 'Kingfishers dive at up to 40 km/h with a third eyelid protecting their eyes.' },
  { slug: 'toucan', name: 'Toco Toucan', latin: 'Ramphastos toco', group: 'Wild', image: 'photo-1552727131-5fc6af16796d', lifespan: '15–20 years', fact: 'A toucan’s huge bill is light and hollow, and helps it shed body heat.' },
  { slug: 'ostrich', name: 'Ostrich', latin: 'Struthio camelus', group: 'Wild', image: 'photo-1563482776068-4dac10f9373d', lifespan: '30–40 years', fact: 'Ostriches can sprint at 70 km/h and lay the largest eggs of any bird.' },
  { slug: 'swan', name: 'Mute Swan', latin: 'Cygnus olor', group: 'Wild', image: 'photo-1477132394330-d2376dc4c091', lifespan: '10–20 years', fact: 'Swans often pair for life and share the work of raising cygnets.' },
]

export interface Post {
  slug: string
  title: string
  category: string
  date: string
  read: string
  image: string
  excerpt: string
  body: { h?: string; p: string }[]
}

export const posts: Post[] = [
  {
    slug: 'first-flock-guide', title: 'Your First Backyard Flock: A Calm, Practical Guide', category: 'Poultry', date: '2026-11-20', read: '6 min', image: 'photo-1723357018190-c0163698165b',
    excerpt: 'How many hens, how much space, and the five things new keepers wish they had known on day one.',
    body: [
      { p: 'Starting a flock is easier than most people think — as long as you plan the space before the birds arrive.' },
      { h: 'Start with three to five hens', p: 'Chickens are social, so never keep one alone. Three to five hens give a family plenty of eggs without overwhelming a small garden.' },
      { h: 'Give them room', p: 'Allow at least 0.4 m² per bird inside the coop and 1 m² per bird in the run. More space means calmer birds and fewer pecking problems.' },
      { h: 'Make predator-proofing the priority', p: 'Foxes dig and raccoons open latches. Bury mesh 30 cm down and use two-step locks on every door.' },
      { h: 'Plan a routine', p: 'Ten minutes each morning and evening covers feed, water, egg collection and a quick health glance. A deep clean every two weeks keeps mites away.' },
    ],
  },
  {
    slug: 'attract-wild-birds', title: '7 Ways to Bring More Wild Birds to Your Garden', category: 'Wild Birds', date: '2026-11-08', read: '4 min', image: 'photo-1776051165100-709b260b36d8',
    excerpt: 'Water, cover and the right seed — small changes that turn a quiet garden into a busy one.',
    body: [
      { p: 'Birds need three things: food, water and somewhere safe to hide. Give them all three and they will find you.' },
      { h: 'Add fresh water', p: 'A shallow bird bath, cleaned twice a week, often attracts more birds than a feeder.' },
      { h: 'Offer variety', p: 'Sunflower hearts for finches, suet for woodpeckers, nyjer for goldfinches. Different foods bring different species.' },
      { h: 'Plant native shrubs', p: 'Native berries and dense cover give birds food and a quick escape from cats and hawks.' },
    ],
  },
  {
    slug: 'signs-sick-bird', title: 'Six Quiet Signs Your Bird Might Be Unwell', category: 'Health', date: '2026-10-27', read: '5 min', image: 'photo-1571110450346-14d72b302022',
    excerpt: 'Birds hide illness well. Here is what our avian vets look for first.',
    body: [
      { p: 'In the wild, a sick bird is a target, so birds instinctively mask illness. By the time it is obvious, it is often urgent.' },
      { h: 'Fluffed feathers at rest', p: 'A bird that stays puffed up for long periods may be struggling to keep warm.' },
      { h: 'Changes in droppings', p: 'Colour, consistency or volume changes lasting more than a day deserve a call to your vet.' },
      { h: 'Tail bobbing', p: 'A tail that pumps with each breath can signal a respiratory problem.' },
    ],
  },
  {
    slug: 'hatching-eggs-at-home', title: 'Hatching Eggs at Home: Day-by-Day', category: 'Hatchery', date: '2026-10-12', read: '7 min', image: 'photo-1780832612785-4fa4e83f3e7c',
    excerpt: 'Temperature, humidity and the all-important lockdown — a 21-day calendar that works.',
    body: [
      { p: 'Twenty-one days is all it takes for a chicken egg to become a chick. Here is how to give every egg its best chance.' },
      { h: 'Days 1–7', p: 'Hold 37.5 °C and 45–50% humidity. Turn the eggs at least three times a day, or let an automatic turner do it.' },
      { h: 'Days 7 and 14: candle', p: 'Shine a bright light through each egg in a dark room. Remove any that are clear or show a blood ring.' },
      { h: 'Days 18–21: lockdown', p: 'Stop turning, raise humidity to 65–70%, and keep the lid closed. Resist the urge to help — chicks need the effort of hatching.' },
    ],
  },
]

export const gallery: { id: string; by: string; alt: string }[] = [
  { id: 'photo-1785103023528-b6020bcccfef', by: 'Marcel Frerick', alt: 'Peacock displaying its tail' },
  { id: 'photo-1557401622-cfc0aa5d146c', by: 'Mathew Schwartz', alt: 'Bald eagle in flight' },
  { id: 'photo-1763996313498-8c60ed0610ac', by: 'Philippe Bontemps', alt: 'Flamingo wading at sunset' },
  { id: 'photo-1546272989-40c92939c6c2', by: 'Karim Manjra', alt: 'Two yellow chicks' },
  { id: 'photo-1586768045025-f7cacc295831', by: 'Zdeněk Macháček', alt: 'Macaw on a branch' },
  { id: 'photo-1785963671545-73bcd2ea8664', by: 'Phil Robson', alt: 'Barn owl in flight' },
  { id: 'photo-1635604133914-e68aa11e99a5', by: 'Dulcey Lima', alt: 'Hummingbird at an orange flower' },
  { id: 'photo-1763517174761-ace8f989c797', by: 'Dmytro Koplyk', alt: 'Rooster at dawn' },
  { id: 'photo-1759433100679-53d435193ea4', by: 'Jonny Gios', alt: 'Kingfisher with a fish' },
  { id: 'photo-1781191814502-98a37f139f3d', by: 'Juho Luomala', alt: 'Two swans on a misty lake' },
  { id: 'photo-1775479822110-2d4e7fd0f7fd', by: 'Aleksandar Popovski', alt: 'Toucan among leaves' },
  { id: 'photo-1618346146499-5a503b5e4893', by: 'Dani Millington', alt: 'Flock of hens on grass' },
  { id: 'photo-1549608276-5786777e6587', by: 'Sid Balachandran', alt: 'Three macaws on a branch' },
  { id: 'photo-1704805566048-c87c39bbcf11', by: 'Dominic Yegon', alt: 'Ostrich in a field' },
  { id: 'photo-1776225322401-6f8976a7531b', by: 'White Wings', alt: 'Two budgies on a branch' },
  { id: 'photo-1524272332618-3a94122bb0c1', by: 'Matthew Cabret', alt: 'Flock of flamingos' },
]
