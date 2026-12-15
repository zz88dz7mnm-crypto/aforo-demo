/**
 * Aforo menu.
 *
 * This file is the single source for the whole menu. Every page is an empty
 * shell that gets filled from here.
 *
 * How to edit:
 *  - price: free text, e.g. "$9". Leave it as "" for items with no price.
 *  - soldOut: true  -> shows "Sold out" and dims the item, category or page.
 */

window.DEFAULT_MENU_DATA = {
  // Home page cards (index.html)
  cards: [
    {
      label: "Lunch",
      caption: "Lunch menu, salads, woks and sorrentinos",
      href: "lunch.html",
    },
    {
      label: "Café",
      caption: "Specialty coffee, bakery and breakfast",
      href: "cafe.html",
    },
    {
      label: "Tapas",
      caption: "To share, in the afternoon and at night",
      href: "tapas.html",
    },
    {
      label: "Drinks",
      caption: "Vermouth, cocktails, wine and zero proof",
      href: "drinks.html",
    },
  ],

  // Drinks section cards (drinks.html)
  beverageCards: [
    { label: "Vermouth & Beer", href: "drinks-vermouth-beer.html" },
    { label: "Cocktails", href: "drinks-cocktails.html" },
    { label: "Signature Cocktails", href: "drinks-signature.html" },
    { label: "Wine", href: "drinks-wine.html" },
    { label: "Spirits", href: "drinks-spirits.html" },
    { label: "Zero Proof", href: "drinks-zero-proof.html" },
  ],

  pages: {
    "lunch.html": {
      eyebrow: "Menu",
      title: "Lunch",
      note: "<strong>Lunch menu — $18.</strong> Dish of your choice + lemonade + coffee.",
      groups: [
        {
          label: "Salads",
          categories: [
            {
              items: [
                {
                  name: "Caesar",
                  description:
                    "Mixed greens, parmesan, diced chicken, croutons and our house Caesar dressing.",
                  price: "",
                },
                {
                  name: "Aforo",
                  description:
                    "Mixed greens, caramelized pears, blue cheese, diced chicken, honey-dijon reduction and sourdough toast.",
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
                  name: "Chow Mein",
                  description: "Noodles, spice-marinated chicken and sautéed vegetables.",
                  price: "",
                },
                {
                  name: "Fan",
                  description: "Rice, spice-marinated chicken and sautéed vegetables.",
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
                  name: "Squash & Mozzarella",
                  description: "With béchamel and huancaína sauce (yellow pepper and parmesan).",
                  price: "",
                },
                {
                  name: "Ham & Mozzarella",
                  description: "With béchamel and green pesto (parsley and cilantro).",
                  price: "",
                },
                { name: "Ricotta & Walnut", description: "", price: "" },
                {
                  name: "Flank Steak & Provolone",
                  description: "With béchamel and red pesto (tomato, red pepper and onion).",
                  price: "",
                },
              ],
            },
          ],
        },
      ],
    },

    "cafe.html": {
      eyebrow: "Menu",
      title: "Café",
      note: "Plant-based milk <strong>+$0.75</strong> on any coffee.",
      groups: [
        {
          label: "Coffee",
          categories: [
            {
              items: [
                { name: "Espresso", price: "$3.50" },
                { name: "Americano", price: "$4.00" },
                { name: "Cortado", price: "$4.50" },
                { name: "Latte", price: "$4.75" },
                { name: "Latte XL 16oz", price: "$6.25" },
                { name: "Flat White", price: "$4.75" },
                { name: "Cappuccino", price: "$5.00" },
                {
                  name: "Submarino XL",
                  description: "Hot milk with a bar of dark chocolate melted in.",
                  price: "$6.50",
                },
                { name: "Iced Latte", price: "$6.50" },
                { name: "Iced Americano", price: "$5.50" },
                { name: "Espresso Tonic", price: "$6.50" },
              ],
            },
          ],
        },
        {
          label: "Cold Drinks & Juices",
          categories: [
            {
              items: [
                { name: "Orange Juice", price: "$5.50" },
                { name: "Mint & Ginger Lemonade", price: "$5.50" },
                { name: "Smoothie", price: "$6.50" },
              ],
            },
          ],
        },
        {
          label: "Bakery",
          categories: [
            {
              items: [
                {
                  name: "Medialunas",
                  description: "Sweet, glazed Argentine-style croissants.",
                  price: "$3.00",
                },
                {
                  name: "Mafalda",
                  description: "Pastry filled with pastry cream.",
                  price: "$4.75",
                },
                { name: "Cinnamon Roll", price: "$5.50" },
                { name: "Chocolate Bread", price: "$5.50" },
                {
                  name: "Chipa x2",
                  description: "Cheese bread rolls.",
                  price: "$5.50",
                },
                { name: "Cookies", price: "$5.50" },
              ],
            },
          ],
        },
        {
          label: "To Eat",
          categories: [
            {
              items: [
                {
                  name: "Avocado Toast",
                  description: "Sourdough with avocado and egg.",
                  price: "$11.50",
                },
                { name: "Grilled Ham & Cheese", price: "$10" },
                {
                  name: "Aforo Sandwich",
                  description: "Tybo cheese, prosciutto, fresh arugula and roasted cherry tomatoes.",
                  price: "$14.50",
                },
                { name: "Greek Yogurt with Granola & Honey", price: "$8" },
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
                  name: "Aforo On Combo",
                  description:
                    "Two slices of sourdough toast, egg, cream cheese, jam, ham and cheese. Comes with a latte, tea or orange juice.",
                  price: "$13",
                },
                {
                  name: "Go Full",
                  description: "Add granola and Greek yogurt to your combo.",
                  price: "+$2.50",
                },
              ],
            },
          ],
        },
      ],
    },

    "tapas.html": {
      eyebrow: "Menu",
      title: "Tapas",
      note: "Ask about our <strong>dessert of the day</strong>.",
      groups: [
        {
          label: "To Share",
          categories: [
            {
              items: [
                {
                  name: "Board",
                  description: "A selection of artisan cheeses and cold cuts with sourdough bread.",
                  price: "$26",
                },
                {
                  name: "Bruschetta Trio",
                  description:
                    "I. Sourdough, blue cheese cream, prosciutto, walnuts and honey. II. Sourdough, baba ganoush, sprouts and chia seeds. III. Sourdough, stracciatella, roasted cherry tomato and basil.",
                  price: "$16",
                },
                {
                  name: "Pesto Broccoli with Sourdough",
                  description:
                    "Broccoli, pesto, garlic, ginger, scallions, pepper, almonds, parmesan, olive oil and lemon, with a fresh salad.",
                  price: "$13.50",
                },
                {
                  name: "Veggie Taquitos",
                  description:
                    "Tomato cream base, four eggplant taquitos filled with ricotta and scallions, finished with melted parmesan.",
                  price: "$13.90",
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
                  name: "Vegetable",
                  description: "Chard, onion, mushrooms, mozzarella and walnuts.",
                  price: "$4.50",
                },
                {
                  name: "Beef",
                  description: "Strip steak, onion, egg, olives and scallions.",
                  price: "$5",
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
                  name: "Steak Sandwich",
                  description:
                    "Ciabatta, strip steak, parmesan, roasted cherry tomatoes and caramelized onions.",
                  price: "$21",
                },
              ],
            },
          ],
        },
        {
          label: "Desserts",
          categories: [
            {
              items: [
                {
                  name: "Dessert of the Day",
                  description: "Ask us what we're making today.",
                  price: "$8",
                },
              ],
            },
          ],
        },
      ],
    },

    "drinks-vermouth-beer.html": {
      eyebrow: "Drinks",
      title: "Vermouth & Beer",
      groups: [
        {
          label: "Vermouth",
          categories: [
            {
              items: [
                { name: "Lunfa", price: "$8.50" },
                { name: "Ajenjo Rosso", price: "$6" },
                { name: "Cinzano", price: "$6" },
                { name: "Carpano", price: "$6" },
              ],
            },
          ],
        },
        {
          label: "Beer",
          categories: [
            {
              items: [
                { name: "Stella", price: "$6" },
                { name: "Corona", price: "$6" },
              ],
            },
          ],
        },
      ],
    },

    "drinks-cocktails.html": {
      eyebrow: "Drinks",
      title: "Cocktails",
      groups: [
        {
          label: "Classics",
          categories: [
            {
              items: [
                { name: "Gin & Tonic", price: "$9" },
                { name: "Fernet & Coke", price: "$9" },
                { name: "Penicillin", price: "$10" },
                { name: "Aperol Spritz", price: "$9" },
                { name: "Cynar Julep", price: "$8.50" },
                { name: "Negroni", price: "$9.50" },
                { name: "Mojito", price: "$9" },
                { name: "Espresso Martini", price: "$8.50" },
                { name: "Cuba Libre", price: "$8.50" },
                { name: "Old Fashioned", price: "$9.50" },
                { name: "Caipirinha", price: "$8.50" },
                { name: "Tequila Shot", price: "$5" },
              ],
            },
          ],
        },
      ],
    },

    "drinks-signature.html": {
      eyebrow: "Drinks",
      title: "Signature Cocktails",
      note: "Our house infusions. Made to order.",
      groups: [
        {
          label: "House Creations",
          categories: [
            {
              items: [
                {
                  name: "Peach Bloom",
                  description:
                    "Gin infused with Fractal organic black tea, beet slices, rosemary and lemongrass.",
                  price: "$10",
                },
                {
                  name: "Elysium",
                  description:
                    "Gin infused with hibiscus and lavender, cranberry juice, lemon juice, simple syrup and aquafaba.",
                  price: "$10",
                },
              ],
            },
          ],
        },
      ],
    },

    "drinks-wine.html": {
      eyebrow: "Drinks",
      title: "Wine",
      note: "We also serve <strong>wine by the glass — $8</strong>.",
      groups: [
        {
          label: "Red",
          categories: [
            {
              items: [
                {
                  name: "Amalaya — Malbec",
                  description: "Calchaquí Valley, Salta.",
                  price: "$31",
                },
                {
                  name: "Ambrosia — Malbec",
                  description: "Gualtallary, Mendoza.",
                  price: "$29",
                },
                {
                  name: "Ambrosia — Cabernet Sauvignon",
                  description: "Gualtallary, Mendoza.",
                  price: "$29",
                },
                {
                  name: "Callejón de las Brujas — Bonarda",
                  description: "Lunlunta, Mendoza.",
                  price: "$33",
                },
                {
                  name: "Fin del Mundo Reserva — Pinot Noir",
                  description: "San Patricio del Chañar, Neuquén.",
                  price: "$31",
                },
              ],
            },
          ],
        },
        {
          label: "White",
          categories: [
            {
              items: [
                {
                  name: "Altar Uco — White Blend",
                  description: "Gualtallary, Tupungato, Mendoza.",
                  price: "$31",
                },
                {
                  name: "Andillian — Sauvignon Blanc",
                  description: "Los Chacayes, Mendoza.",
                  price: "$28",
                },
                {
                  name: "Ojo de Agua — Torrontés",
                  description: "Famatina, La Rioja.",
                  price: "$26",
                },
              ],
            },
          ],
        },
        {
          label: "Rosé",
          categories: [
            {
              items: [
                {
                  name: "Jardin Echante — Malbec",
                  description: "Tupungato, Gualtallary, Mendoza.",
                  price: "$35",
                },
              ],
            },
          ],
        },
        {
          label: "By the Glass",
          categories: [
            {
              items: [
                { name: "Wine by the Glass", description: "Ask about today's label.", price: "$8" },
              ],
            },
          ],
        },
      ],
    },

    "drinks-spirits.html": {
      eyebrow: "Drinks",
      title: "Spirits",
      groups: [
        {
          label: "American Whiskey",
          categories: [{ items: [{ name: "Jack Daniel's", price: "$18" }] }],
        },
        {
          label: "Scotch Whisky",
          categories: [
            {
              items: [
                { name: "Johnnie Walker Red", price: "$12.50" },
                { name: "Johnnie Walker Black", price: "$16" },
                { name: "Johnnie Walker Double Black", price: "$23" },
                { name: "Monkey Shoulder", price: "$14" },
                { name: "Chivas 12", price: "$12.50" },
              ],
            },
          ],
        },
        {
          label: "Irish Whiskey",
          categories: [
            {
              items: [
                { name: "Jameson", price: "$12.50" },
                { name: "Jameson Black Barrel", price: "$18" },
              ],
            },
          ],
        },
      ],
    },

    "drinks-zero-proof.html": {
      eyebrow: "Drinks",
      title: "Zero Proof",
      groups: [
        {
          label: "Refreshing",
          categories: [
            {
              items: [
                { name: "Water", price: "$3" },
                { name: "Coca-Cola", price: "$4" },
                { name: "Sprite", price: "$4" },
                { name: "Fanta", price: "$4" },
                { name: "Non-Alcoholic Beer", price: "$6" },
                { name: "Mint & Ginger Lemonade", price: "$5.50" },
                { name: "Orange Juice", price: "$5.50" },
              ],
            },
          ],
        },
      ],
    },
  },
};
