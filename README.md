# SIMULYTE website

Marketing website for SIMULYTE, structural simulation software built in Nepal. It presents the platform, shows live finite element results in the browser, and takes contact and demo requests.

The analysis software itself lives in a separate repo (`simulyte-app`, .NET).

## Stack

- **Next.js 16** (App Router, Turbopack, Cache Components) with **React 19** and **TypeScript**
- **Tailwind CSS v4**: theme tokens and utilities are in `src/app/globals.css`
- **three.js** with React Three Fiber and Drei: live 3D result views
- **lucide-react** icons, **Inter** and **Geist Mono** fonts via `next/font`

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run lint     # ESLint
npm run build    # production build (also type-checks)
npm run start    # serve the production build
```

## Pages

| Route | Content |
|---|---|
| `/` | Home: hero video, workflow, verification, industries, articles, FAQ |
| `/products` | Platform capabilities, live screens, specifications, roadmap |
| `/solutions` | Structural, seismic, material, comparison, research use cases |
| `/industries` | What the platform supports today, by field |
| `/technology` | Solver pipeline, interactive cantilever check, R&D direction |
| `/pricing` | Sample plans and comparison table |
| `/resources`, `/resources/[slug]` | Knowledge center and articles |
| `/about`, `/contact` | Company and contact/demo forms |
| `/privacy`, `/terms`, `/cookies` | Legal pages |

## Project layout

```
public/
  images/home/      still renders used on the home page
  videos/           hero-model.mp4 and its poster
src/
  app/              routes, layout, globals.css, API route, sitemap, robots, OG image
  components/       shared UI (Header, Footer, PageHero, CtaPanel, ButtonLink, ResultViewer, ...)
  config/           site details (name, email, phone, social) and navigation
  content/          page text and data (edit copy here, not in the pages)
  lib/              solver and helpers (fem, building, plate, seismic, meshes, colormap, ui classes)
```

## Editing content

- **Text and data** for each page are in `src/content/*.ts`.
- **Company details** (name, email, phone, address, social links) are in `src/config/site.ts`.
- **Navigation** is in `src/config/nav.ts`.
- **Colours and shared styles** are the `--color-*` tokens and utilities in `src/app/globals.css`, plus the class strings in `src/lib/ui.ts`.

## Live results

The 3D views and numbers come from a small finite element solver in `src/lib` that runs in the visitor's browser (frame elements, Navier plate series, Newmark time history). Results are computed once and shared through `src/lib/results.ts`. Deformations in the views are exaggerated; true values are shown in the panels.

## Hero video

`public/videos/hero-model.mp4` (1920 × 1320, 25 s loop) shows a four-storey house being set out, framed, loaded and checked under an earthquake. The numbers in it are illustrative. It plays muted, only while on screen, and stays paused for visitors who prefer reduced motion.

## Animations

Sections fade up as they scroll into view using CSS scroll-driven animations (`animation-timeline: view()` in `globals.css`). No JavaScript is involved; browsers without support simply show the content.

## Contact form

`POST /api/contact` validates the form (`src/lib/forms.ts`) and returns a reference number. **It does not deliver messages yet**: connect an email service or your backend at the `TODO` in `src/app/api/contact/route.ts` before going live.

## Before launch

- Replace the placeholder domain, email and phone in `src/config/site.ts`.
- Connect the contact form delivery.
- Pricing on `/pricing` is sample pricing for the prototype.
- Legal pages contain sample text and need review.