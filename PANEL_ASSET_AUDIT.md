# SLR Solar — product asset replacement and QA

## Asset source and model
The reference file is unchanged (SHA-256: 9fd627a7c07721a3c3a1caedcfc30b85ae479e090106cfcc14b1ba3de9b9057b).
A four-point projective correction mapped the front frame corners (330,94), (901,20), (901,1218), (330,1158) to the rectangular product face. The resulting 768×1613 WebP shows the photographed black cells, silver contact points, 6 columns, 11 rows above and 11 below the center split. No grid is generated or drawn on top of the reference. The 3D dimensions are from the already present product information (2382×1134×30 mm); rear is neutral/unbranded since no rear image was supplied.

## Location inventory
| Existing location | Updated implementation |
| --- | --- |
| Homepage hero house | Original house, transparency and positioning retained, two roof arrays composited from rectified reference |
| Home stats 3D | Shared solarPanel.js geometry replaces wrong 60-cell procedural mesh |
| Homepage product showcase and Products hero | Shared model replaces separate synthetic 132-cell model, reference fallback |
| Home/About property rooftop | Same installation photo with reference-derived roof array |
| Shared page banner | Reference face replaces 60-cell CSS illustration |
| Home automation artwork | Reference face replaces 36-cell CSS illustration |
| Home and Manufacturing process | Reference face replaces 48-cell CSS artwork, scan/floating animation kept |
| Blog cards | Reference face replaces generated cell grid |
| Shared contact/invite art | Reference face replaces generic CSS solar module |
| Product detail photo cards | Flat, angled and close-up imagery derived from uploaded reference, with responsive WebP variants |
| Reliability Gap article cover | Refactored original headline and factory background with uploaded reference |
| Stale design-only HTML and screenshots | Removed (not production routes; contained old visuals) |
| Factory manufacturing photographs and video | Retained unaltered as documentary records; real machinery, work-in-progress modules, inspection screens may depict original footage/products |
| Official datasheet and company PDFs | Retained unaltered |

## Performance and usability
- Shared geometry/material specification, one compressed photo-derived face, no synthetic instanced cell grid.
- Viewport-aware animation scheduling, lazy viewer initialization, capped pixel ratio and mobile antialiasing policy; texture, geometry, materials and listeners disposed on unmount.
- Pointer and keyboard rotation with unrestricted horizontal rotation; reduced-motion behavior; image fallback where WebGL cannot initialize.
- Hero asset converted to compressed transparent WebP; responsive product image variants, preserved lazy image loading.
- Removed obsolete mockups and README merge-conflict markers.
- Existing responsive styles/navigation/GSAP transitions retained.

## Confirmed tests
- npm ci successfully installed locked dependencies; npm run build succeeded (Vite 6.4.5).
- Chromium headless: 32 routes including 11 article routes, seven team profile routes and not-found; each at 1440×900, 768×1024 and 390×844 (96 route/viewport combinations). No observed page exceptions, HTTP 4xx/5xx responses, broken completed images, or document horizontal overflow in these smoke checks. Screenshots of homepage and products inspected on desktop/mobile.
- Mobile navigation, product specification tabs, all eight manufacturing stages and wraparound, required fields in both forms, and four regulatory tabs passed interaction checks without JS exceptions.
- Static literal local image/document/video/font paths checked for missing files; none found.
- The original reference was verified byte-for-byte.

## Limitations
- Native Safari, Firefox and Edge were unavailable; Chromium checks do not prove cross-browser compatibility. Real hardware FPS was not benchmarked. Route checks were smoke tests using reduced-motion; they do not exhaust every external URL, lazy-loaded asset, animation or device configuration.
- Contact/partner forms use the existing mailto flow; direct submission requires a separately supplied backend. External social sites and mail clients were not tested.
- Factory documentary media and formal PDFs contain original imagery and were preserved instead of altering records. If strict replacement inside recorded footage is required, provide updated factory footage/approved editable footage and official replacement documents.
- The rear and exact physical surface reflections cannot be validated from a front-only reference; the back is deliberately plain. Scene installation images are perspective composites, not new product photographs.
