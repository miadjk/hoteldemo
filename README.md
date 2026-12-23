# Cho Hotel & Resort

Static concept website for a fictional resort in Mati City, Davao Oriental. Next.js (App Router), TypeScript, Tailwind CSS.

```bash
npm install
npm run dev      # local preview at http://localhost:3000
npm run build    # static site in /out, ready for any static host
```

- **Content:** `/data` holds rooms, rates, dining, activities, events, attractions, FAQs, map pins and contact details.
- **Contact buttons:** every message, call and email button opens one demo popup (`components/DemoDialog.tsx`). Its text and links are in `data/site.ts`.
- **Before deploying:** set `NEXT_PUBLIC_SITE_URL` to the live address so link previews use the right URLs.
- **Colors and type:** theme tokens in `app/globals.css`.
- **Photos:** `public/images/CREDITS.md`. `scripts/fetch-photos.mjs` downloads and compresses them again.
- **Facts about Mati:** `data/SOURCES.md`.
