# Smart Drive Cars

Official website for **Smart Drive Cars** — Self Drive Cars & Car Driver Services.  
Built with **Next.js (App Router)**, **React**, **Tailwind CSS v4**, and **Lucide Icons**, ready for **Vercel** deployment.

## Brand Identity

- **Premium Red:** `#E50914`
- **Corporate Charcoal:** `#151515`
- **Neutral Background:** `#FFFFFF` / `#F6F6F6`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Production Build

```bash
npm run build
npm run start
```

## Updating Business Details & Pricing

All contact details, WhatsApp destination numbers, fleet vehicles, 24-hour prices, local hourly driver packages, and terms are centralized in:

- [`src/data/business.ts`](./src/data/business.ts)

## Environment Variables (Optional)

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL used for SEO metadata, Open Graph, `sitemap.xml`, and `robots.txt`. |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` | Optional official Google Maps **Embed a map** iframe URL for the Location section. When unset, the Location section renders an interactive dark map card linking directly to `https://maps.app.goo.gl/MfC26kZbn7Q4T6oa7?g_st=iw`. |

## Deployment (Vercel)

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Import the project in Vercel.
3. Optionally configure `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` in Project Settings → Environment Variables.
4. Deploy.
