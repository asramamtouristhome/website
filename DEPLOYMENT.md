# Asramam Tourist Home — Deployment Guide (GitHub + Cloudflare Pages + GoDaddy)

This project is pre-configured for **GitHub**, **Cloudflare Pages**, and the custom GoDaddy domain **`asramamtouristhome.in`**.

## 1. Local Development & Production Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Outputs production bundle to dist/
npm run preview  # Preview dist/ locally
```

## 2. Push to GitHub

```bash
git init
git add .
git commit -m "Initial Asramam Tourist Home website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## 3. Deploy on Cloudflare (Workers Builds or Pages)

1. Log in to **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Import a Git repository** (or **Pages** → **Connect to Git**).
2. Select your GitHub repository (`asramamtouristhome/website`).
3. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist` (or deploy command `npx wrangler deploy`, which uses [`wrangler.jsonc`](./wrangler.jsonc) with `not_found_handling: "single-page-application"`).
4. Click **Save and Deploy**. Every future push to `main` will automatically rebuild and deploy.

## 4. Connect GoDaddy Domain (`asramamtouristhome.in`)

1. In your Cloudflare Pages project, open **Custom domains** → **Set up a custom domain**.
2. Enter `asramamtouristhome.in` (and optionally `www.asramamtouristhome.in`).
3. If your domain DNS is on Cloudflare: Cloudflare adds the `CNAME` record automatically.
4. If your domain DNS stays on GoDaddy:
   - In GoDaddy **DNS Management**, either:
     - **Recommended**: Change GoDaddy nameservers to the two Cloudflare nameservers provided in your Cloudflare dashboard so Cloudflare handles apex (`@`) flattening, SSL, and CDN caching seamlessly.
     - Or add a `CNAME` record for `www` pointing to `<your-pages-project>.pages.dev` and configure forwarding / Cloudflare DNS.
5. Wait for SSL certificate status to show **Active** in Cloudflare Pages.
