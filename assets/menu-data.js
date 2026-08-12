/**
 * Carta de Aforo.
 *
 * Esta es la fuente de datos de toda la carta. Por ahora es un archivo plano:
 * se edita aca y se publica con un commit. Mas adelante, cuando conectemos una
 * base de datos, el renderer va a pedir estos mismos datos a /api/menu y este
 * archivo va a quedar como respaldo si la API no responde.
 *
 * Como editar:
 *  - precio: texto libre, ej "$9.000". Dejalo en "" si el plato no lleva precio.
 *  - soldOut: true  -> muestra "Agotado" y apaga el item, la categoria o la seccion.
 */

window.DEFAULT_MENU_DATA = {
  // Tarjetas de la portada (index.html)
  cards: [
    {
      label: "Mediodía",
      caption: "Menú del día, ensaladas, woks y sorrentinos",
      href: "mediodia.html",
    },
    {
      label: "Cafetería",
      caption: "Café de especialidad, panadería y desayunos",
      href: "cafeteria.html",
    },
    {
      label: "Tapeo",
      caption: "Para compartir, a la tarde y a la noche",
      href: "tapeo.html",
    },
    {
      label: "Bebidas",
      caption: "Vermut, cocteles, vinos y sin alcohol",
      href: "bebidas.html",
    },
  ],

  // Tarjetas de la seccion bebidas (bebidas.html)
  beverageCards: [
    { label: "Vermut y cervezas", href: "bebidas-vermut-cervezas.html" },
    { label: "Cocteles", href: "bebidas-cocteles.html" },
    { label: "Cocteles de autor", href: "bebidas-autor.html" },
    { label: "Vinos", href: "bebidas-vinos.html" },
    { label: "Destilados", href: "bebidas-destilados.html" },
    { label: "Sin alcohol", href: "bebidas-sin-alcohol.html" },
  ],

  pages: {
    "mediodia.html": {
      eyebrow: "Carta",
      title: "Mediodía",
      note: "<strong>Menú del mediodía — $16.000.</strong> Plato a elección + limonada + café.",
      groups: [
        {
          label: "Ensaladas",
          categories: [
            {
              items: [
                {
                  name: "César",
                  description:
                    "Mix de hojas verdes, parmesano, dados de pollo, crutones y salsa césar de la casa.",
                  price: "",
                },
                {
                  name: "Aforo",
                  description:
                    "Mix de hojas verdes, peras caramelizadas, roquefort, dados de pollo, reducción de dijon con miel y tostón de pan de masa madre.",
                  price: "",
                },
              ],
            },
          ],
        },
        {
          label: "Woks",
          categories: [
            {
              items: [
                {
                  name: "Chow mein",
                  description:
                    "Base de fideos, pollo marinado en variedad de especias y verduras salteadas.",
                  price: "",
                },
                {
                  name: "Fan",
                  description:
                    "Base de arroz, pollo marinado en variedad de especias y verduras salteadas.",
                  price: "",
                },
              ],
            },
          ],
        },
        {
          label: "Sorrentinos",
          categories: [
            {
              items: [
                {
                  name: "Calabaza y mozzarella",
                  description: "Con bechamel y salsa huancaina (pimiento amarillo y parmesano).",
                  price: "",
                },
                {
                  name: "Jamón y mozzarella",
                  description: "Con bechamel y pesto verde (perejil y cilantro).",
                  price: "",
                },
                { name: "Ricotta y nuez", description: "", price: "" },
                {
                  name: "Vacío y provolone",
                  description: "Con bechamel y pesto rojo (tomate, pimiento rojo y cebolla).",
                  price: "",
                },
              ],
            },
          ],
        },
      ],
    },

    "cafeteria.html": {
      eyebrow: "Carta",
      title: "Cafetería",
      note: "Leche vegetal <strong>+$1.000</strong> en cualquier café.",
      groups: [
        {
          label: "Café",
          categories: [
            {
              items: [
                { name: "Espresso", price: "$4.000" },
                { name: "Americano", price: "$4.500" },
                { name: "Cortado", price: "$4.800" },
                { name: "Latte", price: "$4.600" },
                { name: "Latte XL 16oz", price: "$6.200" },
                { name: "Flat white", price: "$4.800" },
                { name: "Capuccino", price: "$5.000" },
                { name: "Submarino XL", price: "$6.500" },
                { name: "Iced latte", price: "$6.500" },
                { name: "Iced americano", price: "$5.500" },
                { name: "Espresso tonic", price: "$6.500" },
              ],
            },
          ],
        },
        {
          label: "Fríos y jugos",
          categories: [
            {
              items: [
                { name: "Jugo de naranja", price: "$5.500" },
                { name: "Limonada menta y jengibre", price: "$5.500" },
                { name: "Licuado", price: "$6.500" },
              ],
            },
          ],
        },
        {
          label: "Panadería",
          categories: [
            {
              items: [
                { name: "Medialunas", price: "$3.000" },
                { name: "Mafalda", price: "$4.700" },
                { name: "Roll de canela", price: "$5.500" },
                { name: "Pan de chocolate", price: "$5.500" },
                { name: "Chipa x2", price: "$5.500" },
                { name: "Cookies", price: "$5.500" },
              ],
            },
          ],
        },
        {
          label: "Para comer",
          categories: [
            {
              items: [
                {
                  name: "Tostón",
                  description: "Masa madre con palta y huevo.",
                  price: "$11.500",
                },
                { name: "Tostado de jamón y queso", price: "$10.000" },
                {
                  name: "Sandwich Aforo",
                  description: "Queso tybo, jamón crudo, rúcula fresca y cherrys confitados.",
                  price: "$14.500",
                },
                { name: "Yogurt griego con granola y miel", price: "$8.000" },
              ],
            },
          ],
        },
        {
          label: "Combos",
          categories: [
            {
              items: [
                {
                  name: "Combo Aforo On",
                  description:
                    "Dos tostadas de pan masa madre, huevo, queso crema, mermelada, jamón y queso. Incluye latte, infusión o jugo de naranja.",
                  price: "$13.000",
                },
                {
                  name: "Pedilo full",
                  description: "Sumá granola y yogurt griego a tu combo.",
                  price: "+$2.500",
                },
              ],
            },
          ],
        },
      ],
    },

    "tapeo.html": {
      eyebrow: "Carta",
      title: "Tapeo",
      note: "Preguntá por nuestro <strong>postre del día</strong>.",
      groups: [
        {
          label: "Para compartir",
          categories: [
            {
              items: [
                {
                  name: "Tabla",
                  description:
                    "Selección de quesos artesanales y fiambres con pan de masa madre.",
                  price: "$26.000",
                },
                {
                  name: "Trilogía de bruschetta",
                  description:
                    "I. Pan de masa madre, crema azul, jamón crudo, nuez y miel. II. Pan de masa madre, babaganush, brotes y semillas de chía. III. Pan de masa madre, stracciatella, cherry confitado y albahaca.",
                  price: "$16.000",
                },
                {
                  name: "Brócoli al pesto con masa madre",
                  description:
                    "Brócoli, pesto, ajo, jengibre, verdeo, pimiento, almendras, parmesano, oliva y limón junto a ensalada fresca.",
                  price: "$13.500",
                },
                {
                  name: "Taquitos veggie",
                  description:
                    "Base de crema de tomate, cuatro taquitos de berenjena rellenos de ricota y verdeo con terminación de parmesano gratinado.",
                  price: "$13.900",
                },
              ],
            },
          ],
        },
        {
          label: "Empanadas",
          categories: [
            {
              items: [
                {
                  name: "De verdura",
                  description: "Acelga, cebolla, hongos, queso mozzarella y nuez.",
                  price: "$4.500",
                },
                {
                  name: "De carne",
                  description: "Bife de chorizo, cebolla, huevo, aceitunas y verdeo.",
                  price: "$5.000",
                },
              ],
            },
          ],
        },
        {
          label: "Sandwich",
          categories: [
            {
              items: [
                {
                  name: "Sandwich de bife",
                  description:
                    "Pan ciabatta, bife de chorizo, queso parmesano, tomate cherry confitado y cebolla caramelizada.",
                  price: "$21.000",
                },
              ],
            },
          ],
        },
        {
          label: "Postres",
          categories: [
            {
              items: [
                {
                  name: "Postre del día",
                  description: "Consultanos cuál estamos haciendo hoy.",
                  price: "$8.000",
                },
              ],
            },
          ],
        },
      ],
    },

    "bebidas-vermut-cervezas.html": {
      eyebrow: "Bebidas",
      title: "Vermut y cervezas",
      groups: [
        {
          label: "Vermut",
          categories: [
            {
              items: [
                { name: "Lunfa", price: "$8.500" },
                { name: "Ajenjo Rosso", price: "$6.000" },
                { name: "Cinzano", price: "$6.000" },
                { name: "Carpano", price: "$6.000" },
              ],
            },
          ],
        },
        {
          label: "Cerveza",
          categories: [
            {
              items: [
                { name: "Stella", price: "$6.000" },
                { name: "Corona", price: "$6.000" },
              ],
            },
          ],
        },
      ],
    },

    "bebidas-cocteles.html": {
      eyebrow: "Bebidas",
      title: "Cocteles",
      groups: [
        {
          label: "Clásicos",
          categories: [
            {
              items: [
                { name: "Gin tonic", price: "$9.000" },
                { name: "Fernet con coca", price: "$9.000" },
                { name: "Penicillin", price: "$10.000" },
                { name: "Aperol", price: "$9.000" },
                { name: "Cynar julep", price: "$8.500" },
                { name: "Negroni", price: "$9.500" },
                { name: "Mojito", price: "$9.000" },
                { name: "Espresso martini", price: "$8.500" },
                { name: "Cuba libre", price: "$8.500" },
                { name: "Old fashioned", price: "$9.500" },
                { name: "Caipirinha", price: "$8.500" },
                { name: "Shot de tequila", price: "$5.000" },
              ],
            },
          ],
        },
      ],
    },

    "bebidas-autor.html": {
      eyebrow: "Bebidas",
      title: "Cocteles de autor",
      note: "Nuestras maceraciones de la casa. Se preparan al momento.",
      groups: [
        {
          label: "De la casa",
          categories: [
            {
              items: [
                {
                  name: "Peach Bloom",
                  description:
                    "Gin macerado en té negro orgánico Fractal, láminas de remolacha, romero y lemongrass.",
                  price: "$10.000",
                },
                {
                  name: "Elysium",
                  description:
                    "Gin macerado en hibiscus y lavanda, jugo de arándanos, jugo de limón, almíbar simple y aquafaba.",
                  price: "$10.000",
                },
              ],
            },
          ],
        },
      ],
    },

    "bebidas-vinos.html": {
      eyebrow: "Bebidas",
      title: "Vinos",
      note: "También servimos <strong>vino por copa — $8.000</strong>.",
      groups: [
        {
          label: "Tintos",
          categories: [
            {
              items: [
                {
                  name: "Amalaya — Malbec",
                  description: "Valle Calchaquí, Salta.",
                  price: "$31.000",
                },
                {
                  name: "Ambrosia — Malbec",
                  description: "Gualtallary, Mendoza.",
                  price: "$29.000",
                },
                {
                  name: "Ambrosia — Cabernet Sauvignon",
                  description: "Gualtallary, Mendoza.",
                  price: "$29.000",
                },
                {
                  name: "Callejón de las Brujas — Bonarda",
                  description: "Lunlunta, Mendoza.",
                  price: "$33.000",
                },
                {
                  name: "Fin del Mundo Reserva — Pinot Noir",
                  description: "San Patricio del Chañar, Neuquén.",
                  price: "$31.000",
                },
              ],
            },
          ],
        },
        {
          label: "Blancos",
          categories: [
            {
              items: [
                {
                  name: "Altar Uco — Blanco blend",
                  description: "Gualtallary, Tupungato, Mendoza.",
                  price: "$31.000",
                },
                {
                  name: "Andillian — Sauvignon Blanc",
                  description: "Los Chacayes, Mendoza.",
                  price: "$28.000",
                },
                {
                  name: "Ojo de Agua — Torrontés",
                  description: "Famatina, La Rioja.",
                  price: "$26.000",
                },
              ],
            },
          ],
        },
        {
          label: "Rosados",
          categories: [
            {
              items: [
                {
                  name: "Jardin Echante — Malbec",
                  description: "Tupungato, Gualtallary, Mendoza.",
                  price: "$35.000",
                },
              ],
            },
          ],
        },
        {
          label: "Por copa",
          categories: [
            {
              items: [{ name: "Vino por copa", description: "Consultanos la etiqueta del día.", price: "$8.000" }],
            },
          ],
        },
      ],
    },

    "bebidas-destilados.html": {
      eyebrow: "Bebidas",
      title: "Destilados",
      groups: [
        {
          label: "Whisky americano",
          categories: [{ items: [{ name: "Jack Daniel's", price: "$18.000" }] }],
        },
        {
          label: "Whisky escocés",
          categories: [
            {
              items: [
                { name: "Johnnie Walker Red", price: "$12.500" },
                { name: "Johnnie Walker Black", price: "$16.000" },
                { name: "Johnnie Walker Double Black", price: "$23.000" },
                { name: "Monkey Shoulder", price: "$14.000" },
                { name: "Chivas 12", price: "$12.500" },
              ],
            },
          ],
        },
        {
          label: "Whisky irlandés",
          categories: [
            {
              items: [
                { name: "Jameson", price: "$12.500" },
                { name: "Jameson Black Barrel", price: "$18.000" },
              ],
            },
          ],
        },
      ],
    },

    "bebidas-sin-alcohol.html": {
      eyebrow: "Bebidas",
      title: "Sin alcohol",
      groups: [
        {
          label: "Para refrescar",
          categories: [
            {
              items: [
                { name: "Agua", price: "$3.000" },
                { name: "Coca-Cola", price: "$4.000" },
                { name: "Sprite", price: "$4.000" },
                { name: "Fanta", price: "$4.000" },
                { name: "Cerveza 0.0", price: "$6.000" },
                { name: "Limonada menta y jengibre", price: "$5.500" },
                { name: "Jugo de naranja", price: "$5.500" },
              ],
            },
          ],
        },
      ],
    },
  },
};
