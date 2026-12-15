/**
 * Menu data.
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
      caption: "Daily special, salads, bowls and fresh ravioli",
      href: "lunch.html",
    },
    {
      label: "Café",
      caption: "Specialty coffee, pastries and breakfast",
      href: "cafe.html",
    },
    {
      label: "Small Plates",
      caption: "To share, afternoon into night",
      href: "small-plates.html",
    },
    {
      label: "Drinks",
      caption: "Beer, cocktails, wine and zero proof",
      href: "drinks.html",
    },
  ],

  // Drinks section cards (drinks.html)
  beverageCards: [
    { label: "Beer & Aperitifs", href: "drinks-beer-aperitifs.html" },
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
      note: "<strong>Lunch special — $18.</strong> Any entrée + fresh lemonade + coffee. Weekdays 11am–3pm.",
      groups: [
        {
          label: "Salads",
          categories: [
            {
              items: [
                {
                  name: "Caesar",
                  description:
                    "Crisp romaine, shaved parmesan, grilled chicken, garlic croutons and our house Caesar dressing.",
                  price: "",
                },
                {
                  name: "House Salad",
                  description:
                    "Mixed greens, caramelized pears, blue cheese, grilled chicken, honey-dijon vinaigrette and a sourdough crostini.",
                  price: "",
                },
              ],
            },
          ],
        },
        {
          label: "Bowls",
          categories: [
            {
              items: [
                {
                  name: "Chow Mein",
                  description: "Stir-fried noodles, spice-marinated chicken and sautéed vegetables.",
                  price: "",
                },
                {
                  name: "Fried Rice",
                  description: "Wok-fried rice, spice-marinated chicken and sautéed vegetables.",
                  price: "",
                },
              ],
            },
          ],
        },
        {
          label: "Fresh Ravioli",
          categories: [
            {
              items: [
                {
                  name: "Butternut Squash & Mozzarella",
                  description: "With béchamel and a yellow pepper and parmesan cream.",
                  price: "",
                },
                {
                  name: "Ham & Mozzarella",
                  description: "With béchamel and a parsley-cilantro pesto.",
                  price: "",
                },
                { name: "Ricotta & Walnut", description: "With brown butter and sage.", price: "" },
                {
                  name: "Braised Beef & Provolone",
                  description: "With béchamel and a roasted red pepper and tomato sauce.",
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
      note: "Oat or almond milk <strong>+$0.75</strong> on any drink.",
      groups: [
        {
          label: "Coffee",
          categories: [
            {
              items: [
                { name: "Espresso", price: "$3.50" },
                { name: "Americano", price: "$4.00" },
                { name: "Cortado", price: "$4.50" },
                { name: "Latte", price: "$5.25" },
                { name: "Latte XL 16oz", price: "$6.25" },
                { name: "Flat White", price: "$5.00" },
                { name: "Cappuccino", price: "$5.00" },
                { name: "Hot Chocolate XL", price: "$5.75" },
                { name: "Iced Latte", price: "$5.75" },
                { name: "Iced Americano", price: "$4.75" },
                { name: "Espresso Tonic", price: "$6.00" },
              ],
            },
          ],
        },
        {
          label: "Juices & Cold Drinks",
          categories: [
            {
              items: [
                { name: "Fresh Orange Juice", price: "$5.50" },
                { name: "Mint-Ginger Lemonade", price: "$5.00" },
                { name: "Fruit Smoothie", price: "$7.00" },
              ],
            },
          ],
        },
        {
          label: "Bakery",
          categories: [
            {
              items: [
                { name: "Butter Croissant", price: "$4.00" },
                { name: "Almond Croissant", price: "$5.25" },
                { name: "Cinnamon Roll", price: "$5.00" },
                { name: "Pain au Chocolat", price: "$4.75" },
                { name: "Cheese Bread Bites (2)", price: "$4.50" },
                { name: "Chocolate Chip Cookie", price: "$3.50" },
              ],
            },
          ],
        },
        {
          label: "Breakfast & Bites",
          categories: [
            {
              items: [
                {
                  name: "Avocado Toast",
                  description: "Sourdough, smashed avocado and a soft-cooked egg.",
                  price: "$12",
                },
                { name: "Grilled Ham & Cheese", price: "$10" },
                {
                  name: "House Sandwich",
                  description: "Swiss cheese, prosciutto, fresh arugula and roasted cherry tomatoes.",
                  price: "$14",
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
                  name: "Morning Combo",
                  description:
                    "Two slices of sourdough toast, egg, cream cheese, jam, ham and cheese. Comes with a latte, tea or fresh orange juice.",
                  price: "$15",
                },
                {
                  name: "Make it Full",
                  description: "Add Greek yogurt and granola to any combo.",
                  price: "+$3",
                },
              ],
            },
          ],
        },
      ],
    },

    "small-plates.html": {
      eyebrow: "Menu",
      title: "Small Plates",
      note: "Ask about our <strong>dessert of the day</strong>.",
      groups: [
        {
          label: "To Share",
          categories: [
            {
              items: [
                {
                  name: "Cheese & Charcuterie Board",
                  description: "A selection of artisan cheeses and cured meats with sourdough.",
                  price: "$26",
                },
                {
                  name: "Bruschetta Trio",
                  description:
                    "I. Blue cheese, prosciutto, walnuts and honey. II. Baba ghanoush, sprouts and chia seeds. III. Stracciatella, roasted cherry tomato and basil. All on sourdough.",
                  price: "$16",
                },
                {
                  name: "Pesto Broccoli",
                  description:
                    "Charred broccoli, pesto, garlic, ginger, scallions, peppers, almonds, parmesan, olive oil and lemon, with a side salad and sourdough.",
                  price: "$14",
                },
                {
                  name: "Veggie Taquitos",
                  description:
                    "Four eggplant taquitos filled with ricotta and scallions, over a tomato cream with melted parmesan.",
                  price: "$14",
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
                  name: "Spinach & Mushroom",
                  description: "Chard, onion, mushrooms, mozzarella and walnuts.",
                  price: "$5",
                },
                {
                  name: "Beef",
                  description: "Hand-cut steak, onion, egg, olives and scallions.",
                  price: "$5.50",
                },
              ],
            },
          ],
        },
        {
          label: "Sandwiches",
          categories: [
            {
              items: [
                {
                  name: "Steak Sandwich",
                  description:
                    "Ciabatta, grilled strip steak, parmesan, roasted cherry tomatoes and caramelized onions.",
                  price: "$19",
                },
              ],
            },
          ],
        },
        {
          label: "Dessert",
          categories: [
            {
              items: [
                {
                  name: "Dessert of the Day",
                  description: "Ask us what we're making today.",
                  price: "$9",
                },
              ],
            },
          ],
        },
      ],
    },

    "drinks-beer-aperitifs.html": {
      eyebrow: "Drinks",
      title: "Beer & Aperitifs",
      groups: [
        {
          label: "Aperitifs",
          categories: [
            {
              items: [
                { name: "Sweet Vermouth on the Rocks", price: "$9" },
                { name: "Dry Vermouth & Soda", price: "$9" },
                { name: "Campari & Soda", price: "$10" },
                { name: "Lillet Blanc", price: "$10" },
              ],
            },
          ],
        },
        {
          label: "Beer",
          categories: [
            {
              items: [
                { name: "Local IPA (draft)", price: "$8" },
                { name: "Pilsner (draft)", price: "$7" },
                { name: "Stella Artois", price: "$7" },
                { name: "Corona", price: "$7" },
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
                { name: "Gin & Tonic", price: "$13" },
                { name: "Margarita", price: "$13" },
                { name: "Penicillin", price: "$15" },
                { name: "Aperol Spritz", price: "$13" },
                { name: "Moscow Mule", price: "$13" },
                { name: "Negroni", price: "$14" },
                { name: "Mojito", price: "$13" },
                { name: "Espresso Martini", price: "$15" },
                { name: "Paloma", price: "$13" },
                { name: "Old Fashioned", price: "$15" },
                { name: "Caipirinha", price: "$13" },
                { name: "Tequila Shot", price: "$8" },
              ],
            },
          ],
        },
      ],
    },

    "drinks-signature.html": {
      eyebrow: "Drinks",
      title: "Signature Cocktails",
      note: "Made with our own house infusions. Mixed to order.",
      groups: [
        {
          label: "House Creations",
          categories: [
            {
              items: [
                {
                  name: "Peach Bloom",
                  description: "Black tea–infused gin, beet, rosemary and lemongrass.",
                  price: "$16",
                },
                {
                  name: "Elysium",
                  description:
                    "Hibiscus and lavender–infused gin, cranberry, fresh lemon, simple syrup and aquafaba.",
                  price: "$16",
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
      note: "Most of our wines are also available <strong>by the glass — $12</strong>.",
      groups: [
        {
          label: "Red",
          categories: [
            {
              items: [
                { name: "Cabernet Sauvignon", description: "Napa Valley, California.", price: "$58" },
                { name: "Pinot Noir", description: "Willamette Valley, Oregon.", price: "$54" },
                { name: "Malbec", description: "Mendoza, Argentina.", price: "$44" },
                { name: "Zinfandel", description: "Sonoma County, California.", price: "$48" },
                { name: "Red Blend", description: "Paso Robles, California.", price: "$46" },
              ],
            },
          ],
        },
        {
          label: "White",
          categories: [
            {
              items: [
                { name: "Chardonnay", description: "Sonoma Coast, California.", price: "$50" },
                { name: "Sauvignon Blanc", description: "Napa Valley, California.", price: "$46" },
                { name: "Riesling", description: "Finger Lakes, New York.", price: "$42" },
              ],
            },
          ],
        },
        {
          label: "Rosé & Sparkling",
          categories: [
            {
              items: [
                { name: "Dry Rosé", description: "Provence, France.", price: "$48" },
                { name: "Prosecco", description: "Veneto, Italy.", price: "$44" },
              ],
            },
          ],
        },
        {
          label: "By the Glass",
          categories: [
            {
              items: [
                { name: "Wine by the Glass", description: "Ask about today's pours.", price: "$12" },
              ],
            },
          ],
        },
      ],
    },

    "drinks-spirits.html": {
      eyebrow: "Drinks",
      title: "Spirits",
      note: "Served neat or on the rocks. 2 oz pour.",
      groups: [
        {
          label: "American Whiskey",
          categories: [
            {
              items: [
                { name: "Jack Daniel's", price: "$11" },
                { name: "Maker's Mark", price: "$12" },
                { name: "Woodford Reserve", price: "$14" },
                { name: "Bulleit Rye", price: "$13" },
              ],
            },
          ],
        },
        {
          label: "Scotch",
          categories: [
            {
              items: [
                { name: "Johnnie Walker Black", price: "$14" },
                { name: "Monkey Shoulder", price: "$13" },
                { name: "Chivas Regal 12", price: "$14" },
                { name: "The Glenlivet 12", price: "$16" },
              ],
            },
          ],
        },
        {
          label: "Irish Whiskey",
          categories: [
            {
              items: [
                { name: "Jameson", price: "$11" },
                { name: "Jameson Black Barrel", price: "$14" },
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
          label: "Refreshers",
          categories: [
            {
              items: [
                { name: "Sparkling Water", price: "$3.50" },
                { name: "Coca-Cola", price: "$3.50" },
                { name: "Sprite", price: "$3.50" },
                { name: "Ginger Ale", price: "$3.50" },
                { name: "Non-Alcoholic Beer", price: "$6" },
                { name: "Mint-Ginger Lemonade", price: "$5" },
                { name: "Fresh Orange Juice", price: "$5.50" },
                {
                  name: "Garden Spritz",
                  description: "Cucumber, mint, lime and tonic.",
                  price: "$8",
                },
              ],
            },
          ],
        },
      ],
    },
  },
};
