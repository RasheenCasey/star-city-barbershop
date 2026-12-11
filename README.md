# Star City Barbershop

A polished, responsive barbershop website concept built as a **fictional portfolio demonstration** for a web development portfolio. Star City, its team, services, prices, and contact details are not a real business. Appointment and contact forms validate in the browser only; they do not submit, save, or transmit information.

## Technologies Used

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- React Router
- Lucide React
- HTML5 and modern CSS

## Features

- Six React Router pages: Home, Services, Our Barbers, Gallery, Appointments, and Contact.
- Premium charcoal, gold, cream, and white visual system.
- Responsive desktop, tablet, and 320px mobile layouts.
- Reusable navigation, footer, hero, service and barber cards, gallery, appointment form, and call-to-action components.
- Responsive layouts, keyboard-visible focus states, semantic page structure, reduced-motion support, and labeled form controls.
- Interactive gallery category filtering.
- Client-side appointment and contact form validation with clearly labeled demo confirmations.
- Tailwind CSS 4 configured through the Vite plugin, with project-specific design tokens and styling.
- Per-page titles and descriptions, plus Open Graph metadata.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Customize

- **Brand, colors, and responsive styling:** edit `src/index.css`. The Tailwind theme tokens are in the `@theme` block near the top.
- **Services and sample prices:** edit the `services` array in `src/data/siteData.ts`.
- **Fictional barber profiles:** edit the `barbers` array in `src/data/siteData.ts`.
- **Gallery categories and image placeholders:** edit the `galleryImages` array in `src/data/siteData.ts`; replace each image URL and alt text with approved assets.
- **Page copy and sections:** edit the matching files under `src/pages/`.
- **Navigation and shared layout:** edit components under `src/components/`.

The `.example` email address and all displayed business details are placeholders. Keep demo disclosures visible unless this project is intentionally connected to a real business, real contact channels, and a secure appointment backend.

## Portfolio Screenshots

The `screenshots/` directory contains visual previews captured from the running site:

- `homepage.png`
- `services.png`
- `gallery.png`
- `appointments.png`
- `mobile-layout.png`
