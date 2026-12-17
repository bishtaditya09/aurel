# AUREL — Luxury Interior Design & Architecture Studio

> **Spaces with intention.**  
> An editorial architectural and luxury interior design studio concept built with React, Vite, Tailwind CSS, and Framer Motion.

## Overview

AUREL is an independent design and frontend showcase created to demonstrate editorial art direction, restrained motion choreography, responsive architecture, and production engineering for high-end residential and commercial studios.

### Key Highlights

- **Editorial Design System:** Warm ivory (`#F4F0E8`), honed stone (`#D5C8B6`), taupe (`#A38D73`), deep umber (`#282820`), and muted olive (`#777D65`) paired with **Cormorant Garamond** and **Manrope**.
- **Cohesive Local Photography:** Optimised WebP architectural and interior photography bundled locally with lazy loading below the fold, plus a dedicated `1200×630` Open Graph sharing image (`public/og-image.jpg`).
- **Purposeful Motion & Accessibility:** Masked image reveals, staggered editorial entrances, subtle scroll parallax, crossfading service previews, route-level code splitting, mobile/tablet drawer focus trapping with focus restoration, and full `prefers-reduced-motion` support.
- **Complete Multi-Page Architecture:**
  - `/` — Editorial Homepage (Hero, Studio Intro, Selected Works, Services, Design Process, Design Philosophy, Consultation Form, Footer)
  - `/studio` — Studio Ethos & Material Library
  - `/projects` — Portfolio Index with category filtering (`All`, `Residential`, `Commercial`)
  - `/projects/:slug` — Individual Concept Study pages (*The Still House*, *Casa Forma*, *The Olive Residence*, *Atelier No. 08*)
  - `/services` — Expanded Services & Deliverables
  - `/contact` — Dedicated Consultation Page
  - `*` — Custom 404 Page
- **Consultation Enquiry Flow:** Accessible client-side validation, Web3Forms JSON API integration with `botcheck` spam protection, loading states, and graceful error handling.

---

## Tech Stack

- **Framework:** React 19 + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Motion:** Framer Motion
- **Routing:** React Router v7 (with `React.lazy` route-level splitting for secondary pages)
- **Icons:** Lucide React

---

## Local Setup

### Prerequisites

- Node.js `>= 18`
- npm `>= 9`

### Installation & Development

```bash
# Clone the repository and enter the project directory
git clone <your-repository-url>
cd aurel

# Configure environment variables
cp .env.example .env
# Set VITE_WEB3FORMS_ACCESS_KEY in .env

# Install dependencies
npm install

# Start the local development server
npm run dev
```

### Production Build & Preview

```bash
# Create an optimised production build in dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Project Structure

```text
aurel/
├── .env.example                      # Environment variable template (VITE_WEB3FORMS_ACCESS_KEY)
├── .gitignore
├── index.html                        # Document metadata, Open Graph/Twitter tags, fonts & favicon
├── package.json
├── vercel.json                       # SPA fallback rewrites for Vercel
├── vite.config.js
├── public/
│   └── og-image.jpg                  # Optimised 1200x630 Open Graph sharing image
└── src/
    ├── App.jsx                       # Lazy routes, MotionConfig & page transitions
    ├── index.css                     # Tailwind v4 theme tokens & base typography
    ├── main.jsx
    ├── assets/images/                # Optimised local WebP editorial photography
    ├── components/
    │   ├── ConsultationForm.jsx      # Accessible validation, Web3Forms submission & botcheck
    │   ├── Footer.jsx                # Editorial footer with back-to-top action
    │   ├── MotionPrimitives.jsx      # EditorialReveal, HairlineRule, MaskedImage, ParallaxBackdrop
    │   ├── Navbar.jsx                # Scroll-aware header & focus-trapped mobile/tablet drawer
    │   ├── ProcessSection.jsx        # Responsive 4-stage methodology timeline
    │   ├── ProjectsGallery.jsx       # Asymmetric editorial portfolio layout
    │   ├── ScrollToTop.jsx
    │   └── ServicesSection.jsx       # Numbered accordion & image transition preview
    ├── data/
    │   └── studioData.js             # Projects, services, process & media imports
    ├── pages/
    │   ├── ContactPage.jsx
    │   ├── HomePage.jsx
    │   ├── NotFoundPage.jsx
    │   ├── ProjectDetailPage.jsx
    │   ├── ProjectsPage.jsx
    │   ├── ServicesPage.jsx
    │   └── StudioPage.jsx
    └── services/
        └── consultationService.js    # Web3Forms JSON POST submission service
```

---

## Imagery Origin & Commercial Usage

All architectural and interior images included in this repository were **bespoke-generated specifically for the AUREL portfolio concept** using Google Gemini image generation (`gemini-nano-banana-3`), then locally resized and compressed to WebP (and JPEG for `public/og-image.jpg`) with zero external stock hotlinks or watermarks.

| Asset File | Role / Placement | Origin | Commercial Usage Notes |
| --- | --- | --- | --- |
| `src/assets/images/luxury_living_room_hero_1797429901973.webp` | Homepage Hero | Bespoke AI-generated editorial artwork | Original project asset; no third-party stock license or attribution required |
| `public/og-image.jpg` | Open Graph / Social Share (`1200×630`) | Derived from `luxury_living_room_hero_1797429901973.webp` | Original project asset; safe for portfolio & commercial showcase |
| `src/assets/images/editorial_architectural_still_life_1797429900349.webp` | Studio Intro & Studio Page | Bespoke AI-generated editorial artwork | Original project asset; no third-party stock license required |
| `src/assets/images/the_still_house_interior_1797429925573.webp` | *The Still House* Primary | Bespoke AI-generated editorial artwork | Original project asset; no third-party stock license required |
| `src/assets/images/the_still_house_bedroom_sanctuary_1797429938587.webp` | *The Still House* Detail & Residential Service | Bespoke AI-generated editorial artwork | Original project asset; no third-party stock license required |
| `src/assets/images/casa_forma_interior_gallery_1797429939689.webp` | *Casa Forma* Primary | Bespoke AI-generated editorial artwork | Original project asset; no third-party stock license required |
| `src/assets/images/casa_forma_luxury_kitchen_1797429938080.webp` | *Casa Forma* Detail | Bespoke AI-generated editorial artwork | Original project asset; no third-party stock license required |
| `src/assets/images/olive_residence_dining_room_1797429922438.webp` | *The Olive Residence* Primary | Bespoke AI-generated editorial artwork | Original project asset; no third-party stock license required |
| `src/assets/images/olive_residence_bathroom_1797429940157.webp` | *The Olive Residence* Detail | Bespoke AI-generated editorial artwork | Original project asset; no third-party stock license required |
| `src/assets/images/atelier_no_08_interior_1797429921126.webp` | *Atelier No. 08* Primary | Bespoke AI-generated editorial artwork | Original project asset; no third-party stock license required |
| `src/assets/images/atelier_consultation_salon_1797429938030.webp` | *Atelier No. 08* Detail & Commercial Service | Bespoke AI-generated editorial artwork | Original project asset; no third-party stock license required |
| `src/assets/images/services_interior_styling_1797429924057.webp` | *Interior Styling* Service | Bespoke AI-generated editorial artwork | Original project asset; no third-party stock license required |
| `src/assets/images/design_philosophy_colonnade_1797429924444.webp` | Design Philosophy Section | Bespoke AI-generated editorial artwork | Original project asset; no third-party stock license required |

> **Client Handover Note:** When adapting this project for a real architectural or interior design firm, replace these concept studies with the client's own photographed commissions before launch. All imagery should continue to be accurately attributed and never misrepresented as built projects by a real studio.

---

## Environment Variables & Web3Forms Setup

Enquiries submitted through `src/components/ConsultationForm.jsx` are sent asynchronously as JSON (`Accept: application/json`) via `src/services/consultationService.js` to `https://api.web3forms.com/submit` using the public access key configured in `VITE_WEB3FORMS_ACCESS_KEY` (with `botcheck` spam protection).

1. Copy `.env.example` to `.env` for local development:
   ```bash
   cp .env.example .env
   ```
2. Set `VITE_WEB3FORMS_ACCESS_KEY` to your Web3Forms public access key (never commit `.env`).
3. In Vercel project settings (**Settings → Environment Variables**), add `VITE_WEB3FORMS_ACCESS_KEY` before deploying.

---

## Deploying to Vercel (Free Tier)

`vercel.json` is pre-configured to rewrite all client-side routes to `index.html`.

### Option 1 — GitHub + Vercel Dashboard (Zero Cost)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Add `VITE_WEB3FORMS_ACCESS_KEY` under **Environment Variables**.
4. Vercel automatically detects Vite (`Build Command: npm run build`, `Output Directory: dist`).
5. Click **Deploy**.

### Option 2 — Vercel CLI

```bash
npm i -g vercel
vercel
```

---

## Concept Notice

- **Fictional Studio Concept:** AUREL and the four featured concept studies (*The Still House*, *Casa Forma*, *The Olive Residence*, *Atelier No. 08*) are original fictional portfolio concepts; no business addresses, awards, social handles, or client testimonials are fabricated.
- **Enquiry Delivery:** Consultation enquiries are delivered via Web3Forms to the website creator (`aurel.queries@gmail.com`).
