<<<<<<< HEAD
# SLR Solar — Creative 3D Redesign V2

A refreshed, consistent design system for the **entire SLR Solar React website**. The original approved Hero and animated SolarStats are not altered.

## Design direction

- **Brand palette:** Navy `#0B2148`, solar green `#287755`, mint `#E9FAF4`, white `#FFFFFF`. All redesigned sections use these tones, with no unrelated accent colors.
- **About:** Asymmetric editorial image, technical targeting overlay, floating capacity data plate and softly moving photography.
- **Products:** Existing interactive Three.js black solar module, animated orbital framing and cohesive navy-green showroom layout.
- **Manufacturing:** Solar-module assembly illustration, scanning beams and a **selectable 8-step process** with active stage display.
- **Why SLR:** Three individualized 3D-inspired cards for Sustainability, Longevity and Reliability, each with animated orbit geometry.
- **Blog:** Unique geometric solar-panel editorial graphics, 3D hover motion and preserved article links/titles.
- **About page extras:** Mission/vision asymmetric showcase, compliance and leadership sections with visual depth.
- **Team:** Individualized monogram/orbit cards (do not substitute made-up headshots).
- **Contact:** Technical orbital graphic, redesigned form layout; **Submit** still launches the email client rather than claiming to send to a backend.
- **Footer, banners and navigation:** Matching visual design, page-specific banners, responsive menu, on-scroll progress indicator.

## Existing approved files — preserved exactly

The following files are byte-for-byte unchanged from the previous supplied package:

- `src/pages/Home.jsx` — approved hero section and CTA links
- `src/pages/Home.css` — existing Hero appearance
- `src/components/SolarStats.jsx` — Three.js stats section
- `src/components/SolarStats.css` — stats design

New home-page content still renders **after** the approved `<Home />` through `<HomeExtras />` in `src/App.jsx`.

All prior CTA labels and destinations remain intact. Content, product specifications, existing article titles and team listing have not been intentionally rewritten.

## Install and run

```bash
npm install
npm run dev
```

Open the local Vite address shown in terminal (usually `http://localhost:5173`).

```bash
npm run build
npm run preview
```

Requires Node.js LTS and the dependencies in `package.json` (`react`, `react-router-dom`, `gsap`, `three`, `lucide-react`, `vite`).

## How the styling works

`src/site.css` is the original redesign CSS. `src/creative.css` is a new V2 style layer imported **after** it in `src/main.jsx`. All creative additions use `.neo-*` class names; no `.slr-hero` or `.slr-stats` selectors are overridden. New JSX visuals and interactive manufacturing flow live in `src/pages/SitePages.jsx`.

### Files updated in V2

- `src/pages/SitePages.jsx`
- `src/components/ScrollMotion.jsx`
- `src/components/SiteHeader.jsx`
- `src/main.jsx`
- `src/creative.css` **(new)**

The separate `design-preview.html` is a *static visual sampler* of selected redesigned sections, with screenshot images supplied for quick review. It is **not** the actual running React website.

## Validation status

- JSX/JS parsing: **passed** using locally available TypeScript parser.
- All CSS files: **parsed successfully** using PostCSS.
- Desktop and mobile **static section previews rendered** in Chromium.
- A full Vite build could **not** be verified in this environment because npm registry download failed (network DNS `EAI_AGAIN`). Please run `npm install && npm run build` in your development environment before deploying.

## Deployment notes

- This ZIP is an editable source project; it does not change the public slrsolar.in site.
- The current `public/images/` assets include generated illustrative imagery. For launch, confirm official SLR logo and approved photographs, and use the real datasheet/product reference when exact module appearance matters.
- Blog index links currently point to the existing live articles. Before migrating the live site to this single-page app, export/migrate the complete articles or preserve old blog URLs and server routes.
- The contact form uses `mailto:`; an actual direct online submission needs a backend or CRM integration.
- Responsive layouts, reduced-motion support, and lazy-loading were considered; test real phones and keyboard navigation during integration.

---

## Manufacturing Process Update V3 (7 Nov 2026)

The former 8 plain squares in the Manufacturing flow have been replaced by an interactive process experience in both **Home** and **Manufacturing** views.

### Updated files

- `src/pages/SitePages.jsx` — The `FlowSteps()` function was replaced, using the complete user-supplied source file as the starting point. Includes the original eight titles, new stage descriptions, per-stage icons, Next/Previous buttons and a CSS 3D-style solar panel visualization.
- `src/creative.css` — Appended `slr-flow-*` styling, including navy/green brand palette, interactive cards, progress animation and responsive layouts.

**Do not replace** `src/pages/Home.jsx`, `src/pages/Home.css`, `src/components/SolarStats.jsx`, or `src/components/SolarStats.css` when installing only this process update. They have not been changed in the complete package.

### Where the old section was

`src/pages/SitePages.jsx`, inside `function FlowSteps()`. It is rendered twice in the original site:

- Home: `HomeExtras` → `neo-manufacturing` → `<FlowSteps />`
- Manufacturing page: `ManufacturingPage` → `QUALITY CONTROL FLOW` → `<FlowSteps />`

### How to install in an existing project

Copy **both** modified files to the corresponding locations in your existing V2 project and overwrite them. No new packages are needed beyond the ones in the existing `package.json`.

### Preview

- `manufacturing-process-preview.html` — self-contained interactive visual preview of the new section (sample icons in the preview; React uses lucide icons).
- `manufacturing-process-desktop.png` and `manufacturing-process-mobile.png` — QA screenshots of that standalone preview.

### Validation

- TypeScript JSX syntax parser: zero parse diagnostics.
- CSS parser: zero top-level syntax errors.
- Standalone preview checked in Chromium at desktop and mobile widths; clicking Flash Test updates the stage content.
- Full Vite npm build not run in this environment because project dependencies are not available locally.
=======
# slrproject
This is Slr website
>>>>>>> d25929a8061944b2334db7fe2a12516b6f182ee2
