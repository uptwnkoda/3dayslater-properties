# 3 Days Later Properties

Marketing website for **3 Days Later Properties, LLC** — a Lehigh Valley, PA real estate investment company that buys distressed and pre-foreclosure homes.

## Tech Stack

- **Vite 7** + React 19 + TypeScript 5.9
- **Tailwind CSS v4** (via `@tailwindcss/vite` plugin)
- React Router DOM v7 (SPA routing)
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/     # Navbar, Footer, Layout wrapper, StickyCallBar
│   ├── sections/   # Hero, TrustStrip, HowItWorks, Situations, Testimonials, FAQ
│   ├── seo/        # SchemaMarkup (JSON-LD), GTMPlaceholder
│   └── ui/         # LeadForm, CTASection
├── config/
│   ├── site.ts     # Business info, phone, email, service areas
│   └── navigation.ts
├── pages/          # Home, SellYourHouse, AvoidForeclosure, About, Contact
├── types/          # TypeScript interfaces
├── App.tsx         # Router setup
├── main.tsx        # Entry point
└── index.css       # Tailwind theme (dark + gold palette)
```

## Configuration

### Business Info

Edit `src/config/site.ts` to update:
- Phone number, email, address
- Business hours
- Service areas list
- Social media links
- Legal disclaimer text

### Google Tag Manager

1. Replace `GTM-XXXXXXX` in `src/config/site.ts` with your actual GTM ID
2. Uncomment the noscript iframe in `index.html`

### Lead Form

The form in `src/components/ui/LeadForm.tsx` currently logs to console. Connect it to your form handler:
- Formspree, Netlify Forms, or a custom API endpoint
- Look for the `// TODO: Connect to form handler` comment

### Favicon

Replace `public/favicon.svg` with your actual favicon/logo.

## Pages

| Route | Page | Purpose |
|-------|------|---------|
| `/` | Home | Main landing page with all sections |
| `/sell-your-house` | Sell Your House Fast | Benefits, comparison table, lead form |
| `/avoid-foreclosure` | Avoid Foreclosure | Timeline, checklist, legal disclaimers |
| `/about` | About | Company story, values, direct buyer statement |
| `/contact` | Contact | Phone, email, hours, service area, form |

## SEO

- JSON-LD schema markup (LocalBusiness + FAQPage) auto-injected
- Meta description and title set in `index.html`
- Each page has semantic HTML (headings, landmarks, ARIA)
- GTM/GA4 event tracking wired up (`trackEvent()` calls on CTA clicks and form submissions)

## Deployment

Build outputs to `dist/`. Deploy to any static host:
- Netlify, Vercel, Cloudflare Pages, etc.
- Ensure SPA fallback is configured (redirect all routes to `index.html`)
