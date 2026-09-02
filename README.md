# Aforo — carta digital

Sitio estático (HTML + CSS + JS, sin build) con la carta de Aforo, listo para
deployar en Vercel.

## Deploy en Vercel

1. Importar el repo en Vercel.
2. Framework preset: **Other**. Sin build command, output directory: la raíz.
3. Deploy. Cada push a la rama publica una versión nueva.

## Estructura

```
index.html                    portada (hero + secciones + WhatsApp, IG, mapa, reseñas)
mediodia.html                 menú del mediodía
cafeteria.html                café, panadería y desayunos
tapeo.html                    para compartir
bebidas.html                  selector de subsecciones de bebidas
bebidas-*.html                vermut y cervezas, cocteles, autor, vinos, destilados, sin alcohol
styles.css                    todos los estilos
assets/menu-data.js           ← TODA la carta (precios, descripciones, agotados)
assets/menu-renderer.js       arma las páginas a partir de esos datos
assets/reveal.js              anima tarjetas, categorías e ítems al entrar en pantalla
assets/brand/                 logo (versión blanca, oscura y el círculo original)
assets/portadas/              fotos del local
```

## Cómo editar la carta

Todo vive en `assets/menu-data.js`. Las páginas HTML son cascarones: el
contenido se dibuja desde ahí.

- **Cambiar un precio**: buscá el ítem y editá `price`. Es texto libre (`"$9.000"`).
- **Agregar un ítem**: sumá un objeto `{ name, description, price }` al grupo.
- **Marcar algo agotado**: `soldOut: true` en el ítem, la categoría o la página
  entera. Se muestra atenuado y con el cartel "Agotado".
- **Ítem sin precio** (por ejemplo los platos del menú del mediodía): `price: ""`.

Después: commit y push. Vercel republica solo.

## Datos de contacto

Están escritos en los HTML (WhatsApp, Instagram, Google Maps y el link de
reseñas de Google). Si cambia alguno, se reemplaza en todas las páginas.

Pendiente de completar con datos reales: **dirección exacta y horarios** del
local (hoy el footer dice "Córdoba, Argentina" y remite a WhatsApp, y el mapa
busca "Aforo Refugio, Córdoba").

## Más adelante: base de datos

El renderer ya está preparado para dejar de depender del archivo plano: cuando
exista un endpoint `/api/menu`, alcanza con definir `window.AFORO_API = true`
antes de cargar `menu-renderer.js`. Va a pedir los datos a la API y usar
`menu-data.js` solo como respaldo si la API falla.
