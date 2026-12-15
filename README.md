# Digital menu — US sample

Static site (HTML + CSS + JS, no build step): a sample digital menu for a
café & bar, in English with US pricing. Brand ("Juniper"), WhatsApp number
(0000000), Instagram handle, address and map are placeholders, so it can be
shown to prospects as a model.

## Deploy on Vercel

Framework preset **Other**, no build command, output directory = repo root.
`README.md` and `presentacion-cliente.txt` are excluded via `.vercelignore`.

## Structure

```
index.html                 home (hero, sections, WhatsApp, Instagram, sample map, reviews)
lunch.html                 lunch special
cafe.html                  coffee, bakery and breakfast
small-plates.html          plates to share
drinks.html                drinks section picker
drinks-*.html              beer & aperitifs, cocktails, signature, wine, spirits, zero proof
styles.css                 all styles
assets/menu-data.js        ← the whole menu (prices, descriptions, sold out)
assets/menu-renderer.js    renders pages from that data
assets/reveal.js           reveal-on-scroll animation
assets/brand/              placeholder logo mark (SVG)
assets/art/                hero and strip illustrations (SVG)
```

## Editing the menu

Everything lives in `assets/menu-data.js`:

- **Price**: edit `price` (free text, e.g. `"$9"`).
- **Add an item**: add `{ name, description, price }` to a group.
- **Sold out**: `soldOut: true` on an item, category or whole page.
- **No price** (e.g. dishes included in the lunch special): `price: ""`.
