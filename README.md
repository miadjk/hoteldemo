# Cho Hotel & Resort

Static concept website for a fictional resort in Mati City, Davao Oriental. Next.js (App Router), TypeScript, Tailwind CSS.

```bash
npm install
npm run dev      # local preview at http://localhost:3000
npm run build    # static site in /out, ready for any static host
```

- **Content:** `/data` holds rooms, rates, dining, activities, events, attractions, FAQs, map pins and contact details.
- **Contact details:** placeholders in `data/site.ts`. Replace the phone, email and Messenger links there.
- **Before deploying:** set `NEXT_PUBLIC_SITE_URL` to the live address so link previews use the right URLs.
- **Colors and type:** theme tokens in `app/globals.css`.
- **Photos:** `public/images/CREDITS.md`. `scripts/fetch-photos.mjs` downloads and compresses them again.
- **Facts about Mati:** `data/SOURCES.md`.
