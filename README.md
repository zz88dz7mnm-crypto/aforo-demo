# Carta digital de Aforo — demo

Sitio estático (HTML + CSS + JS, sin compilación): la carta digital de Aforo en
español, con precios de ejemplo en dólares, para mostrar como modelo a posibles
clientes. El WhatsApp (0000000), Instagram, Google Maps, el botón de reseñas y
la dirección son de ejemplo: no apuntan a ninguna cuenta, número ni lugar real.

## Usarla en tu computadora (carta + panel)

```bash
node server.js
```

Abrí http://localhost:3000 para ver la carta y http://localhost:3000/admin.html
para el panel (usuario `aforo`, contraseña `admin`). Sin un `.env`, los datos
se guardan en `.local-data/db.json`.

## Panel de administración online (Supabase + Vercel)

1. En Supabase → SQL Editor, ejecutá `supabase-setup.sql`.
2. Copiá `.env.example` como `.env` con `SUPABASE_URL` y `SUPABASE_SERVICE_KEY`,
   y después corré `npm install` y `npm run seed` (crea el usuario `aforo` / `admin`).
3. En Vercel → Environment Variables, agregá las mismas dos variables y volvé a publicar.

Sin esas variables la carta pública funciona igual (usa `assets/menu-data.js`),
pero no se puede ingresar al panel.

## Publicar en Vercel

Framework preset **Other**, sin build command, output directory = raíz del repo.
`README.md` y `presentacion-cliente.txt` están excluidos en `.vercelignore`.

## Estructura

```
index.html                 portada (hero, secciones, WhatsApp, Instagram, mapa de ejemplo, reseñas)
lunch.html                 mediodía
cafe.html                  cafetería, panadería y desayunos
tapas.html                 tapeo para compartir
drinks.html                selector de bebidas
drinks-*.html              vermut y cervezas, cócteles, de autor, vinos, destilados, sin alcohol
styles.css                 todos los estilos
assets/menu-data.js        ← toda la carta (precios, descripciones, agotados)
assets/menu-renderer.js    arma las páginas con esos datos
assets/reveal.js           animación de aparición al deslizar
assets/brand/              logo
assets/portadas/           fotos
```

## Editar la carta

Todo está en `assets/menu-data.js`:

- **Precio**: editá `price` (texto libre, por ejemplo `"$9"`).
- **Agregar un producto**: sumá `{ name, description, price }` a un grupo.
- **Agotado**: `soldOut: true` en un producto, una categoría o una página entera.
- **Sin precio** (por ejemplo, los platos del menú del mediodía): `price: ""`.
