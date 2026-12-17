# SLR Solar — UI and QA update

## Source changes
- Existing React/Vite project retained, including original routes, content, forms, 3D and GSAP interactions.
- Header mark and tagline are cropped losslessly from the supplied logo artwork and displayed at independent aspect-correct sizes. One-time CSS slide-in and logo pop respect reduced-motion settings.
- Products: three real module photos. Manufacturing: seven original photos across production, line automation and inspection. Near-duplicate shots were omitted. Responsive WebP variants are lazy-loaded.
- Bundled the existing font families locally with OFL licenses, corrected fixed-header clearance and small-screen footer and article table sizing.
- Vite vendor chunking removes the previous large-chunk warning. React Router future options remove the two migration warnings.
- Freshly built deployment files are included in dist. Earlier design preview HTML/PNG files are unchanged historical references, not the final UI.

## Test scope
- Production build: successful.
- Chromium browser: all 31 concrete routes at 1440×900, 768×1024 and 390×844; 13 main routes at 320×720. 106 page/viewport combinations.
- Checked rendered page headings, viewport overflow, visible text/control bounds, image decoding and browser console errors. 103 combinations passed directly; three factory-video navigations had requests canceled by the rapid page sweep. Separate focused video test returned readyState 4, no media error and the full 184-second duration.
- Desktop primary navigation and current-page state, product specifications anchor and four tabs; mobile menu open/close, Escape and route selection; manufacturing previous/next stages; regulatory tabs; required field validation for contact and partner forms; 404 route.
- Three PDF assets and factory MP4 returned HTTP 200 with appropriate MIME types.
- The existing mailto forms retain their behavior: no real email was sent. External social, profile and regulatory links were not live-verified against third-party services.
- Tests used headless Chromium with software WebGL. Physical devices, Safari/Firefox, real mail client and external production hosting were not tested.
- Source + fresh dist included; npm dependencies are excluded as they are platform-specific. Use npm ci to install dependencies, npm run dev to work locally, npm run build to regenerate dist, or npm run preview to preview the production build.

