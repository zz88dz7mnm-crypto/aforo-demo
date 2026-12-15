# Digital menu — US sample

Static site (HTML + CSS + JS, no build step): Aforo's digital menu in English
with US pricing, to show prospects as a model. WhatsApp (0000000), Instagram,
Google Maps, the review button and the address are placeholders that point to
no real account, number or location.

## Run it locally (menu + admin panel)

```bash
node server.js
```

Open http://localhost:3000 for the menu and http://localhost:3000/admin.html
for the admin panel (user `aforo`, password `admin`). Without a `.env`, data is
kept in `.local-data/db.json`.

## Admin panel online (Supabase + Vercel)

1. In Supabase → SQL Editor, run `supabase-setup.sql`.
2. Copy `.env.example` to `.env` with `SUPABASE_URL` and `SUPABASE_SERVICE_KEY`,
   then `npm install` and `npm run seed` (creates user `aforo` / `admin`).
3. In Vercel → Environment Variables, add the same two variables and redeploy.

Without those variables the public menu still works (it falls back to
`assets/menu-data.js`), but the admin panel cannot sign in.

## Deploy on Vercel

Framework preset **Other**, no build command, output directory = repo root.
`README.md` and `presentacion-cliente.txt` are excluded via `.vercelignore`.

## Structure

```
index.html                 home (hero, sections, WhatsApp, Instagram, sample map, reviews)
lunch.html                 lunch special
cafe.html                  coffee, bakery and breakfast
tapas.html                 plates to share
drinks.html                drinks section picker
drinks-*.html              vermouth & beer, cocktails, signature, wine, spirits, zero proof
styles.css                 all styles
assets/menu-data.js        ← the whole menu (prices, descriptions, sold out)
assets/menu-renderer.js    renders pages from that data
assets/reveal.js           reveal-on-scroll animation
assets/brand/              logo
assets/portadas/           photos
```

## Editing the menu

Everything lives in `assets/menu-data.js`:

- **Price**: edit `price` (free text, e.g. `"$9"`).
- **Add an item**: add `{ name, description, price }` to a group.
- **Sold out**: `soldOut: true` on an item, category or whole page.
- **No price** (e.g. dishes included in the lunch special): `price: ""`.
