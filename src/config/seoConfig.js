import { SITE_INFO } from './siteConfig';

export const FAQ_ITEMS = [
  {
    question: 'What are the room and dormitory rates at Asramam Tourist Home in Idukki?',
    answer:
      'We offer four transparent stay categories: Premium Rooms at ₹1,500 per room (or ₹500 per head for group stays of 10 people and above), Private Pool Villa at ₹3,000 per room, Single Bedded Dormitory at ₹450 per person, and Double Decker Dormitory at ₹400 per person. Final availability and rates are confirmed directly via WhatsApp.',
  },
  {
    question: 'How do I book a room or dormitory at Asramam Tourist Home?',
    answer:
      'All bookings and availability checks are handled directly through WhatsApp (+91 6282405244). Use any Book Now button on this website to fill in your check-in and check-out dates, accommodation category, and guest count, then press Send in WhatsApp.',
  },
  {
    question: 'Where is Asramam Tourist Home located?',
    answer:
      'Asramam Tourist Home is located in Vazhavara, Near Calvary Mount, Idukki, Kerala, India (PIN 685515, Google Maps Plus Code: Q3X5+368, Vazhavara, Kerala).',
  },
  {
    question: 'What facilities are available for guests?',
    answer:
      'Guests have access to a Swimming Pool, Ayurvedic Spa, Open Restaurant, Campfire, Fresh-up Facilities, and Breakfast (please confirm breakfast availability and any additional charges directly with the property via WhatsApp).',
  },
  {
    question: 'Do staying guests get entry to Asramam Lake View Point?',
    answer:
      'Yes. Free entry to Asramam Lake View Point is available exclusively for staying guests at Asramam Tourist Home.',
  },
  {
    question: 'Is Asramam Tourist Home suitable for student groups, families, and large tours?',
    answer:
      'Yes. With Premium Rooms (including ₹500 per head group pricing for 10+ guests), Single Bedded Dormitories, Double Decker Dormitories, and a Private Pool Villa, we welcome families, couples, students, and large travel groups.',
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
      { '@type': 'LocationFeatureSpecification', name: 'Open Restaurant', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Campfire', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Fresh-up Facilities', value: true },
    ],
    makesOffer: [
      {
        '@type': 'Offer',
        name: 'Category 1: Premium Rooms',
        price: '1500',
        priceCurrency: 'INR',
        description: '₹1,500 per room; ₹500 per head for group stays of 10 people and above.',
      },
      {
        '@type': 'Offer',
        name: 'Category 2: Private Pool Villa',
        price: '3000',
        priceCurrency: 'INR',
        description: '₹3,000 per room.',
      },
      {
        '@type': 'Offer',
        name: 'Category 3: Single Bedded Dormitory',
        price: '450',
        priceCurrency: 'INR',
        description: '₹450 per person.',
      },
      {
        '@type': 'Offer',
        name: 'Category 4: Double Decker Dormitory',
        price: '400',
        priceCurrency: 'INR',
        description: '₹400 per person.',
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
