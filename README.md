# SLR Solar — Reference-based 3D website
Existing SLR Solar React/Vite website with the KiranVolt module artwork updated from the supplied reference. The site's branding, navigation, copy, information architecture and GSAP presentation remain in place.

## Run locally
Use Node.js 20.19+ or 22.12+ (Node 24 was used for this update).
```sh
npm ci
npm run dev
```

## Production
```sh
npm run build
npm run preview
```
Deploy the generated `dist/` directory. SPA routing configurations for Vercel, Netlify and Apache remain included.

## Product asset
- `public/images/panel/slr-reference.webp` is a byte-identical copy of the uploaded image.
- `public/images/panel/slr-front.webp` is the projective correction of the reference face, retaining the original 6 × 22 grid (132 half-cut cells), separation, interconnections and frame.
- `src/components/solarPanel.js` is the common Three.js model factory and disposal helper. Product dimensions follow the existing datasheet values in the project: 1134 × 2382 × 30 mm. The unshown rear uses a neutral unbranded surface, not an invented product image.
- `src/polish.css` applies the same texture to decorative illustrations.
- See `PANEL_ASSET_AUDIT.md` for the complete change inventory, test summary and limitations.

The original factory documentary photographs, video and official PDFs are preserved as records. Contact and partner forms retain their original mailto behavior; a live backend was not included with the input project.
