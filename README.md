# Catalyst Global Foundation — CGF

A 5-page NGO website built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**. The design replicates the layout language of a modern Bangladeshi NGO site — teal/navy palette, pill buttons, rounded cards, and full-bleed impact banners — rebranded for Catalyst Global Foundation.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero slider, donation widget, focus grid, projects, field stories |
| `/focus/education` | Education Program |
| `/focus/youth` | Youth Skill Development |
| `/focus/food` | One Meal, One Hope |
| `/focus/emergency-flood-relief` | Emergency Flood Relief |

Per spec, **"Focus" is the only live item in the navbar** (hover or click it for the dropdown). About Us, Projects, Social Heroes, Join Us, and Updates are intentionally inert placeholders.

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production build:

```bash
npm run build
npm start
```

## Where to put your logo

Replace the file at:

```
public/logo.png
```

Any square image works best (the navbar renders it at 48×48 in a circle). The current file is the provided CGF logo. **Note:** it was supplied as a JPEG — browsers render it fine, but for crispness on a white/dark background, export a true PNG with transparency and drop it in at the same path.

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout: fonts, Navbar, Footer
│   ├── page.tsx                # Home page
│   ├── globals.css             # Tailwind v4 theme tokens (brand palette)
│   └── focus/[slug]/page.tsx   # The four focus pages (statically generated)
├── components/
│   ├── Navbar.tsx              # Sticky nav + Focus dropdown + mobile menu
│   ├── Footer.tsx
│   ├── HeroSlider.tsx          # Auto-advancing cross-fade hero
│   ├── DonationWidget.tsx      # Preset ৳ amounts, frequency, cause select
│   ├── FocusCard.tsx / ProjectCard.tsx / StoryCard.tsx
│   ├── StatsBanner.tsx         # Teal impact-stats strip
│   ├── CtaBanner.tsx           # Bottom call-to-action block
│   ├── SectionHeading.tsx
│   └── Icon.tsx                # Shared inline SVG icon set
└── lib/
    ├── site.ts                 # Org constants + nav config
    ├── home.ts                 # Home page content (slides, cards, stories)
    └── focus.ts                # Typed content for all four focus pages
```

## Editing content

All copy, stats, and images live in `src/lib/*.ts` as typed data — no need to touch JSX to change text. Images are hot-linked from Unsplash (`images.unsplash.com` is allow-listed in `next.config.ts`); swap any `photo-…` ID in `src/lib/home.ts` / `src/lib/focus.ts` to change a photo.

## Notes

- The donation widget is UI-only — wire `DonationWidget.tsx`'s submit handler to your payment gateway (SSLCommerz, bKash, Stripe, …) when ready.
- Focus pages are fully data-driven: add an object to `focusPages` in `src/lib/focus.ts` and the route, metadata, and static params come along for free.
