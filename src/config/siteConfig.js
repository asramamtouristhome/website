// Centralized configuration for Asramam Tourist Home
import logoImg from '../assets/images/logo.png';
import heroPoolSunset from '../assets/images/hero-pool-sunset.jpg';
import exteriorMainBuilding from '../assets/images/exterior-main-building.jpg';
import exteriorAerialCottages from '../assets/images/exterior-aerial-cottages.jpg';
import poolVillaCourtyard from '../assets/images/pool-villa-courtyard.jpg';
import balconyHillView from '../assets/images/balcony-hill-view.jpg';
import roomPremiumDouble from '../assets/images/room-premium-double.jpg';
import villaPoolDay from '../assets/images/villa-pool-day.jpg';
import villaPoolNight from '../assets/images/villa-pool-night.jpg';
import dormSingleBedded from '../assets/images/dorm-single-bedded.jpg';
import dormDoubleDeckerWide from '../assets/images/dorm-double-decker-wide.jpg';
import dormBunkBlue from '../assets/images/dorm-bunk-blue.jpg';
import dormDoubleDeckerPdf from '../assets/images/dorm-double-decker-pdf.jpg';
import facilitySwimmingPool from '../assets/images/facility-swimming-pool.jpg';
import facilityAyurvedicSpa from '../assets/images/facility-ayurvedic-spa.jpg';
import facilityOpenRestaurant from '../assets/images/facility-open-restaurant.jpg';
import facilityCampfire from '../assets/images/facility-campfire.jpg';
import freshupWashrooms from '../assets/images/freshup-washrooms.jpg';
import freshupCubicles from '../assets/images/freshup-cubicles.jpg';
import attractionLakeViewpoint from '../assets/images/attraction-lake-viewpoint.jpg';

export const SITE_INFO = {
  businessName: 'ASRAMAM TOURIST HOME',
  shortName: 'Asramam Tourist Home',
  tagline: 'Affordable Stays. Memorable Experiences.',
  heroSubheading:
    'Experience comfortable and budget-friendly accommodation surrounded by the beautiful nature of Idukki.',
  domain: 'https://asramamtouristhome.in',
  phoneDisplay: '+91 6282405244',
  phoneHref: 'tel:+916282405244',
  whatsappNumber: '916282405244',
  email: 'asramamtouristhome@gmail.com',
  bookingEmail: 'booking@asramamtouristhome.in',
  addressShort: 'Vazhavara, Near Calvary Mount, Idukki, Kerala.',
  addressFull: 'Vazhavara, Near Calvary Mount, Idukki, Kerala, India - 685515',
  plusCode: 'Q3X5+368, Vazhavara, Kerala',
  instagramUrl: 'https://www.instagram.com/asramam_tourist_home?evlk=cmJmc25zdmgxazJ5',
  facebookUrl: 'https://www.facebook.com/p/Asramam-Tourist-Home-61595638356217/',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=9.7964,77.0643',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=9.7964,77.0643&hl=en&z=15&output=embed',
  logo: logoImg,
  heroImage: heroPoolSunset,
  heroSecondaryImages: [exteriorMainBuilding, poolVillaCourtyard],
  bookingDisclaimer:
    'Final availability checks, rates, and booking confirmation are handled directly by our team through WhatsApp.',
};

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Accommodation', href: '/#accommodation' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Attractions', href: '/attractions' },
  { label: 'Contact', href: '/contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Budget-Friendly Stays',
    description: 'Comfortable accommodation in Vazhavara designed to suit everyday travel budgets.',
  },
  {
    title: 'Multiple Stay Categories',
    description: 'Choose from Premium Rooms, a Private Pool Villa, or Single and Double Decker Dormitories.',
  },
  {
    title: 'Ideal for Families & Groups',
    description: 'Welcoming families, couples, students, and tour groups visiting Idukki together.',
  },
  {
    title: 'Swimming Pool & Nature',
    description: 'Relax by the swimming pool amidst peaceful greenery and fresh Idukki hill air.',
  },
];

export const ACCOMMODATION_CATEGORIES = [
  {
    id: 'premium-rooms',
    categoryLabel: 'Category 1',
    name: 'Premium Rooms',
    formValue: 'Category 1: Premium Rooms (₹1,500/room | ₹500/head for 10+ group)',
    primaryPrice: '₹1,500',
    primaryUnit: 'per room',
    secondaryPrice: '₹500 per head',
    secondaryNote: 'Group stay for 10 people and above',
    shortDesc:
      'Clean, well-kept rooms with warm wooden furnishings and peaceful views, ideal for couples, families, and large group stays.',
    detailDesc:
      'Our Premium Rooms offer comfortable, budget-friendly accommodation in Vazhavara with bright interiors, wooden beds, and easy access to the property veranda and pool area. Group stays for 10 people and above are priced at ₹500 per head.',
    image: roomPremiumDouble,
    galleryImages: [roomPremiumDouble, exteriorAerialCottages, balconyHillView],
    highlights: [
      '₹1,500 per room',
      'Group stay: ₹500 per head (10 people and above)',
      'Final booking and rate confirmation via WhatsApp',
    ],
  },
  {
    id: 'private-pool-villa',
    categoryLabel: 'Category 2',
    name: 'Private Pool Villa',
    formValue: 'Category 2: Private Pool Villa (₹3,000/room)',
    primaryPrice: '₹3,000',
    primaryUnit: 'per room',
    secondaryPrice: null,
    secondaryNote: null,
    shortDesc:
      'Traditional Kerala tiled-roof villa overlooking the swimming pool courtyard, offering a serene stay for families and small groups.',
    detailDesc:
      'Set beside the tiled swimming pool with a wide traditional veranda and peaceful natural backdrop, the Private Pool Villa combines warm Kerala hospitality with affordable comfort.',
    image: villaPoolNight,
    galleryImages: [villaPoolNight, villaPoolDay, poolVillaCourtyard],
    highlights: [
      '₹3,000 per room',
      'Poolside traditional veranda setting',
      'Final booking and rate confirmation via WhatsApp',
    ],
  },
  {
    id: 'single-bedded-dormitory',
    categoryLabel: 'Category 3',
    name: 'Single Bedded Dormitory',
    formValue: 'Category 3: Single Bedded Dormitory (₹450/person)',
    primaryPrice: '₹450',
    primaryUnit: 'per person',
    secondaryPrice: null,
    secondaryNote: null,
    shortDesc:
      'Spacious, airy dormitory with single-level wooden beds and scenic balcony access—great for student trips, friends, and budget travelers.',
    detailDesc:
      'Our Single Bedded Dormitory provides clean, well-ventilated single-level sleeping spaces paired with bright hillside corridor views, tailored for tour groups, students, and budget explorers.',
    image: dormSingleBedded,
    galleryImages: [dormSingleBedded, balconyHillView, freshupWashrooms],
    highlights: [
      '₹450 per person',
      'Single-level bed arrangement',
      'Final booking and rate confirmation via WhatsApp',
    ],
  },
  {
    id: 'double-decker-dormitory',
    categoryLabel: 'Category 4',
    name: 'Double Decker Dormitory',
    formValue: 'Category 4: Double Decker Dormitory (₹400/person)',
    primaryPrice: '₹400',
    primaryUnit: 'per person',
    secondaryPrice: null,
    secondaryNote: null,
    shortDesc:
      'Our most economical group accommodation featuring sturdy bunk beds and clean washroom facilities for large groups and backpackers.',
    detailDesc:
      'Designed for large student batches, group tours, and budget travelers visiting Idukki, the Double Decker Dormitory offers neat bunk beds and dedicated washroom facilities at an approachable per-person tariff.',
    image: dormDoubleDeckerWide,
    galleryImages: [dormDoubleDeckerWide, dormBunkBlue, dormDoubleDeckerPdf, freshupCubicles],
    highlights: [
      '₹400 per person',
      'Sturdy double-decker bunk beds',
      'Final booking and rate confirmation via WhatsApp',
    ],
  },
];

export const FACILITIES = [
  {
    id: 'swimming-pool',
    name: 'Swimming Pool',
    iconName: 'Waves',
    description:
      'Clean outdoor swimming pool with a shallow section and stone-paved deck surrounded by Idukki greenery.',
    image: facilitySwimmingPool,
    note: null,
  },
  {
    id: 'ayurvedic-spa',
    name: 'Ayurvedic Spa',
    iconName: 'Sparkles',
    description:
      'Traditional Kerala Ayurvedic treatment space with wooden dhroni overlooking lush tropical foliage.',
    image: facilityAyurvedicSpa,
    note: null,
  },
  {
    id: 'open-restaurant',
    name: 'Open Restaurant',
    iconName: 'Utensils',
    description:
      'Traditional tiled-roof open dining pavilion where guests can gather and enjoy meals in the cool evening breeze.',
    image: facilityOpenRestaurant,
    note: null,
  },
  {
    id: 'campfire',
    name: 'Campfire',
    iconName: 'Flame',
    description:
      'Warm evening campfire space for families, friends, and student groups to unwind under the Idukki night sky.',
    image: facilityCampfire,
    note: null,
  },
  {
    id: 'fresh-up',
    name: 'Fresh-up Facilities',
    iconName: 'Droplets',
    description:
      'Clean, well-maintained washrooms, washbasins, and private shower cubicles for staying and day-visit guests.',
    image: freshupWashrooms,
    note: null,
  },
  {
    id: 'breakfast',
    name: 'Breakfast',
    iconName: 'Coffee',
    description:
      'Breakfast facility available at the property for staying guests and groups upon prior enquiry.',
    image: heroPoolSunset,
    note: 'Breakfast availability and additional charges should be confirmed directly with the property via WhatsApp.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Honest, Transparent Tariffs',
    description: 'Clear room and per-person rates starting from ₹400/person with zero hidden surprises.',
  },
  {
    title: 'Built for Every Traveler',
    description: 'Tailored options for families, couples, student excursions, and large tour groups.',
  },
  {
    title: 'Nature & Comfort Together',
    description: 'Peaceful Vazhavara hillside surroundings paired with a swimming pool, open dining, and campfire.',
  },
  {
    title: 'Direct WhatsApp Booking',
    description: 'Quick availability checks and personal booking assistance directly with the property team.',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Property Exterior',
  'Swimming Pool',
  'Premium Rooms',
  'Private Pool Villa',
  'Dormitory',
  'Facilities',
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    category: 'Property Exterior',
    title: 'Main Accommodation Building & Garden Pathway',
    src: exteriorMainBuilding,
    alt: 'Asramam Tourist Home main multi-story building exterior in Vazhavara, Idukki',
  },
  {
    id: 'g2',
    category: 'Property Exterior',
    title: 'Aerial View of Cottages & Idukki Valley',
    src: exteriorAerialCottages,
    alt: 'Aerial view of Asramam Tourist Home tiled-roof cottages and surrounding Idukki hills',
  },
  {
    id: 'g3',
    category: 'Property Exterior',
    title: 'Hillside Corridor Balcony Overlooking Greenery',
    src: balconyHillView,
    alt: 'Scenic balcony corridor at Asramam Tourist Home overlooking lush green hills in Idukki',
  },
  {
    id: 'g4',
    category: 'Swimming Pool',
    title: 'Sunset Over the Swimming Pool & Veranda',
    src: heroPoolSunset,
    alt: 'Sunset view across the swimming pool and tiled veranda at Asramam Tourist Home',
  },
  {
    id: 'g5',
    category: 'Swimming Pool',
    title: 'Swimming Pool Deck & Shallow Section',
    src: facilitySwimmingPool,
    alt: 'Outdoor swimming pool with shallow area and green lawn paving at Asramam Tourist Home',
  },
  {
    id: 'g6',
    category: 'Swimming Pool',
    title: 'Courtyard Pool & Tiled-Roof Villa',
    src: poolVillaCourtyard,
    alt: 'Swimming pool courtyard in front of the traditional tiled-roof building at Asramam Tourist Home',
  },
  {
    id: 'g7',
    category: 'Premium Rooms',
    title: 'Premium Room Double Bed Interior',
    src: roomPremiumDouble,
    alt: 'Clean Premium Room with wooden double bed and fresh linens at Asramam Tourist Home',
  },
  {
    id: 'g8',
    category: 'Private Pool Villa',
    title: 'Private Pool Villa Illuminated at Night',
    src: villaPoolNight,
    alt: 'Private Pool Villa lit warmly at night overlooking the pool at Asramam Tourist Home',
  },
  {
    id: 'g9',
    category: 'Private Pool Villa',
    title: 'Private Pool Villa Daytime View',
    src: villaPoolDay,
    alt: 'Daytime view of Private Pool Villa steps, veranda, and clear blue pool',
  },
  {
    id: 'g10',
    category: 'Dormitory',
    title: 'Single Bedded Dormitory Interior',
    src: dormSingleBedded,
    alt: 'Spacious Single Bedded Dormitory with clean beds and folded towels in Idukki',
  },
  {
    id: 'g11',
    category: 'Dormitory',
    title: 'Double Decker Dormitory Bunk Hall',
    src: dormDoubleDeckerWide,
    alt: 'Double Decker Dormitory with sturdy bunk beds for groups and students',
  },
  {
    id: 'g12',
    category: 'Dormitory',
    title: 'Double Decker Dormitory Row View',
    src: dormBunkBlue,
    alt: 'Bunk beds arranged in the Double Decker Dormitory at Asramam Tourist Home',
  },
  {
    id: 'g13',
    category: 'Facilities',
    title: 'Traditional Ayurvedic Spa Room',
    src: facilityAyurvedicSpa,
    alt: 'Ayurvedic Spa room with traditional wooden dhroni table overlooking green trees',
  },
  {
    id: 'g14',
    category: 'Facilities',
    title: 'Open Restaurant Pavilion at Night',
    src: facilityOpenRestaurant,
    alt: 'Illuminated Open Restaurant pavilion at Asramam Tourist Home in Vazhavara',
  },
  {
    id: 'g15',
    category: 'Facilities',
    title: 'Evening Campfire Gathering',
    src: facilityCampfire,
    alt: 'Outdoor evening campfire for guests at Asramam Tourist Home',
  },
  {
    id: 'g16',
    category: 'Facilities',
    title: 'Fresh-up Washrooms & Sink Area',
    src: freshupWashrooms,
    alt: 'Clean modern fresh-up washrooms and mirrors at Asramam Tourist Home',
  },
  {
    id: 'g17',
    category: 'Facilities',
    title: 'Dedicated Shower & Washroom Cubicles',
    src: freshupCubicles,
    alt: 'Individual wooden-door washroom cubicles and basins for dormitory and fresh-up guests',
  },
  {
    id: 'g18',
    category: 'Property Exterior',
    title: 'Idukki Dam Asramam Lake View Point',
    src: attractionLakeViewpoint,
    alt: 'Panoramic view of Idukki reservoir and green hills from Asramam Lake View Point',
  },
];

export const ATTRACTIONS = [
  {
    id: 'asramam-lake-view',
    name: 'Asramam Lake View Point',
    badge: 'Free Entry Exclusively for Staying Guests',
    description:
      'Take in sweeping views of the turquoise Idukki reservoir waters and surrounding forested hills. Free entry to Asramam Lake View Point is available exclusively for staying guests.',
    image: attractionLakeViewpoint,
  },
  {
    id: 'idukki-dam',
    name: 'Idukki Dam',
    badge: 'Iconic Idukki Landmark',
    description:
      'Visit one of Kerala’s most renowned sightseeing landmarks, surrounded by dramatic mountain valleys and reservoir vistas in the Idukki high ranges.',
    image: balconyHillView,
  },
  {
    id: 'calvary-mount',
    name: 'Calvary Mount & Scenic Viewpoints',
    badge: 'Near Vazhavara',
    description:
      'Explore Calvary Mount and nearby misty hilltops, lush tea and spice landscapes, and peaceful nature trails around Vazhavara.',
    image: exteriorAerialCottages,
  },
];
