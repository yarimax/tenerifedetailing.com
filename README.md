# Tenerife Detailing Lab: website

A fast, mobile-friendly one-page website for a car detailing business in Tenerife,
in four languages (Spanish, English, German, Russian).

Built with React 19, Vite 8 and Tailwind CSS 4. Hosted for free on Vercel.

## Make it yours in 10 minutes

Almost everything about the business lives in **one file: `src/config.js`**.
The site ships with **no contact details**: the phone, WhatsApp, Instagram, address and
opening hours are empty, and any empty field is simply hidden on the page.
Fill in yours and the buttons appear by themselves.

| What | Where in `src/config.js` |
|---|---|
| Business name in logo and footer | `brand` |
| Phone and WhatsApp number | `phone`, `whatsapp` |
| Instagram link | `instagram` |
| Address and opening hours | `address`, `openingHours`, `hoursText` |
| Site address (for Google and social previews) | `url` |
| "For sale" banner | `forSale.enabled`: set to `false` |

Changing `src/config.js` also updates, automatically at build time:
the Google business markup (JSON-LD), `sitemap.xml`, `robots.txt`,
the canonical link, language alternates and the WhatsApp/Facebook link preview.

Other text:

- **Headlines, buttons, page title and other text:** `src/i18n.js` (one block per language).
- **Service cards:** `src/components/Services.jsx`.
- **Project gallery:** `src/components/Gallery.jsx`. The current photos and car names
  are **demo placeholders** (free Unsplash photos). Replace them with your own work.
- **Link preview picture:** `public/og-image.png` (1200 × 630).

## Run it on your computer

```bash
npm install
npm run dev      # opens a local preview
npm run build    # production build into dist/
```

## Put it online with your domain

1. Import this GitHub repository into [Vercel](https://vercel.com/new). The defaults work (framework: Vite).
2. In the Vercel project, open **Settings → Domains** and add `tenerifedetailing.com` and `www.tenerifedetailing.com`.
3. At your domain registrar, set the DNS records that Vercel shows you
   (usually an `A` record to `76.76.21.21` and a `CNAME` for `www` to `cname.vercel-dns.com`).
4. Wait a few minutes for HTTPS to switch on.

## Languages

The visitor's language is picked automatically from the browser, can be switched in the menu,
and can be forced with a link: `?lang=es`, `?lang=en`, `?lang=de`, `?lang=ru`.
