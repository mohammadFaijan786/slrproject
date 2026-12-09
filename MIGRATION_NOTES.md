# SLR Solar website migration
The current React/Vite website now contains local copies of the 11 published articles, seven leadership profiles, three PDF documents and the factory video (720p H.264, original duration and audio preserved). Public paths from the former website are retained where applicable. The REI Expo page is preserved as historical information rather than accepting bookings for a past event.

## Run
```sh
npm ci
npm run dev
npm run build
```
Deploy the contents of `dist/` using your preferred static hosting with SPA fallback. The included configuration covers common hosts. The source package also includes the built site for deployment as provided.

## Before switching off the old site
- Deploy the new website, check direct article and leadership profile URLs, PDF downloads, factory video playback, navigation and mobile layout.
- Point the website domain to the new hosting and verify HTTPS. Keep the domain registration and email/MX settings active if using the existing company email address.
- Only after the new site is live and verified, unpublish or cancel the old Framer website. No change to the old hosting has been made by this project.
- The enquiry forms use mailto links, as in the previous project. Connect a form backend if you need direct website submissions.
- Independent external links (social networks, BIS, research sources) remain intentionally available; they do not need the old hosting. No client names or missing CSR committee/project details were invented.
- Existing Home/About wording and site design are retained. Long-form archived articles keep their original published technical commentary; product specifications should be checked against the current datasheet.
