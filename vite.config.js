import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const STATIC_ROUTES = {
  facilities: {
    title:
      'Facilities | Swimming Pool, Ayurvedic Spa, Campfire & Open Restaurant — Asramam Tourist Home Idukki',
    description:
      'Explore guest facilities at Asramam Tourist Home in Vazhavara, Idukki: outdoor swimming pool, traditional Ayurvedic spa, open restaurant, evening campfire, fresh-up washrooms, and breakfast.',
    keywords:
      'Tourist Home with Swimming Pool Idukki, Ayurvedic Spa Vazhavara, Campfire Stay Idukki, Open Restaurant Calvary Mount, Fresh-up Facilities Idukki',
    canonical: 'https://asramamtouristhome.in/facilities',
  },
  gallery: {
    title:
      'Photo Gallery | Rooms, Private Pool Villa, Dormitories & Grounds — Asramam Tourist Home Idukki',
    description:
      'View real property photographs of Asramam Tourist Home in Vazhavara, Idukki: main building exterior, swimming pool, premium rooms, private pool villa, dormitories, and facilities.',
    keywords:
      'Asramam Tourist Home Photos, Idukki Budget Stay Gallery, Private Pool Villa Idukki Photos, Dormitory Idukki Pictures',
    canonical: 'https://asramamtouristhome.in/gallery',
  },
  attractions: {
    title: 'Nearby Attractions | Idukki Dam, Asramam Lake View Point & Calvary Mount',
    description:
      'Discover scenic attractions near Asramam Tourist Home in Vazhavara, Idukki—including Idukki Dam, Calvary Mount, and exclusive free guest entry to Asramam Lake View Point.',
    keywords:
      'Stay Near Calvary Mount, Idukki Dam Accommodation, Asramam Lake View Point, Places to Visit Near Vazhavara Idukki',
    canonical: 'https://asramamtouristhome.in/attractions',
  },
  contact: {
    title:
      'Contact & Directions | WhatsApp Booking +91 6282405244 — Asramam Tourist Home Vazhavara',
    description:
      'Contact Asramam Tourist Home in Vazhavara, Near Calvary Mount, Idukki, Kerala. Call or WhatsApp +91 6282405244, email booking@asramamtouristhome.in, or get Google Maps directions.',
    keywords:
      'Asramam Tourist Home Contact, Vazhavara Idukki Map Directions, WhatsApp Room Booking Idukki, +91 6282405244',
    canonical: 'https://asramamtouristhome.in/contact',
  },
};

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function staticRouteSeoPlugin() {
  return {
    name: 'static-route-seo',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const baseHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(baseHtmlPath)) return;

      const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

      for (const [slug, meta] of Object.entries(STATIC_ROUTES)) {
        const routeHtml = baseHtml
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(meta.title)}</title>`)
          .replace(
            /<meta\s+name="description"[\s\S]*?\/>/,
            `<meta name="description" content="${escapeAttr(meta.description)}" />`
          )
          .replace(
            /<meta\s+name="keywords"[\s\S]*?\/>/,
            `<meta name="keywords" content="${escapeAttr(meta.keywords)}" />`
          )
          .replace(
            /<link\s+rel="canonical"[\s\S]*?\/>/,
            `<link rel="canonical" href="${meta.canonical}" />`
          )
          .replace(
            /<meta\s+property="og:title"[\s\S]*?\/>/,
            `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
          )
          .replace(
            /<meta\s+property="og:description"[\s\S]*?\/>/,
            `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
          )
          .replace(
            /<meta\s+property="og:url"[\s\S]*?\/>/,
            `<meta property="og:url" content="${meta.canonical}" />`
          )
          .replace(
            /<meta\s+name="twitter:title"[\s\S]*?\/>/,
            `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
          )
          .replace(
            /<meta\s+name="twitter:description"[\s\S]*?\/>/,
            `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
          );

        const targetDir = path.join(distDir, slug);
        fs.mkdirSync(targetDir, { recursive: true });
        fs.writeFileSync(path.join(targetDir, 'index.html'), routeHtml, 'utf8');
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticRouteSeoPlugin()],
});
