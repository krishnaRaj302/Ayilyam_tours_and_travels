export interface FleetVehicle {
  id: string;
  name: string;
  category: string;
  capacity: string;
  regBadge: string;
  image: string;
  altImage?: string;
  gallery?: string[];
  video?: string;
  scaleTier: 'flagship' | 'mid' | 'compact';
  description: string;
  highlights: string[];
  whatsappMessage: string;
}

export interface DestinationPackage {
  id: string;
  title: string;
  location: string;
  duration: string;
  image: string;
  tag: string;
  summary: string;
  whatsappMessage: string;
}

export interface PackageTierItem {
  name: string;
  durationHint?: string;
}

export interface TourPackageTier {
  id: string;
  badge: string;
  title: string;
  sectionLabel: string;
  footerLabel: string;
  image: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  dotColor: string;
  items: PackageTierItem[];
}

export const TOUR_PACKAGE_TIERS: TourPackageTier[] = [
  {
    id: 'one-day',
    badge: '1 DAY PACKAGE',
    title: '1 Day Destinations',
    sectionLabel: 'DESTINATIONS',
    footerLabel: '12 AMAZING DESTINATIONS',
    image: '/images/pkg-one-day.jpg',
    accentColor: '#0B2B1C',
    badgeBg: 'bg-[#0B2B1C]/8',
    badgeText: 'text-[#0B2B1C]',
    dotColor: 'text-[#0B2B1C]',
    items: [
      { name: 'Malampuzha' },
      { name: 'Athirappally' },
      { name: 'Vazhachal' },
      { name: 'Ramakkalmedu' },
      { name: 'Munnar' },
      { name: 'Bhoothathankettu' },
      { name: 'Thekkady' },
      { name: 'Vagamon' },
      { name: 'Parunthumpara' },
      { name: 'Alappuzha' },
      { name: 'Nelliyampathy' },
      { name: 'Nilambur' },
    ],
  },
  {
    id: 'one-day-two-night',
    badge: '1 DAY 2 NIGHT PACKAGE',
    title: '1 Day 2 Night',
    sectionLabel: 'DESTINATIONS',
    footerLabel: '10 BEAUTIFUL DESTINATIONS',
    image: '/images/pkg-two-night.jpg',
    accentColor: '#123D29',
    badgeBg: 'bg-[#123D29]/10',
    badgeText: 'text-[#123D29]',
    dotColor: 'text-[#123D29]',
    items: [
      { name: 'Trivandrum & Kovalam' },
      { name: 'Varkala' },
      { name: 'Munnar & Marayoor' },
      { name: 'Ooty' },
      { name: 'Mysore' },
      { name: 'Kodaikanal' },
      { name: 'Coorg' },
      { name: 'Wayanad' },
      { name: 'Kanyakumari' },
      { name: 'Thenmala' },
    ],
  },
  {
    id: 'three-day-four-night',
    badge: '3 DAY 4 NIGHT PACKAGE',
    title: '3 Day 4 Night',
    sectionLabel: 'DESTINATIONS',
    footerLabel: '11 EXCITING DESTINATIONS',
    image: '/images/pkg-three-night.jpg',
    accentColor: '#C6A15B',
    badgeBg: 'bg-[#C6A15B]/15',
    badgeText: 'text-[#7A5B1F]',
    dotColor: 'text-[#C6A15B]',
    items: [
      { name: 'Mysore – Ooty – Coorg' },
      { name: 'Mysore – Wayanad – Ooty' },
      { name: 'Mysore – Coorg – Chikkamagalur' },
      { name: 'Chikkamagalur – Belur – Coorg' },
      { name: 'Bangalore – Mysore – Coorg' },
      { name: 'Trivandrum – Thenmala – Jadayu' },
      { name: 'Kodaikanal – Ramakkalmedu – Idukki' },
      { name: 'Malpe – Dandeli – Gokarna' },
      { name: 'Hampi – Gokarna – Dandeli' },
      { name: 'Gokarna – Dandeli – Goa' },
      { name: 'Chikkamagalur – Uduppi – Dandeli' },
    ],
  },
  {
    id: 'four-plus-days',
    badge: '4+ DAYS PACKAGE',
    title: 'Premium Tours',
    sectionLabel: 'PREMIUM TOURS',
    footerLabel: '8 PREMIUM TOURS',
    image: '/images/pkg-premium.jpg',
    accentColor: '#0B2B1C',
    badgeBg: 'bg-[#C6A15B]/20',
    badgeText: 'text-[#0B2B1C]',
    dotColor: 'text-[#C6A15B]',
    items: [
      { name: 'Rajasthan Tour', durationHint: '4+ Days' },
      { name: 'Manali Tour', durationHint: '5+ Days' },
      { name: 'Kashmir Tour', durationHint: '5+ Days' },
      { name: 'Himachal Tour', durationHint: '6+ Days' },
      { name: 'Delhi–Agra–Jaipur', durationHint: '4+ Days' },
      { name: 'Goa Tour', durationHint: '4+ Days' },
      { name: 'Andaman Tour', durationHint: '5+ Days' },
      { name: 'Ladakh Tour', durationHint: '6+ Days' },
    ],
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  trip: string;
  quote: string;
  image: string;
  initials: string;
}

export interface JourneySlide {
  id: string;
  title: string;
  caption: string;
  location: string;
  image: string;
}

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'bus-49',
    name: '49 Seater Tourist Bus',
    category: 'Flagship Luxury Coach',
    capacity: '49 Push-Back Seats',
    regBadge: 'KL 16 Q 6663',
    image: '/images/real/bus-49-side.jpeg',
    altImage: '/images/real/bus-millennium-front.jpeg',
    gallery: [
      '/images/real/bus-49-side.jpeg',
      '/images/real/bus-millennium-front.jpeg',
      '/images/real/bus-duo-sunset.jpg',
      '/images/real/bus-duo-road-new.jpeg',
    ],
    video: '/videos/bus-49.mp4',
    scaleTier: 'flagship',
    description:
      'Built for grand family weddings, college excursions, corporate retreats, and long-haul South India pilgrimages with expansive luggage bays and concert-grade audio.',
    highlights: ['Air Suspension Comfort', 'LED Mood Lighting & Audio', 'Wide Panoramic Glass'],
    whatsappMessage:
      'Hello Ayilyam Tours & Travels, I would like to enquire about booking a 49 Seater Tourist Bus.',
  },
  {
    id: 'bus-34',
    name: '34 Seater Tourist Bus',
    category: 'Executive Hill-Ghat Coach',
    capacity: '34 Push-Back Seats',
    regBadge: 'KL 38 D 8082',
    image: '/images/real/bus-34-beach.jpeg',
    altImage: '/images/real/bus-34-highway.jpeg',
    gallery: [
      '/images/real/bus-34-beach.jpeg',
      '/images/real/bus-34-kerala-green.jpeg',
      '/images/real/bus-34-highway.jpeg',
      '/images/real/bus-duo-sunset.jpg',
      '/images/real/bus-ayilyam-night.jpeg',
    ],
    video: '/videos/bus-34.mp4',
    scaleTier: 'flagship',
    description:
      'Agile enough for Wayanad & Ooty hairpin bends while offering full-coach legroom, plush reclining seats, and unmistakable Ayilyam road presence.',
    highlights: ['Ghat-Tuned Powertrain', 'Reclining Luxury Seating', 'Ambient Night Illumination'],
    whatsappMessage:
      'Hello Ayilyam Tours & Travels, I would like to enquire about booking a 34 Seater Tourist Bus.',
  },
  {
    id: 'traveller',
    name: 'Traveller',
    category: 'Executive Tempo Traveller',
    capacity: '12–17 Seater Options',
    regBadge: 'KL 36 E 4306',
    image: '/images/real/traveller.jpeg',
    scaleTier: 'mid',
    description:
      'Clean, quiet, and spacious Force Traveller tailored for extended families, airport transfers from Calicut, and multi-day hill escapes.',
    highlights: ['Plush Individual Seats', 'High-Roof Cabin Space', 'Smooth Highway Ride'],
    whatsappMessage:
      'Hello Ayilyam Tours & Travels, I would like to enquire about Traveller rental.',
  },
  {
    id: 'jeep',
    name: 'Jeep',
    category: '4x4 Highland Explorer',
    capacity: '6–7 Explorers',
    regBadge: 'Wayanad & Hill Routes',
    image: '/images/fleet-jeep.jpg',
    scaleTier: 'compact',
    description:
      'Open-air adventure and misty plantation trails made effortless. Ideal for Wayanad viewpoints, forest resorts, and custom off-beat itineraries.',
    highlights: ['4x4 Terrain Capability', 'Mountain Trail Ready', 'Scenic Open Views'],
    whatsappMessage:
      'Hello Ayilyam Tours & Travels, I would like to enquire about Jeep rental.',
  },
  {
    id: 'cruiser',
    name: 'Cruiser',
    category: 'Force Trax Cruiser Deluxe',
    capacity: '10–12 Seater',
    regBadge: 'KL 53 J 7435',
    image: '/images/real/cruiser.jpeg',
    scaleTier: 'compact',
    description:
      'Dependable, rugged, and remarkably roomy for village functions, hill-station group trips, and steep Kerala terrain where reliability matters most.',
    highlights: ['Heavy-Duty Suspension', 'Spacious Cabin Bench', 'All-Weather Reliability'],
    whatsappMessage:
      'Hello Ayilyam Tours & Travels, I would like to enquire about Cruiser rental.',
  },
];

export const DESTINATIONS: DestinationPackage[] = [
  {
    id: 'ooty',
    title: 'Ooty',
    location: 'Nilgiris, Tamil Nadu',
    duration: '1–3 Days Trip',
    image: '/images/dest-ooty.jpg',
    tag: 'Tea Valley Mist',
    summary:
      'Botanical gardens, Coonoor tea estates, Pykara lakes, and crisp Nilgiri mornings curated for families & college groups.',
    whatsappMessage:
      'Hello Ayilyam Tours & Travels, I would like to enquire about your Ooty tour package.',
  },
  {
    id: 'coorg-mysore',
    title: 'Coorg & Mysore',
    location: 'Karnataka Circuit',
    duration: '2–4 Days Trip',
    image: '/images/dest-coorg-mysore.jpg',
    tag: 'Royal & Highland',
    summary:
      'Blend misty Kodagu coffee plantations and Abbey Falls with the illuminated grandeur of Mysore Palace and Brindavan Gardens.',
    whatsappMessage:
      'Hello Ayilyam Tours & Travels, I would like to enquire about your Coorg & Mysore tour package.',
  },
  {
    id: 'wayanad',
    title: 'Wayanad',
    location: 'Western Ghats, Kerala',
    duration: '1 Day / 2 Days',
    image: '/images/dest-wayanad.jpg',
    tag: 'Local Heritage',
    summary:
      'Just up the Thamarassery ghats from our Thiruvambady & Calicut hubs—discover Banasura Sagar, Chembra mist, and Edakkal.',
    whatsappMessage:
      'Hello Ayilyam Tours & Travels, I would like to enquire about your Wayanad tour package.',
  },
  {
    id: 'houseboat',
    title: 'Alappuzha',
    location: 'Alleppey Backwaters, Kerala',
    duration: 'Houseboat Trip',
    image: '/images/dest-houseboat.jpg',
    tag: 'Signature Kerala',
    summary:
      'Door-to-dock coach transfers from Kozhikode paired with private luxury kettuvallam cruises and authentic Kerala sadya.',
    whatsappMessage:
      'Hello Ayilyam Tours & Travels, I would like to enquire about your Kerala Houseboat tour package.',
  },
  {
    id: 'kochi',
    title: 'Kochi',
    location: 'Fort Kochi, Kerala',
    duration: '1 Day Trip',
    image: '/images/dest-kochi.jpg',
    tag: 'Coastal Heritage',
    summary:
      'Historic Fort Kochi streets, Chinese fishing nets at sunset, Marine Drive, and scenic coastal group excursions.',
    whatsappMessage:
      'Hello Ayilyam Tours & Travels, I would like to enquire about your Kochi tour package.',
  },
  {
    id: 'munnar',
    title: 'Munnar & More',
    location: 'Munnar • Kodaikanal • Isha',
    duration: 'Tailor-Made Trips',
    image: '/images/dest-more.jpg',
    tag: 'Custom Tours',
    summary:
      'From Coimbatore Adiyogi & Munnar tea ridges to Kodaikanal, Vagamon, and interstate wedding charters—crafted around your dates.',
    whatsappMessage:
      'Hello Ayilyam Tours & Travels, I would like to enquire about custom tour packages to Munnar, Kodaikanal, or other destinations.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rajesh Nair & Family',
    location: 'Balussery, Calicut',
    trip: 'Coimbatore Adiyogi & Ooty Group Tour',
    quote:
      'From early-morning pickup in Balussery to the mountain stretches near Ooty, the Ayilyam 34-seater coach felt spotless and steady. Our elders travelled effortlessly.',
    image: '/images/real/tour-group-adiyogi.jpeg',
    initials: 'RN',
  },
  {
    id: 't2',
    name: 'Fathima & Family Reunion',
    location: 'Thiruvambady, Kerala',
    trip: 'Wayanad & Mysore 3-Day Family Charter',
    quote:
      'Punctual to the minute, polite uniformed crew, and zero hidden charges. The driver knew every viewpoint and clean family stop along the Mysore route.',
    image: '/images/real/tour-group-bus.jpeg',
    initials: 'FR',
  },
  {
    id: 't3',
    name: 'Sreejith Menon',
    location: 'Calicut City',
    trip: '49 Seater Wedding Convoy & Outstation',
    quote:
      'We booked both Ayilyam coaches for our sister’s wedding between Calicut and Guruvayur. Guests couldn’t stop praising the ride comfort and coordination.',
    image: '/images/real/fleet-duo-hills.jpeg',
    initials: 'SM',
  },
  {
    id: 't4',
    name: 'Arun & Friends Circle',
    location: 'Thambalamanna, Kozhikode',
    trip: 'Munnar & Alleppey Houseboat Package',
    quote:
      'Our Traveller & Jeep combo was arranged seamlessly via WhatsApp. Great music system, clean interiors, and a genuinely caring travel team.',
    image: '/images/real/traveller.jpeg',
    initials: 'AF',
  },
];

export const JOURNEY_REEL_SLIDES: JourneySlide[] = [
  {
    id: 'j1',
    title: 'Coastal & Hill Escapes',
    caption: 'Our flagship KL 38 D 8082 34-seater coach ready for coastal and hill journeys.',
    location: 'Kerala Coast & Highlands',
    image: '/images/real/bus-34-beach.jpeg',
  },
  {
    id: 'j2',
    title: 'Rooted in Kerala Greenery',
    caption: 'Serving Calicut, Balussery, Thiruvambady & Thambalamanna every single day.',
    location: 'Kozhikode District, Kerala',
    image: '/images/real/bus-ayilyam-kerala.jpeg',
  },
  {
    id: 'j3',
    title: 'Memories Shared Together',
    caption: 'Hundreds of families and group tours travelling to Adiyogi, Ooty & beyond.',
    location: 'South India Group Tours',
    image: '/images/real/tour-group-adiyogi.jpeg',
  },
  {
    id: 'j4',
    title: 'Twin Coaches on Open Roads',
    caption: 'Coordinated 49-seater and 34-seater convoys for weddings, colleges & pilgrimages.',
    location: 'Interstate & Outstation Charters',
    image: '/images/real/fleet-duo-hills.jpeg',
  },
];
