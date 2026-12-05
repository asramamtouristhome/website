import { SITE_INFO } from './siteConfig';

export const FAQ_ITEMS = [
  {
    question: 'What are the room and dormitory rates at Asramam Tourist Home in Idukki?',
    answer:
      'We offer four transparent stay categories across 29 rooms (180 total guest capacity): Premium Rooms (14 rooms / 42 guests) at ₹1,500 per room or ₹500 per head for groups of 10+, Pool Villa Rooms (2 rooms / 4 guests) at ₹3,000 per room, Single Bedded Dormitory (8 rooms / 50 beds) at ₹450 per person, and Double Decker Dormitory (5 rooms / 84 beds) at ₹400 per person. Final availability and rates are confirmed directly via WhatsApp.',
  },
  {
    question: 'Do you offer a Fresh-Up & Breakfast Package for day tour groups?',
    answer:
      'Yes! We offer a dedicated Fresh-Up & Breakfast Package at ₹220 per person for tourist groups, school and college trips, family tour groups, travel agencies, bus tour operators, and excursion groups, with a maximum simultaneous capacity of 300 guests. This is a separate service from overnight room stays.',
  },
  {
    question: 'How do I book a room, dormitory, or group fresh-up package?',
    answer:
      'All enquiries and booking confirmations are handled directly through WhatsApp (+91 6282405244). Click Book Now for overnight stays or Enquire for Group Bookings for the ₹220/person Fresh-Up & Breakfast Package, fill in your details, and press Send in WhatsApp.',
  },
  {
    question: 'Where is Asramam Tourist Home located?',
    answer:
      'Asramam Tourist Home is located in Vazhavara, Near Calvary Mount, Idukki, Kerala, India (PIN 685515, Google Maps Plus Code: Q3X5+368, Vazhavara, Kerala).',
  },
  {
    question: 'What facilities are available for guests?',
    answer:
      'Guests have access to a Swimming Pool, Ayurvedic Spa, Yoga Classes, Open Restaurant, Campfire, Fresh-up Facilities, and Breakfast (for overnight stays, please confirm breakfast availability and any additional charges directly with the property via WhatsApp).',
  },
  {
    question: 'Do staying guests get entry to Asramam Lake View Point?',
    answer:
      'Yes. Free entry to Asramam Lake View Point is available exclusively for staying guests at Asramam Tourist Home.',
  },
];

export const ROUTE_SEO = {
  '/': {
    title: 'Asramam Tourist Home | Budget Stay, Dormitory & Private Pool Villa in Vazhavara, Idukki',
    description:
      'Book affordable rooms, private pool villa, and dormitories at Asramam Tourist Home in Vazhavara, near Calvary Mount, Idukki, Kerala. Tariffs from ₹400/person. Enquire via WhatsApp.',
    keywords:
      'Budget Stay in Idukki, Affordable Rooms in Idukki, Dormitory in Idukki, Budget Accommodation in Idukki, Tourist Home in Idukki, Stay Near Calvary Mount, Private Pool Villa in Idukki, Asramam Tourist Home Vazhavara',
    canonical: `${SITE_INFO.domain}/`,
    breadcrumb: [{ name: 'Home', item: `${SITE_INFO.domain}/` }],
  },
  '/facilities': {
    title: 'Facilities | Swimming Pool, Ayurvedic Spa, Campfire & Open Restaurant — Asramam Tourist Home Idukki',
    description:
      'Explore guest facilities at Asramam Tourist Home in Vazhavara, Idukki: outdoor swimming pool, traditional Ayurvedic spa, open restaurant, evening campfire, fresh-up washrooms, and breakfast.',
    keywords:
      'Tourist Home with Swimming Pool Idukki, Ayurvedic Spa Vazhavara, Campfire Stay Idukki, Open Restaurant Calvary Mount, Fresh-up Facilities Idukki',
    canonical: `${SITE_INFO.domain}/facilities`,
    breadcrumb: [
      { name: 'Home', item: `${SITE_INFO.domain}/` },
      { name: 'Facilities', item: `${SITE_INFO.domain}/facilities` },
    ],
  },
  '/gallery': {
    title: 'Photo Gallery | Rooms, Private Pool Villa, Dormitories & Grounds — Asramam Tourist Home Idukki',
    description:
      'View real property photographs of Asramam Tourist Home in Vazhavara, Idukki: main building exterior, swimming pool, premium rooms, private pool villa, dormitories, and facilities.',
    keywords:
      'Asramam Tourist Home Photos, Idukki Budget Stay Gallery, Private Pool Villa Idukki Photos, Dormitory Idukki Pictures',
    canonical: `${SITE_INFO.domain}/gallery`,
    breadcrumb: [
      { name: 'Home', item: `${SITE_INFO.domain}/` },
      { name: 'Gallery', item: `${SITE_INFO.domain}/gallery` },
    ],
  },
  '/attractions': {
    title: 'Nearby Attractions | Idukki Dam, Asramam Lake View Point & Calvary Mount',
    description:
      'Discover scenic attractions near Asramam Tourist Home in Vazhavara, Idukki—including Idukki Dam, Calvary Mount, and exclusive free guest entry to Asramam Lake View Point.',
    keywords:
      'Stay Near Calvary Mount, Idukki Dam Accommodation, Asramam Lake View Point, Places to Visit Near Vazhavara Idukki',
    canonical: `${SITE_INFO.domain}/attractions`,
    breadcrumb: [
      { name: 'Home', item: `${SITE_INFO.domain}/` },
      { name: 'Attractions', item: `${SITE_INFO.domain}/attractions` },
    ],
  },
  '/contact': {
    title: 'Contact & Directions | WhatsApp Booking +91 6282405244 — Asramam Tourist Home Vazhavara',
    description:
      'Contact Asramam Tourist Home in Vazhavara, Near Calvary Mount, Idukki, Kerala. Call or WhatsApp +91 6282405244, email booking@asramamtouristhome.in, or get Google Maps directions.',
    keywords:
      'Asramam Tourist Home Contact, Vazhavara Idukki Map Directions, WhatsApp Room Booking Idukki, +91 6282405244',
    canonical: `${SITE_INFO.domain}/contact`,
    breadcrumb: [
      { name: 'Home', item: `${SITE_INFO.domain}/` },
      { name: 'Contact', item: `${SITE_INFO.domain}/contact` },
    ],
  },
};

export function buildRouteStructuredData(pathname) {
  const seo = ROUTE_SEO[pathname] || ROUTE_SEO['/'];

  const lodgingEntity = {
    '@type': 'LodgingBusiness',
    '@id': `${SITE_INFO.domain}/#lodging`,
    name: SITE_INFO.businessName,
    url: `${SITE_INFO.domain}/`,
    logo: `${SITE_INFO.domain}/logo.png`,
    image: `${SITE_INFO.domain}/og-cover.jpg`,
    telephone: '+91-6282405244',
    email: SITE_INFO.email,
    priceRange: '₹400 - ₹3,000',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Vazhavara, Near Calvary Mount',
      addressLocality: 'Idukki',
      addressRegion: 'Kerala',
      postalCode: '685515',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 9.7964,
      longitude: 77.0643,
    },
    areaServed: ['Vazhavara', 'Calvary Mount', 'Idukki', 'Kattappana', 'Kerala'],
    hasMap: SITE_INFO.mapsQueryUrl,
    sameAs: [SITE_INFO.instagramUrl, SITE_INFO.facebookUrl],
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Swimming Pool', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Ayurvedic Spa', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Yoga Classes', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Open Restaurant', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Campfire', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Fresh-up Facilities', value: true },
    ],
    numberOfRooms: 29,
    makesOffer: [
      {
        '@type': 'Offer',
        name: 'Category 1: Premium Rooms',
        price: '1500',
        priceCurrency: 'INR',
        description:
          '14 Premium Rooms (42 guest capacity). ₹1,500 per room; ₹500 per head for group stays of 10 people and above.',
      },
      {
        '@type': 'Offer',
        name: 'Category 2: Private Pool Villa',
        price: '3000',
        priceCurrency: 'INR',
        description: '2 Pool Villa Rooms (4 guest capacity). ₹3,000 per room.',
      },
      {
        '@type': 'Offer',
        name: 'Category 3: Single Bedded Dormitory',
        price: '450',
        priceCurrency: 'INR',
        description: '8 rooms, 50 beds total. ₹450 per person.',
      },
      {
        '@type': 'Offer',
        name: 'Category 4: Double Decker Dormitory',
        price: '400',
        priceCurrency: 'INR',
        description: '5 rooms, 84 beds total. ₹400 per person.',
      },
      {
        '@type': 'Offer',
        name: 'Fresh-Up & Breakfast Package (Separate Group Service)',
        price: '220',
        priceCurrency: 'INR',
        description:
          '₹220 per person for day/group visits (maximum simultaneous capacity: 300 guests). Includes fresh-up facilities and breakfast service.',
      },
    ],
  };

  const breadcrumbList = {
    '@type': 'BreadcrumbList',
    itemListElement: seo.breadcrumb.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };

  const webPage = {
    '@type': 'WebPage',
    '@id': seo.canonical,
    url: seo.canonical,
    name: seo.title,
    description: seo.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${SITE_INFO.domain}/#lodging` },
  };

  const graph = [lodgingEntity, webPage, breadcrumbList];

  if (pathname === '/' || pathname === '/contact') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
