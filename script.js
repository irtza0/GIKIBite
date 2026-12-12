    /* =========================================================================
       1. APPLICATION DATASET (RESTAURANTS, DISHES, PROMOS, INITIAL HISTORY)
       ========================================================================= */
    const CATEGORIES = [
      { id: 'all', label: 'All Kitchens' },
      { id: 'burgers', label: 'Burgers' },
      { id: 'pizza', label: 'Pizza' },
      { id: 'biryani', label: 'Biryani & Bowls' },
      { id: 'healthy', label: 'Healthy' },
      { id: 'asian', label: 'Ramen & Sushi' },
      { id: 'desserts', label: 'Desserts & Coffee' }
    ];

    const PROMO_CODES = {
      GIKI20: { code: 'GIKI20', type: 'percent', value: 20, minSubtotal: 500, label: '20% OFF orders PKR 500+' },
      SAVE200: { code: 'SAVE200', type: 'flat', value: 200, minSubtotal: 900, label: 'PKR 200 off food orders of PKR 900+' },
      FREEDEL: { code: 'FREEDEL', type: 'free_delivery', value: 0, minSubtotal: 0, label: 'Free Delivery on any order' }
    };

    const RESTAURANTS = [
      {
        id: 'burger-barn',
        image: 'assets/photo-1568901346375-23c9450c58cd.jpg',
        name: 'Burger Lab',
        category: 'burgers',
        cuisine: 'Smash Burgers • Shakes • Fries',
        rating: 4.8,
        reviews: 420,
        etaMin: 18,
        etaLabel: '18–25 min',
        deliveryFee: 100,
        minOrder: 400,
        palette: ['#FFF1E6', '#F97316'],
        artType: 'burger',
        badge: 'Top Pick',
        items: [
          {
            id: 'bb-smash',
        image: 'assets/photo-1568901346375-23c9450c58cd.jpg',
            name: 'Classic Double Smash Burger',
            category: 'Burgers',
            price: 600,
            popular: true,
            veg: false,
            spicy: false,
            calories: '780 kcal',
            allergens: 'Gluten, Dairy, Sesame',
            desc: 'Two crispy-edged seared beef patties, aged cheddar, house burger sauce, pickles, and toasted brioche bun.',
            artType: 'burger',
            customizable: true
          },
          {
            id: 'bb-peri',
        image: 'assets/photo-1606755962773-d324e0a13086.jpg',
            name: 'Crispy Peri-Peri Chicken Burger',
            category: 'Burgers',
            price: 520,
            popular: true,
            veg: false,
            spicy: true,
            calories: '690 kcal',
            allergens: 'Gluten, Egg',
            desc: 'Buttermilk fried chicken thigh tossed in smoky peri-peri glaze with crunchy slaw and garlic mayo.',
            artType: 'burger',
            customizable: true
          },
          {
            id: 'bb-truffle',
        image: 'assets/photo-1586190848861-99aa4a171e90.jpg',
            name: 'Truffle Mushroom Swiss Burger',
            category: 'Burgers',
            price: 670,
            popular: false,
            veg: false,
            spicy: false,
            calories: '820 kcal',
            allergens: 'Gluten, Dairy',
            desc: 'Caramelized cremini mushrooms, melted Swiss cheese, roasted garlic aioli on artisan potato bun.',
            artType: 'burger',
            customizable: true
          },
          {
            id: 'bb-fries',
        image: 'assets/photo-1518013431117-eb1465fa5752.jpg',
            name: 'Loaded Garlic Parmesan Fries',
            category: 'Sides',
            price: 250,
            popular: false,
            veg: true,
            spicy: false,
            calories: '440 kcal',
            allergens: 'Dairy',
            desc: 'Crispy skin-on fries tossed with roasted garlic butter, parsley, and aged parmesan.',
            artType: 'fries',
            customizable: false
          },
          {
            id: 'bb-shake',
        image: 'assets/photo-1572490122747-3968b75cc699.jpg',
            name: 'Salted Caramel Milkshake',
            category: 'Drinks',
            price: 270,
            popular: false,
            veg: true,
            spicy: false,
            calories: '510 kcal',
            allergens: 'Dairy',
            desc: 'Hand-spun vanilla bean gelato blended with warm sea-salted caramel ribbon.',
            artType: 'drink',
            customizable: false
          }
        ]
      },
      {
        id: 'napoli-pizza',
        image: 'assets/photo-1628840042765-356cda07504e.jpg',
        name: 'PizZmania',
        category: 'pizza',
        cuisine: 'Artisan Pizza • Pasta • Tiramisu',
        rating: 4.7,
        reviews: 315,
        etaMin: 25,
        etaLabel: '25–35 min',
        deliveryFee: 0,
        minOrder: 500,
        palette: ['#FEF2F2', '#DC2626'],
        artType: 'pizza',
        badge: 'Free Delivery',
        items: [
          {
            id: 'np-margherita',
        image: 'assets/photo-1604382354936-07c5d9983bd3.jpg',
            name: 'Margherita Verace Pizza',
            category: 'Pizza',
            price: 700,
            popular: true,
            veg: true,
            spicy: false,
            calories: '860 kcal',
            allergens: 'Gluten, Dairy',
            desc: 'San Marzano tomato sauce, fresh fior di latte mozzarella, sweet basil, and extra-virgin olive oil.',
            artType: 'pizza',
            customizable: true
          },
          {
            id: 'np-pepperoni',
        image: 'assets/photo-1628840042765-356cda07504e.jpg',
            name: 'Pepperoni Hot Honey Pizza',
            category: 'Pizza',
            price: 800,
            popular: true,
            veg: false,
            spicy: true,
            calories: '980 kcal',
            allergens: 'Gluten, Dairy',
            desc: 'Crisp cup pepperoni, smoked provolone, charred crust, finished with chili-infused wildflower honey.',
            artType: 'pizza',
            customizable: true
          },
          {
            id: 'np-knots',
        image: 'assets/photo-1556008531-57e6eefc7be4.jpg',
            name: 'Warm Garlic Knots (6 pcs)',
            category: 'Sides',
            price: 220,
            popular: false,
            veg: true,
            spicy: false,
            calories: '390 kcal',
            allergens: 'Gluten, Dairy',
            desc: 'Hand-tied dough knots brushed with herb garlic butter and served with marinara dip.',
            artType: 'fries',
            customizable: false
          },
          {
            id: 'np-tiramisu',
        image: 'assets/photo-1571877227200-a0d98ea607e9.jpg',
            name: 'Classic Espresso Tiramisu',
            category: 'Desserts',
            price: 310,
            popular: false,
            veg: true,
            spicy: false,
            calories: '420 kcal',
            allergens: 'Dairy, Egg, Gluten',
            desc: 'Espresso-soaked ladyfingers layered with whipped mascarpone cream and Dutch cocoa.',
            artType: 'dessert',
            customizable: false
          }
        ]
      },
      {
        id: 'saffron-spice',
        image: 'assets/photo-1563379091339-03b21ab4a4f8.jpg',
        name: 'Quetta Kitchen',
        category: 'biryani',
        cuisine: 'Dum Biryani • Wraps • Lassi',
        rating: 4.9,
        reviews: 590,
        etaMin: 20,
        etaLabel: '20–30 min',
        deliveryFee: 70,
        minOrder: 450,
        palette: ['#FEFCE8', '#CA8A04'],
        artType: 'bowl',
        badge: '4.9 ★ Favorite',
        items: [
          {
            id: 'ss-biryani',
        image: 'assets/photo-1563379091339-03b21ab4a4f8.jpg',
            name: 'Hyderabadi Chicken Dum Biryani',
            category: 'Mains',
            price: 650,
            popular: true,
            veg: false,
            spicy: true,
            calories: '840 kcal',
            allergens: 'Dairy, Nuts',
            desc: 'Fragrant aged basmati rice slow-steamed with spiced tender chicken, saffron milk, crispy onions, and mint.',
            artType: 'bowl',
            customizable: true
          },
          {
            id: 'ss-paneer',
        image: 'assets/photo-1631452180519-c014fe946bc7.jpg',
            name: 'Paneer Butter Masala Bowl',
            category: 'Mains',
            price: 570,
            popular: false,
            veg: true,
            spicy: false,
            calories: '720 kcal',
            allergens: 'Dairy',
            desc: 'Soft cottage cheese simmered in velvet tomato-cashew gravy, served over jeera basmati rice.',
            artType: 'bowl',
            customizable: true
          },
          {
            id: 'ss-samosa',
        image: 'assets/photo-1732519970445-8f2d6998961f.jpg',
            name: 'Crispy Vegetable Samosas (3 pcs)',
            category: 'Sides',
            price: 210,
            popular: false,
            veg: true,
            spicy: false,
            calories: '360 kcal',
            allergens: 'Gluten',
            desc: 'Flaky golden pastry stuffed with spiced potatoes, green peas, and tamarind mint chutney.',
            artType: 'fries',
            customizable: false
          },
          {
            id: 'ss-lassi',
        image: 'assets/photo-1546173159-315724a31696.jpg',
            name: 'Chilled Alphonso Mango Lassi',
            category: 'Drinks',
            price: 200,
            popular: true,
            veg: true,
            spicy: false,
            calories: '280 kcal',
            allergens: 'Dairy',
            desc: 'Creamy whipped yogurt blended with sweet Alphonso mango puree and cardamom.',
            artType: 'drink',
            customizable: false
          }
        ]
      },
      {
        id: 'greenbowl',
        image: 'assets/photo-1546069901-ba9599a7e63c.jpg',
        name: 'The Healthy Wealthy',
        category: 'healthy',
        cuisine: 'Protein Bowls • Salads • Smoothies',
        rating: 4.6,
        reviews: 198,
        etaMin: 15,
        etaLabel: '15–20 min',
        deliveryFee: 0,
        minOrder: 400,
        palette: ['#ECFDF5', '#15803D'],
        artType: 'salad',
        badge: 'Fastest',
        items: [
          {
            id: 'gb-med',
        image: 'assets/photo-1546069901-ba9599a7e63c.jpg',
            name: 'Mediterranean Grilled Chicken Bowl',
            category: 'Mains',
            price: 620,
            popular: true,
            veg: false,
            spicy: false,
            calories: '540 kcal',
            allergens: 'Dairy, Sesame',
            desc: 'Herb-grilled chicken breast, warm quinoa, roasted chickpeas, cucumber, feta, and lemon tahini.',
            artType: 'salad',
            customizable: true
          },
          {
            id: 'gb-avocado',
        image: 'assets/photo-1512621776951-a57141f2eefd.jpg',
            name: 'Avocado Quinoa Power Salad',
            category: 'Mains',
            price: 560,
            popular: false,
            veg: true,
            spicy: false,
            calories: '480 kcal',
            allergens: 'Tree Nuts',
            desc: 'Baby kale, sliced avocado, edamame, toasted almonds, cherry tomatoes, and citrus vinaigrette.',
            artType: 'salad',
            customizable: true
          },
          {
            id: 'gb-smoothie',
        image: 'assets/photo-1553530666-ba11a7da3888.jpg',
            name: 'Berry Chia Recovery Smoothie',
            category: 'Drinks',
            price: 300,
            popular: false,
            veg: true,
            spicy: false,
            calories: '260 kcal',
            allergens: 'None',
            desc: 'Wild blueberries, strawberries, banana, chia seeds, and oat milk.',
            artType: 'drink',
            customizable: false
          }
        ]
      },
      {
        id: 'tokyo-bento',
        image: 'assets/photo-1569718212165-3a8278d5f624.jpg',
        name: 'Tokyo Bento Express',
        category: 'asian',
        cuisine: 'Ramen • Sushi Rolls • Edamame',
        rating: 4.8,
        reviews: 274,
        etaMin: 24,
        etaLabel: '24–32 min',
        deliveryFee: 120,
        minOrder: 600,
        palette: ['#EFF6FF', '#1D4ED8'],
        artType: 'ramen',
        badge: 'Chef Crafted',
        items: [
          {
            id: 'tb-ramen',
        image: 'assets/photo-1569718212165-3a8278d5f624.jpg',
            name: 'Spicy Miso Tonkotsu Ramen',
            category: 'Mains',
            price: 720,
            popular: true,
            veg: false,
            spicy: true,
            calories: '790 kcal',
            allergens: 'Gluten, Soy, Egg',
            desc: '12-hour rich broth, wheat ramen noodles, soft-boiled ajitama egg, sweet corn, and chili oil.',
            artType: 'ramen',
            customizable: true
          },
          {
            id: 'tb-roll',
        image: 'assets/photo-1579871494447-9811cf80d66c.jpg',
            name: 'Crispy Salmon Crunch Roll (8 pcs)',
            category: 'Mains',
            price: 670,
            popular: true,
            veg: false,
            spicy: false,
            calories: '520 kcal',
            allergens: 'Fish, Soy, Sesame',
            desc: 'Fresh Atlantic salmon, avocado, cucumber, tempura crunch, and spicy mayo drizzle.',
            artType: 'ramen',
            customizable: false
          },
          {
            id: 'tb-edamame',
        image: 'assets/photo-1611810174991-5cdd99a2c6b2.jpg',
            name: 'Steamed Sea Salt Edamame',
            category: 'Sides',
            price: 220,
            popular: false,
            veg: true,
            spicy: false,
            calories: '190 kcal',
            allergens: 'Soy',
            desc: 'Warm young soybean pods tossed with flaky Maldon sea salt.',
            artType: 'salad',
            customizable: false
          }
        ]
      },
      {
        id: 'sweet-cravings',
        image: 'assets/photo-1578985545062-69928b1d9587.jpg',
        name: 'Layers',
        category: 'desserts',
        cuisine: 'Warm Cakes • Cheesecake • Coffee',
        rating: 4.7,
        reviews: 340,
        etaMin: 16,
        etaLabel: '16–22 min',
        deliveryFee: 50,
        minOrder: 300,
        palette: ['#FDF2F8', '#BE185D'],
        artType: 'dessert',
        badge: 'Sweet Deal',
        items: [
          {
            id: 'sc-lava',
        image: 'assets/photo-1606313564200-e75d5e30476c.jpg',
            name: 'Molten Belgian Chocolate Lava Cake',
            category: 'Desserts',
            price: 350,
            popular: true,
            veg: true,
            spicy: false,
            calories: '490 kcal',
            allergens: 'Dairy, Egg, Gluten',
            desc: 'Baked to order dark chocolate sponge with warm liquid ganache center.',
            artType: 'dessert',
            customizable: true
          },
          {
            id: 'sc-biscoff',
        image: 'assets/photo-1533134242443-d4fd215305ad.jpg',
            name: 'Lotus Biscoff Cheesecake Slice',
            category: 'Desserts',
            price: 370,
            popular: true,
            veg: true,
            spicy: false,
            calories: '530 kcal',
            allergens: 'Dairy, Gluten',
            desc: 'Velvety baked New York cheesecake over spiced speculoos cookie crust.',
            artType: 'dessert',
            customizable: false
          },
          {
            id: 'sc-latte',
        image: 'assets/photo-1517701550927-30cf4ba1dba5.jpg',
            name: 'Iced Spanish Latte',
            category: 'Drinks',
            price: 240,
            popular: false,
            veg: true,
            spicy: false,
            calories: '240 kcal',
            allergens: 'Dairy',
            desc: 'Double-shot arabica espresso poured over chilled milk and sweetened condensed cream.',
            artType: 'drink',
            customizable: false
          }
        ]
      }
    ];

    // Customization presets mapped by dish artType / category
    function getCustomizationSchema(dish) {
      if (dish.artType === 'pizza') {
        return {
          sizeTitle: 'Choose Size & Crust',
          sizes: [
            { id: 'regular', label: '10" Classic Hand-Tossed', delta: 0 },
            { id: 'large', label: '12" Large Thin Crust', delta: 180 },
            { id: 'stuffed', label: '12" Cheese-Stuffed Crust', delta: 250 }
          ],
          addonsTitle: 'Extra Toppings',
          addons: [
            { id: 'mozz', label: 'Extra Fior di Latte Mozzarella', delta: 90 },
            { id: 'olives', label: 'Kalamata Olives & Jalapeños', delta: 60 },
            { id: 'mushrooms', label: 'Roasted Wild Mushrooms', delta: 80 },
            { id: 'dip', label: 'Garlic Herb Dipping Sauce', delta: 50 }
          ]
        };
      }
      if (dish.artType === 'dessert') {
        return {
          sizeTitle: 'Serving Style',
          sizes: [
            { id: 'warm', label: 'Standard Warm Cake', delta: 0 },
            { id: 'alamode', label: 'With Vanilla Bean Ice Cream Scoop', delta: 110 }
          ],
          addonsTitle: 'Sweet Toppings',
          addons: [
            { id: 'fudge', label: 'Extra Belgian Fudge Drizzle', delta: 50 },
            { id: 'berries', label: 'Fresh Sliced Strawberries', delta: 80 }
          ]
        };
      }
      if (dish.artType === 'bowl' || dish.artType === 'salad' || dish.artType === 'ramen') {
        return {
          sizeTitle: 'Portion Size',
          sizes: [
            { id: 'regular', label: 'Regular Bowl', delta: 0 },
            { id: 'large', label: 'Large Hunger-Buster (+35% Portion)', delta: 150 }
          ],
          addonsTitle: 'Add-Ons & Sides',
          addons: [
            { id: 'egg', label: 'Soft-Boiled / Extra Protein Topping', delta: 100 },
            { id: 'avocado', label: 'Fresh Sliced Avocado', delta: 100 },
            { id: 'raita', label: 'Mint Yogurt Raita / Extra Broth', delta: 60 }
          ]
        };
      }
      // Default: Burgers
      return {
        sizeTitle: 'Choose Patty & Meal Size',
        sizes: [
          { id: 'single', label: 'Single Patty (Standard)', delta: 0 },
          { id: 'double', label: 'Double Patty (+Extra Cheese)', delta: 180 },
          { id: 'combo', label: 'Make It a Meal (Fries + Soft Drink)', delta: 230 }
        ],
        addonsTitle: 'Cheese & Toppings',
        addons: [
          { id: 'cheddar', label: 'Extra Aged Cheddar Slice', delta: 60 },
          { id: 'jalapeno', label: 'Crispy Jalapeños & Caramelized Onions', delta: 50 },
          { id: 'bacon', label: 'Smoked Turkey Bacon Strips', delta: 110 },
          { id: 'sauce', label: 'Side of Signature Smash Sauce', delta: 40 }
        ]
      };
    }

    /* =========================================================================
       2. FOOD PHOTOGRAPHY WITH OFFLINE INLINE SVG FALLBACK
       ========================================================================= */
    function renderFoodPhoto(imageUrl, altText, artType, fallbackSize = 96) {
      const burgerIndex = featuredDishes.findIndex(d => d.name === altText);
      if (burgerIndex >= 0) return burgerPhoto(burgerIndex);
      if (!imageUrl) return renderFoodArtSVG(artType, fallbackSize);
      return `<img class="food-photo" src="${escapeHtml(imageUrl)}" alt="${escapeHtml(altText)}" loading="lazy" onerror="this.outerHTML=renderFoodArtSVG('${escapeHtml(artType)}', ${fallbackSize})" />`;
    }

    function renderFoodArtSVG(artType, size = 96) {
      switch (artType) {
        case 'burger':
          return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="#FFEDD5"/>
            <path d="M22 46c0-15 12-26 28-26s28 11 28 26H22Z" fill="#F59E0B"/>
            <circle cx="38" cy="34" r="2" fill="#FEF3C7"/><circle cx="52" cy="30" r="2" fill="#FEF3C7"/><circle cx="62" cy="37" r="2" fill="#FEF3C7"/>
            <rect x="19" y="46" width="62" height="7" rx="3.5" fill="#16A34A"/>
            <rect x="20" y="53" width="60" height="9" rx="4" fill="#78350F"/>
            <path d="M26 53l8 6 8-6 8 6 8-6 8 6 8-6" fill="#FACC15"/>
            <rect x="22" y="63" width="56" height="12" rx="6" fill="#D97706"/>
          </svg>`;
        case 'pizza':
          return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="#FEE2E2"/>
            <path d="M50 18 82 76a52 52 0 0 1-64 0L50 18Z" fill="#FACC15" stroke="#EA580C" stroke-width="4" stroke-linejoin="round"/>
            <path d="M22 72c18 9 38 9 56 0" stroke="#D97706" stroke-width="8" stroke-linecap="round"/>
            <circle cx="50" cy="42" r="5" fill="#DC2626"/>
            <circle cx="40" cy="58" r="5" fill="#DC2626"/>
            <circle cx="60" cy="59" r="5" fill="#DC2626"/>
            <ellipse cx="50" cy="54" rx="4" ry="2.2" fill="#16A34A"/>
          </svg>`;
        case 'bowl':
          return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="#FEF9C3"/>
            <path d="M20 48h60c0 18-13 30-30 30S20 66 20 48Z" fill="#C2410C"/>
            <ellipse cx="50" cy="48" rx="30" ry="9" fill="#FDE047"/>
            <circle cx="40" cy="46" r="5" fill="#EA580C"/>
            <circle cx="56" cy="44" r="4.5" fill="#DC2626"/>
            <circle cx="49" cy="50" r="4" fill="#16A34A"/>
            <path d="M38 30c-2-5 2-8 0-12M52 28c-2-5 2-8 0-12M64 31c-2-5 2-8 0-12" stroke="#D97706" stroke-width="2.2" stroke-linecap="round"/>
          </svg>`;
        case 'salad':
          return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="#DCFCE7"/>
            <path d="M20 50h60c0 17-13 28-30 28S20 67 20 50Z" fill="#15803D"/>
            <circle cx="37" cy="44" r="10" fill="#4ADE80"/>
            <circle cx="52" cy="41" r="11" fill="#22C55E"/>
            <circle cx="64" cy="45" r="9" fill="#86EFAC"/>
            <circle cx="44" cy="47" r="4.5" fill="#EF4444"/>
            <circle cx="58" cy="48" r="4.5" fill="#F59E0B"/>
          </svg>`;
        case 'ramen':
          return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="#DBEAFE"/>
            <path d="M20 48h60c0 18-13 29-30 29S20 66 20 48Z" fill="#1E293B"/>
            <ellipse cx="50" cy="48" rx="28" ry="8" fill="#FBBF24"/>
            <circle cx="40" cy="47" r="6" fill="#FFFFFF"/><circle cx="40" cy="47" r="3" fill="#F97316"/>
            <path d="M48 25 76 42M54 21 79 38" stroke="#9A3412" stroke-width="3" stroke-linecap="round"/>
          </svg>`;
        case 'fries':
          return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="#FEF3C7"/>
            <rect x="31" y="24" width="7" height="32" rx="3" fill="#FACC15"/>
            <rect x="41" y="20" width="7" height="36" rx="3" fill="#F59E0B"/>
            <rect x="51" y="22" width="7" height="34" rx="3" fill="#FACC15"/>
            <rect x="61" y="27" width="7" height="30" rx="3" fill="#F59E0B"/>
            <path d="M27 46h46l-6 31H33l-6-31Z" fill="#DC2626"/>
          </svg>`;
        case 'drink':
          return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="#E0F2FE"/>
            <path d="M55 18 49 36" stroke="#EA580C" stroke-width="4" stroke-linecap="round"/>
            <path d="M34 36h32l-4 42H38l-4-42Z" fill="#F97316"/>
            <rect x="32" y="32" width="36" height="6" rx="3" fill="#FFFFFF"/>
            <circle cx="46" cy="55" r="4" fill="#FED7AA"/><circle cx="55" cy="64" r="3" fill="#FED7AA"/>
          </svg>`;
        case 'dessert':
        default:
          return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <circle cx="50" cy="50" r="44" fill="#FCE7F3"/>
            <rect x="26" y="48" width="48" height="24" rx="6" fill="#78350F"/>
            <path d="M26 48c0-6 48-6 48 0v5c-6 4-12-2-18 2s-12-3-18 1-12-3-12-3v-5Z" fill="#EC4899"/>
            <circle cx="50" cy="36" r="6" fill="#DC2626"/>
          </svg>`;
      }
    }

    /* =========================================================================
       3. STATE MANAGEMENT & PERSISTENCE
       ========================================================================= */
    const STORAGE_KEY = 'gikibite_hci_pkr_v1';

    const DEFAULT_STATE = {
      activeScreen: 'home',
      selectedRestaurantId: 'burger-barn',
      selectedDishId: 'bb-smash',
      editingCartIndex: null,
      homeCategory: 'all',
      homeSearch: '',
      homeSort: 'recommended',
      favOnly: false,
      menuCategory: 'All',
      menuSearch: '',
      vegOnly: false,
      favorites: ['burger-barn', 'saffron-spice'],
      addresses: [
        'Campus Hostel Block B, Room 204',
        'Faculty of Computing, Main Reception',
        'House 14, Street 6, Sector F-8'
      ],
      selectedAddress: 'Campus Hostel Block B, Room 204',
      cart: [],
      appliedPromo: null,
      paymentMethod: 'cod',
      tipAmount: 0,
      activeOrder: null,
      pastOrders: [
        {
          id: 'CD-4791',
          date: 'Dec 06, 2026 • 8:15 PM',
          restaurantId: 'saffron-spice',
          restaurantName: 'Quetta Kitchen',
          total: 920,
          status: 'Delivered',
          rating: 5,
          items: [
            { dishId: 'ss-biryani', qty: 1 },
            { dishId: 'ss-lassi', qty: 1 }
          ]
        },
        {
          id: 'CD-4740',
          date: 'Dec 02, 2026 • 1:20 PM',
          restaurantId: 'burger-barn',
          restaurantName: 'Burger Lab',
          total: 850,
          status: 'Delivered',
          rating: 0,
          items: [
            { dishId: 'bb-smash', qty: 1 },
            { dishId: 'bb-fries', qty: 1 }
          ]
        }
      ],
      a11y: {
        dark: false,
        largeText: false,
        reduceMotion: false
      }
    };

    let state = loadState();
    let customDraft = {
      sizeId: '',
      addons: [],
      spice: 'Medium',
      notes: '',
      qty: 1
    };
    let lastRemovedBackup = null;
    let ratingTargetOrderId = null;
    let pendingStarValue = 5;

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return structuredClone(DEFAULT_STATE);
        const parsed = JSON.parse(raw);
        return { ...structuredClone(DEFAULT_STATE), ...parsed };
      } catch {
        return structuredClone(DEFAULT_STATE);
      }
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Ignore storage quota issues in restricted browsing modes
      }
    }

    function resetDemoData() {
      state = structuredClone(DEFAULT_STATE);
      saveState();
      applyA11yClasses();
      renderAll();
      showToast('Demo data restored to default state.');
    }

    /* =========================================================================
       4. NAVIGATION & MODAL HELPERS
       ========================================================================= */
    function navigateTo(screenId, opts = {}) {
      if (opts.restaurantId) {
        state.selectedRestaurantId = opts.restaurantId;
        state.menuCategory = 'All';
        state.menuSearch = '';
      }
      if (opts.dishId) {
        state.selectedDishId = opts.dishId;
      }

      if (screenId === 'customize') {
        initCustomizeDraft(opts.editCartIndex ?? null);
      }

      if (screenId === 'checkout' && state.cart.length === 0) {
        showToast('Add at least one item before checking out.');
        screenId = 'cart';
      }

      document.querySelectorAll('.toast').forEach(t=>{if(!t.querySelector('button')) t.remove()});
      state.activeScreen = screenId;
      saveState();

      document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
      const target = document.getElementById(`screen-${screenId}`);
      if (target) target.classList.add('active');

      // Update active nav highlighting (customize highlights Menu tab; checkout highlights Cart tab)
      const navGroup = screenId === 'customize' ? 'menu' : screenId === 'checkout' ? 'cart' : screenId;
      document.querySelectorAll('[data-nav]').forEach(btn => {
        if(btn.dataset.nav === navGroup) btn.setAttribute('aria-current','page');
        else btn.removeAttribute('aria-current');
        btn.classList.toggle('active', btn.dataset.nav === navGroup);
      });
      document.querySelectorAll('[data-jump]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.jump === screenId);
      });

      renderCurrentScreen();
      if (target) {
        target.tabIndex = -1;
        target.focus({preventScroll:true});
        document.title = 'GIKIBite · ' + ({home:'Discover',account:'Orders',track:'Tracking'}[screenId] || screenId);
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    function openModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.opener = document.activeElement;
      el.classList.add('open');
      el.querySelector('button, input, textarea')?.focus();
    }

    function closeModal(id) {
      const el = document.getElementById(id);
      if (!el?.classList.contains('open')) return;
      el.classList.remove('open');
      el.opener?.focus();
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach(m => closeModal(m.id));
      }
      const modal = document.querySelector('.modal-backdrop.open');
      if (modal) {
        if(e.key === 'Tab') {
          const controls = [...modal.querySelectorAll('button,input,textarea,select,a[href]')].filter(x=>!x.disabled && x.getClientRects().length);
          if(document.activeElement === (e.shiftKey ? controls[0] : controls.at(-1))){
            e.preventDefault();
            (e.shiftKey ? controls.at(-1) : controls[0])?.focus();
          }
        }
        return;
      }
      if (e.key === '/' && state.activeScreen === 'home' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        browseKitchens();
        document.getElementById('home-search-input')?.focus({preventScroll:true});
      }
    });

    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('open');
      });
    });

    function showToast(message, undoCallback = null) {
      const region = document.getElementById('toast-region');
      while (region.children.length >= 2) {
        region.firstElementChild.remove();
      }
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
      if (undoCallback) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'toast-undo';
        btn.textContent = 'Undo';
        btn.onclick = () => {
          undoCallback();
          toast.remove();
        };
        toast.appendChild(btn);
      }
      region.appendChild(toast);
      setTimeout(() => toast.remove(), undoCallback ? 5000 : 2800);
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function formatMoney(num) {
      return 'PKR ' + Number(num).toLocaleString('en-PK', {maximumFractionDigits:0});
    }

    /* =========================================================================
       5. SCREEN 1: HOME & DISCOVERY RENDERING
       ========================================================================= */
    // Featured items are the same menu records used by customization and checkout.
    const featuredKitchen = RESTAURANTS.find(r => r.id === 'burger-barn');
    const featuredDishes = ['bb-peri','bb-smash','bb-truffle'].map(id =>
      featuredKitchen.items.find(dish => dish.id === id));
    let featuredIndex = 1;

    function browseKitchens() {
      if (state.activeScreen !== 'home') navigateTo('home');
      const list = document.getElementById('kitchen-list');
      list.focus({preventScroll: true});
      list.scrollIntoView({block:'start', behavior:'instant'});
    }

    function orderFeatured() {
      navigateTo('customize', {restaurantId:featuredKitchen.id, dishId:featuredDishes[featuredIndex].id});
    }

    function burgerPhoto(index) {
      return `<span aria-hidden="true" class="burger-photo burger-${index}"></span>`;
    }

    function burgerStamp(index) {
      const label = ['PERI PERI','CLASSIC','TRUFFLE'][index];
      return `<svg class="food-stamp stamp-${index}" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="49" fill="var(--sticker)"/>
        <defs>
          <path id="top-${index}" d="M14 51a36 36 0 1 1 72 0"/>
          <path id="bottom-${index}" d="M6 51a44 44 0 0 0 88 0"/>
        </defs>
        <text><textPath href="#top-${index}" startOffset="50%">${label}</textPath></text>
        <text><textPath href="#bottom-${index}" startOffset="50%">${label}</textPath></text>
        <g fill="currentColor"><path id="spark-${index}" d="M11 43l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><use href="#spark-${index}" x="78"/></g>
        <g stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">
          <path fill="#ffcf4c" d="M23 49C23 22 77 22 77 49Z M24 60h52q0 12-12 12H36Q24 72 24 60Z"/>
          <rect x="22" y="52" width="56" height="9" rx="4" fill="#ed5033"/>
          <path d="M22 50h56l-16 8-11-6-13 5z" fill="#fff8de"/>
          <path d="M39 39v3m21-3v3m-14 0q4 5 8 0" fill="none"/>
        </g>
      </svg>`;
    }

    function initShowcase() {
      const row = document.getElementById('specials');
      row.innerHTML = featuredDishes.map((dish,i) => `
        <button class="special" type="button" data-feature="${i}">
          <span class="art-wrap">${burgerPhoto(i)}${burgerStamp(i)}</span>
          <span class="special-name">${escapeHtml(dish.name)}</span>
          <span class="special-ingredients">${escapeHtml(dish.desc)}</span>
          <span class="special-price">${formatMoney(dish.price)}<span class="special-store">${escapeHtml(featuredKitchen.name)} · ${escapeHtml(featuredKitchen.etaLabel)}</span></span>
        </button>`).join('');
      document.getElementById('special-dots').innerHTML = featuredDishes.map((dish,i) =>
        `<button type="button" data-dot="${i}" aria-label="Show ${escapeHtml(dish.name)}"></button>`).join('');
      const showcase = document.querySelector('.showcase');
      showcase.addEventListener('click', event => {
        const btn = event.target.closest('[data-feature],[data-dot]');
        if (!btn) return;
        const index = Number(btn.dataset.feature ?? btn.dataset.dot);
        if (index === featuredIndex && btn.hasAttribute('data-feature')) orderFeatured();
        else rotateSpecial(index - featuredIndex);
      });
      showcase.addEventListener('keydown', e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        rotateSpecial(e.key === 'ArrowLeft' ? -1 : 1);
        if (e.target.matches('[data-dot]')) showcase.querySelector('[aria-pressed=true]').focus({preventScroll:true});
        if (e.target.matches('[data-feature]')) row.querySelector('.center').focus({preventScroll:true});
      });
      let start;
      row.addEventListener('touchstart', e => {start = e.touches[0]}, {passive:true});
      row.addEventListener('touchend', e => {
        if (!start) return;
        const end = e.changedTouches[0];
        const dx = end.clientX - start.clientX;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
          if (e.cancelable) e.preventDefault();
          rotateSpecial(dx < 0 ? 1 : -1);
        }
        start = null;
      });
      rotateSpecial(0);
    }

    function rotateSpecial(delta) {
      featuredIndex = (featuredIndex + delta + featuredDishes.length) % featuredDishes.length;
      const current = featuredDishes[featuredIndex];
      document.querySelectorAll('[data-feature]').forEach((btn,i) => {
        const position = ['center','right','left'][(i - featuredIndex + 3) % 3];
        const dish = featuredDishes[i];
        btn.className = 'special ' + position;
        btn.setAttribute('aria-label', (i === featuredIndex ? 'Customize ' : 'Show ') + dish.name + ', ' + formatMoney(dish.price));
      });
      document.querySelectorAll('[data-dot]').forEach((btn,i) => btn.setAttribute('aria-pressed',i === featuredIndex));
      document.getElementById('featured-announcement').textContent =
        `${current.name}, ${formatMoney(current.price)}, ${featuredKitchen.name}, ${featuredKitchen.etaLabel}`;
      document.getElementById('order-featured').setAttribute('aria-label', 'Order now · ' + current.name);
    }

    function renderHome() {
      // Categories
      const catRow = document.getElementById('category-chips');
      catRow.innerHTML = CATEGORIES.map(cat => `
        <button type="button" aria-pressed="${state.homeCategory === cat.id}" class="filter-chip ${state.homeCategory === cat.id ? 'active' : ''}" onclick="setHomeCategory('${cat.id}')">
          ${cat.id === 'all' ? '' : `<img src="${RESTAURANTS.find(r=>r.category===cat.id).image}" alt="">`}
          ${escapeHtml(cat.label)}
        </button>
      `).join('');

      document.getElementById('fav-filter-btn').setAttribute('aria-pressed',state.favOnly);
      document.getElementById('fav-filter-btn').classList.toggle('active', state.favOnly);
      document.getElementById('home-sort-select').value = state.homeSort;
      const searchInput = document.getElementById('home-search-input');
      if (searchInput.value !== state.homeSearch) searchInput.value = state.homeSearch;
      document.getElementById('home-search-clear').classList.toggle('visible', state.homeSearch.length > 0);

      const q = state.homeSearch.trim().toLowerCase();
      let list = RESTAURANTS.filter(r => {
        const matchesCat = state.homeCategory === 'all' || r.category === state.homeCategory;
        const matchesFav = !state.favOnly || state.favorites.includes(r.id);
        const matchesSearch = !q ||
          r.name.toLowerCase().includes(q) ||
          r.cuisine.toLowerCase().includes(q) ||
          r.items.some(i => i.name.toLowerCase().includes(q));
        return matchesCat && matchesFav && matchesSearch;
      });

      if (state.homeSort === 'rating') list.sort((a, b) => b.rating - a.rating);
      else if (state.homeSort === 'fastest') list.sort((a, b) => a.etaMin - b.etaMin);
      else if (state.homeSort === 'fee') list.sort((a, b) => a.deliveryFee - b.deliveryFee);

      document.getElementById('restaurants-count-label').textContent =
        `Showing ${list.length} of ${RESTAURANTS.length} kitchens`;

      const grid = document.getElementById('restaurant-grid');
      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1/-1;">
            <h3>No matching kitchens found</h3>
            <p class="section-subtitle" style="margin:8px 0 16px;">Try clearing your search term or switching back to All Kitchens.</p>
            <button type="button" class="btn btn-primary" onclick="clearHomeFilters()">Reset Filters</button>
          </div>
        `;
        return;
      }

      grid.innerHTML = list.map(r => {
        const isFav = state.favorites.includes(r.id);
        const feeText = r.deliveryFee === 0 ? 'Free delivery' : `${formatMoney(r.deliveryFee)} delivery`;
        return `
          <article class="card restaurant-card" tabindex="0" role="button" aria-label="Open ${escapeHtml(r.name)} menu, delivery in ${escapeHtml(r.etaLabel)}"
            onclick="navigateTo('menu', { restaurantId: '${r.id}' })"
            onkeydown="if(event.target===this && (event.key==='Enter'||event.key===' ')){event.preventDefault();navigateTo('menu',{restaurantId:'${r.id}'})}">
            <div class="rest-thumb" style="background: linear-gradient(135deg, ${r.palette[0]} 0%, #FFFFFF 100%);">
              ${renderFoodPhoto(r.image, r.name, r.artType, 108)}
              <span class="rest-eta-badge">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
                Delivery in ${escapeHtml(r.etaLabel)}
              </span>
              <button type="button" class="fav-btn ${isFav ? 'is-fav' : ''}" aria-label="${isFav ? 'Remove from saved' : 'Save restaurant'}"
                onclick="event.stopPropagation(); toggleFavorite('${r.id}')">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2">
                  <path d="M12 21s-7-4.5-9.2-9A5.4 5.4 0 0 1 12 6.5 5.4 5.4 0 0 1 21.2 12C19 16.5 12 21 12 21Z"/>
                </svg>
              </button>
            </div>
            <div class="rest-body">
              <div class="rest-top">
                <h3 class="rest-name">${escapeHtml(r.name)}</h3>
                <span class="rating-badge" aria-label="Rated ${r.rating} out of 5">★ ${r.rating.toFixed(1)}</span>
              </div>
              <p class="rest-meta">${escapeHtml(r.cuisine)}</p>
              <div class="rest-footer">
                <span>${feeText} • Min ${formatMoney(r.minOrder)}</span>
                <span class="pill pill-neutral">${escapeHtml(r.badge)}</span>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    function setHomeCategory(catId) {
      state.homeCategory = catId;
      saveState();
      renderHome();
      document.querySelector('#category-chips [aria-pressed=true]')?.focus({preventScroll:true});
    }

    function toggleFavOnlyFilter() {
      state.favOnly = !state.favOnly;
      saveState();
      renderHome();
    }

    function toggleFavorite(restId) {
      const idx = state.favorites.indexOf(restId);
      if (idx >= 0) {
        state.favorites.splice(idx, 1);
        showToast('Removed from saved kitchens.');
      } else {
        state.favorites.push(restId);
        showToast('Saved to favorites!');
      }
      saveState();
      renderHome();
    }

    function clearHomeFilters() {
      state.homeCategory = 'all';
      state.homeSearch = '';
      state.favOnly = false;
      saveState();
      renderHome();
    }

    async function copyPromoCode(code) {
      try { await navigator.clipboard.writeText(code); } catch {
        return showToast('Select '+code+' in your cart to apply the offer.');
      }
      showToast(`Promo code ${code} copied! Apply it in your Cart.`);
    }

    /* =========================================================================
       6. SCREEN 2: RESTAURANT MENU RENDERING
       ========================================================================= */
    function getSelectedRestaurant() {
      return RESTAURANTS.find(r => r.id === state.selectedRestaurantId) || RESTAURANTS[0];
    }

    function findDishById(dishId) {
      for (const r of RESTAURANTS) {
        const found = r.items.find(i => i.id === dishId);
        if (found) return { restaurant: r, dish: found };
      }
      return { restaurant: RESTAURANTS[0], dish: RESTAURANTS[0].items[0] };
    }

    function renderMenu() {
      const rest = getSelectedRestaurant();
      document.getElementById('crumb-rest-name').textContent = rest.name;

      const feeText = rest.deliveryFee === 0 ? 'Free Delivery' : `${formatMoney(rest.deliveryFee)} Delivery Fee`;
      document.getElementById('menu-hero-container').innerHTML = `
        <div class="menu-hero-art" style="background:linear-gradient(135deg, ${rest.palette[0]} 0%, #FFFFFF 100%);">
          ${renderFoodPhoto(rest.image, rest.name, rest.artType, 96)}
        </div>
        <div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:6px;">
            <h1 id="menu-rest-name">${escapeHtml(rest.name)}</h1>
            <span class="rating-badge">★ ${rest.rating.toFixed(1)} (${rest.reviews}+)</span>
          </div>
          <p class="section-subtitle" style="margin-bottom:8px;">${escapeHtml(rest.cuisine)}</p>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <span class="pill pill-info">ETA ${escapeHtml(rest.etaLabel)}</span>
            <span class="pill pill-success">${feeText}</span>
            <span class="pill pill-neutral">Min order ${formatMoney(rest.minOrder)}</span>
          </div>
        </div>
        <div>
          <button type="button" class="btn btn-secondary btn-sm" onclick="browseKitchens()">← All Kitchens</button>
        </div>
      `;

      const menuCats = ['All', ...new Set(rest.items.map(i => i.category))];
      if (!menuCats.includes(state.menuCategory)) state.menuCategory = 'All';

      document.getElementById('menu-cat-tabs').innerHTML = menuCats.map(c => `
        <button type="button" aria-pressed="${state.menuCategory === c}" class="filter-chip ${state.menuCategory === c ? 'active' : ''}" onclick="setMenuCategory('${c}')">
          ${c === 'All' ? '' : `<img src="${rest.items.find(d=>d.category===c).image}" alt="">`}
          ${escapeHtml(c)}
        </button>
      `).join('');

      document.getElementById('veg-filter-btn').setAttribute('aria-pressed',state.vegOnly);
      document.getElementById('veg-filter-btn').classList.toggle('active', state.vegOnly);
      document.getElementById('menu-search-input').value = state.menuSearch;

      const q = state.menuSearch.trim().toLowerCase();
      const filtered = rest.items.filter(item => {
        const matchCat = state.menuCategory === 'All' || item.category === state.menuCategory;
        const matchVeg = !state.vegOnly || item.veg;
        const matchSearch = !q || item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
        return matchCat && matchVeg && matchSearch;
      });

      const grid = document.getElementById('menu-items-grid');
      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1/-1;">
            <h3>No dishes match your filter</h3>
            <p class="section-subtitle" style="margin:8px 0 14px;">Try disabling the Vegetarian filter or clearing your search.</p>
            <button type="button" class="btn btn-primary btn-sm" onclick="resetMenuFilters()">Show All Dishes</button>
          </div>
        `;
      } else {
        grid.innerHTML = filtered.map(item => `
          <article class="card dish-card">
            <div class="dish-info">
              <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
                ${item.popular ? '<span class="pill pill-warning">Popular</span>' : ''}
                ${item.veg ? '<span class="pill pill-success">Veg</span>' : ''}
                ${item.spicy ? '<span class="pill pill-danger">Spicy</span>' : ''}
              </div>
              <h3 class="dish-title">${escapeHtml(item.name)}</h3>
              <p class="dish-desc">${escapeHtml(item.desc)}</p>
              <div class="dish-price-row">
                <span class="dish-price">${formatMoney(item.price)}</span>
                <span class="field-hint">${escapeHtml(item.calories)}</span>
              </div>
            </div>
            <div class="dish-media">
              <div class="dish-art-box" style="background:var(--bg-subtle);">
                ${renderFoodPhoto(item.image, item.name, item.artType, 76)}
              </div>
              ${item.customizable
                ? `<button type="button" class="btn btn-primary btn-sm btn-block" onclick="navigateTo('customize', { restaurantId: '${rest.id}', dishId: '${item.id}' })">Customize</button>`
                : `<button type="button" class="btn btn-secondary btn-sm btn-block" onclick="quickAddDish('${rest.id}', '${item.id}')">+ Quick Add</button>`
              }
            </div>
          </article>
        `).join('');
      }

      updateCartBadges();
    }

    function setMenuCategory(cat) {
      state.menuCategory = cat;
      saveState();
      renderMenu();
      document.querySelector('#menu-cat-tabs [aria-pressed=true]')?.focus({preventScroll:true});
    }

    function toggleVegOnly() {
      state.vegOnly = !state.vegOnly;
      saveState();
      renderMenu();
    }

    function resetMenuFilters() {
      state.menuCategory = 'All';
      state.vegOnly = false;
      state.menuSearch = '';
      saveState();
      renderMenu();
    }

    function quickAddDish(restId, dishId) {
      const rest = RESTAURANTS.find(r => r.id === restId);
      const dish = rest?.items.find(i => i.id === dishId);
      if (!rest || !dish) return;

      addToCartEntry({
        uid: `item-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
        restaurantId: rest.id,
        restaurantName: rest.name,
        dishId: dish.id,
        image: dish.image,
        name: dish.name,
        artType: dish.artType,
        basePrice: dish.price,
        sizeId: 'standard',
        sizeLabel: 'Standard Portion',
        sizeDelta: 0,
        addons: [],
        spice: dish.spicy ? 'Medium' : 'Mild',
        notes: '',
        qty: 1
      });
    }

    /* =========================================================================
       7. SCREEN 3: DISH CUSTOMIZATION RENDERING
       ========================================================================= */
    function initCustomizeDraft(editIndex) {
      state.editingCartIndex = editIndex;
      if (editIndex !== null && state.cart[editIndex]) {
        const existing = state.cart[editIndex];
        state.selectedRestaurantId = existing.restaurantId;
        state.selectedDishId = existing.dishId;
        customDraft = {
          sizeId: existing.sizeId,
          addons: existing.addons.map(a => a.id),
          spice: existing.spice || 'Medium',
          notes: existing.notes || '',
          qty: existing.qty
        };
      } else {
        const { dish } = findDishById(state.selectedDishId);
        const schema = getCustomizationSchema(dish);
        customDraft = {
          sizeId: schema.sizes[0].id,
          addons: [],
          spice: dish.spicy ? 'Hot' : 'Medium',
          notes: '',
          qty: 1
        };
      }
    }

    function renderCustomize() {
      const { restaurant, dish } = findDishById(state.selectedDishId);
      const schema = getCustomizationSchema(dish);

      if (!schema.sizes.some(s => s.id === customDraft.sizeId)) {
        customDraft.sizeId = schema.sizes[0].id;
      }

      document.getElementById('custom-crumb-rest').textContent = restaurant.name;
      document.getElementById('custom-crumb-dish').textContent = dish.name;

      document.getElementById('customize-preview-pane').innerHTML = `
        <div class="customize-art-stage" style="background:linear-gradient(135deg, ${restaurant.palette[0]} 0%, var(--bg-muted) 100%);">
          ${renderFoodPhoto(dish.image, dish.name, dish.artType, 164)}
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
          <span class="pill pill-neutral">${escapeHtml(restaurant.name)}</span>
          <span class="pill pill-info">${escapeHtml(dish.calories)}</span>
        </div>
        <h1 id="custom-dish-title" style="font-size:1.45rem; margin-bottom:8px;">${escapeHtml(dish.name)}</h1>
        <p class="section-subtitle" style="margin-bottom:12px;">${escapeHtml(dish.desc)}</p>
        <div class="pill pill-warning" style="border-radius:8px; width:100%; padding:8px 12px;">
          Allergens: ${escapeHtml(dish.allergens)}
        </div>
      `;

      const spiceOptions = ['Mild', 'Medium', 'Hot', 'Extra Hot'];
      document.getElementById('customize-options-container').innerHTML = `
        <div class="option-section">
          <div class="option-header">
            <h2 style="font-size:1.1rem;">${escapeHtml(schema.sizeTitle)}</h2>
            <span class="pill pill-info">Required</span>
          </div>
          <div class="choice-list" role="radiogroup" aria-label="${escapeHtml(schema.sizeTitle)}">
            ${schema.sizes.map(sz => {
              const selected = customDraft.sizeId === sz.id;
              return `
                <label class="choice-item ${selected ? 'selected' : ''}">
                  <span class="choice-left">
                    <input type="radio" name="dish-size" value="${sz.id}" ${selected ? 'checked' : ''} onchange="setCustomSize('${sz.id}')" />
                    <span>${escapeHtml(sz.label)}</span>
                  </span>
                  <strong>${sz.delta > 0 ? `+${formatMoney(sz.delta)}` : 'Included'}</strong>
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <div class="option-section">
          <div class="option-header">
            <h2 style="font-size:1.1rem;">${escapeHtml(schema.addonsTitle)}</h2>
            <span class="pill pill-neutral">Optional</span>
          </div>
          <div class="choice-list">
            ${schema.addons.map(ad => {
              const checked = customDraft.addons.includes(ad.id);
              return `
                <label class="choice-item ${checked ? 'selected' : ''}">
                  <span class="choice-left">
                    <input type="checkbox" value="${ad.id}" ${checked ? 'checked' : ''} onchange="toggleCustomAddon('${ad.id}')" />
                    <span>${escapeHtml(ad.label)}</span>
                  </span>
                  <strong>+${formatMoney(ad.delta)}</strong>
                </label>
              `;
            }).join('')}
          </div>
        </div>

        <div class="option-section">
          <div class="option-header">
            <h2 style="font-size:1.1rem;">Spice Level</h2>
            <span class="field-hint">${escapeHtml(customDraft.spice)}</span>
          </div>
          <div class="spice-segmented" role="group" aria-label="Spice level">
            ${spiceOptions.map(sp => `
              <button type="button" class="spice-btn ${customDraft.spice === sp ? 'active' : ''}" onclick="setCustomSpice('${sp}')">${sp}</button>
            `).join('')}
          </div>
        </div>
      `;

      const notesEl = document.getElementById('kitchen-notes');
      notesEl.value = customDraft.notes;
      document.getElementById('notes-counter').textContent = `${customDraft.notes.length} / 120`;

      updateCustomizeTotal();
    }

    function setCustomSize(sizeId) {
      customDraft.sizeId = sizeId;
      renderCustomize();
    }

    function toggleCustomAddon(addonId) {
      const idx = customDraft.addons.indexOf(addonId);
      if (idx >= 0) customDraft.addons.splice(idx, 1);
      else customDraft.addons.push(addonId);
      renderCustomize();
    }

    function setCustomSpice(spice) {
      customDraft.spice = spice;
      renderCustomize();
    }

    function changeCustomQty(delta) {
      customDraft.qty = Math.max(1, Math.min(20, customDraft.qty + delta));
      updateCustomizeTotal();
    }

    function updateCustomizeTotal() {
      const { dish } = findDishById(state.selectedDishId);
      const schema = getCustomizationSchema(dish);
      const chosenSize = schema.sizes.find(s => s.id === customDraft.sizeId) || schema.sizes[0];
      const addonsSum = schema.addons
        .filter(a => customDraft.addons.includes(a.id))
        .reduce((sum, a) => sum + a.delta, 0);

      const unitPrice = dish.price + chosenSize.delta + addonsSum;
      const total = unitPrice * customDraft.qty;

      document.getElementById('custom-qty-val').textContent = customDraft.qty;
      document.getElementById('custom-qty-minus').disabled = customDraft.qty <= 1;
      document.getElementById('custom-submit-btn').textContent =
        state.editingCartIndex !== null
          ? `Update Cart Item — ${formatMoney(total)}`
          : `Add ${customDraft.qty} to cart · ${formatMoney(total)}`;
    }

    function submitCustomization(e) {
      e.preventDefault();
      const { restaurant, dish } = findDishById(state.selectedDishId);
      const schema = getCustomizationSchema(dish);
      const chosenSize = schema.sizes.find(s => s.id === customDraft.sizeId) || schema.sizes[0];
      const chosenAddons = schema.addons.filter(a => customDraft.addons.includes(a.id));

      const entry = {
        uid: `item-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        dishId: dish.id,
        image: dish.image,
        name: dish.name,
        artType: dish.artType,
        basePrice: dish.price,
        sizeId: chosenSize.id,
        sizeLabel: chosenSize.label,
        sizeDelta: chosenSize.delta,
        addons: chosenAddons,
        spice: customDraft.spice,
        notes: document.getElementById('kitchen-notes').value.trim(),
        qty: customDraft.qty
      };

      if (state.editingCartIndex !== null && state.cart[state.editingCartIndex]) {
        entry.uid = state.cart[state.editingCartIndex].uid;
        state.cart[state.editingCartIndex] = entry;
        state.editingCartIndex = null;
        saveState();
        updateCartBadges(true);
        showToast(`Updated ${dish.name} in cart.`);
        navigateTo('cart');
      } else {
        addToCartEntry(entry);
        navigateTo('menu', { restaurantId: restaurant.id });
      }
    }

    function addToCartEntry(entry) {
      // If cart contains another restaurant, alert & replace cleanly after confirmation
      if (state.cart.length > 0 && state.cart[0].restaurantId !== entry.restaurantId) {
        const proceed = confirm(`Your cart currently has items from ${state.cart[0].restaurantName}. Clear previous cart and start a new order from ${entry.restaurantName}?`);
        if (!proceed) return;
        state.cart = [];
        state.appliedPromo = null;
      }
      state.cart.push(entry);
      saveState();
      updateCartBadges(true);
      showToast(`Added ${entry.qty}x ${entry.name} to cart.`);
    }

    /* =========================================================================
       8. SCREEN 4: CART & PROMO CODE LOGIC
       ========================================================================= */
    function computeTotals() {
      const subtotal = state.cart.reduce((sum, item) => {
        const addonsCost = (item.addons || []).reduce((s, a) => s + a.delta, 0);
        return sum + (item.basePrice + item.sizeDelta + addonsCost) * item.qty;
      }, 0);

      const rest = state.cart.length > 0
        ? RESTAURANTS.find(r => r.id === state.cart[0].restaurantId)
        : null;
      let deliveryFee = rest ? rest.deliveryFee : 0;
      const serviceFee = state.cart.length > 0 ? 50 : 0;

      const savings = Object.values(PROMO_CODES).map(promo => {
        const amount = promo.type === 'percent' ? Math.round(subtotal * promo.value / 100)
          : promo.type === 'flat' ? Math.min(subtotal, promo.value) : deliveryFee;
        return {...promo, amount: subtotal >= promo.minSubtotal ? amount : 0};
      });
      const discount = savings.find(o => o.code === state.appliedPromo)?.amount || 0;
      const bestSaving = Math.max(...savings.map(o => o.amount));

      const tip = state.activeScreen === 'checkout' || state.activeScreen === 'track' ? state.tipAmount : 0;
      const total = Math.max(0, subtotal + deliveryFee - discount) + serviceFee + tip;

      return { savings, bestSaving, subtotal, deliveryFee, serviceFee, discount, tip, total, rest };
    }

    function priceComparison(totals) {
      const original = totals.discount > 0
        ? `<s><span class="sr-only">Before discount </span>${formatMoney(totals.total + totals.discount)}</s>` : '';
      return `<span class="price-pair">${original}<strong>${formatMoney(totals.total)}</strong></span>`;
    }

    function toggleStudentOffer() {
      if (state.appliedPromo === 'GIKI20') removePromo();
      else applyPromoCode('GIKI20');
      document.getElementById('student-offer')?.focus({preventScroll:true});
    }

    function renderCart() {
      const area = document.getElementById('cart-content-area');
      const clearBtn = document.getElementById('clear-cart-btn');

      if (state.cart.length === 0) {
        clearBtn.style.display = 'none';
        document.getElementById('cart-rest-subtitle').textContent = 'Your cart is currently empty.';
        area.innerHTML = `
          <div class="empty-state">
            ${renderFoodArtSVG('burger', 96)}
            <h2 style="margin:12px 0 8px;">Hungry? Your cart is empty</h2>
            <p class="section-subtitle" style="margin-bottom:18px;">Explore local kitchens and customize your favorite meal to get started.</p>
            <button type="button" class="btn btn-primary" onclick="navigateTo('home')">Browse Restaurants</button>
          </div>
        `;
        return;
      }

      clearBtn.style.display = 'inline-flex';
      const totals = computeTotals();
      document.getElementById('cart-rest-subtitle').textContent =
        `Ordering from ${state.cart[0].restaurantName} • Estimated arrival ${totals.rest?.etaLabel || '20–30 min'}`;

      const itemsHtml = state.cart.map((item, idx) => {
        const addonsCost = (item.addons || []).reduce((s, a) => s + a.delta, 0);
        const unit = item.basePrice + item.sizeDelta + addonsCost;
        const line = unit * item.qty;
        const details = [
          item.sizeLabel,
          item.spice ? `Spice: ${item.spice}` : '',
          ...(item.addons || []).map(a => `+ ${a.label}`),
          item.notes ? `Note: "${item.notes}"` : ''
        ].filter(Boolean).join(' • ');

        return `
          <div class="cart-item-row">
            <div class="cart-thumb-box">
              ${renderFoodPhoto(item.image || findDishById(item.dishId).dish.image, item.name, item.artType, 58)}
            </div>
            <div>
              <h3 style="font-size:1.05rem;">${escapeHtml(item.name)}</h3>
              <p class="field-hint" style="margin:4px 0 8px;">${escapeHtml(details)}</p>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button type="button" class="btn btn-ghost btn-sm" onclick="navigateTo('customize', { editCartIndex: ${idx} })">Edit Options</button>
                <button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger);" onclick="removeCartItem(${idx})">Remove</button>
              </div>
            </div>
            <div class="cart-item-actions" style="text-align:right;">
              <div style="font-weight:800; font-family:var(--font-display); margin-bottom:8px;">${formatMoney(line)}</div>
              <div class="stepper">
                <button type="button" onclick="updateCartQty(${idx}, -1)" aria-label="Decrease quantity of ${escapeHtml(item.name)}">-</button>
                <span>${item.qty}</span>
                <button type="button" onclick="updateCartQty(${idx}, 1)" aria-label="Increase quantity of ${escapeHtml(item.name)}">+</button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      const minOrder = totals.rest?.minOrder || 0;
      const belowMin = totals.subtotal < minOrder;
      const eligible = totals.subtotal >= PROMO_CODES.GIKI20.minSubtotal;
      if (state.appliedPromo && !totals.discount) {
        state.appliedPromo = null;
        saveState();
        showToast('Offer removed because this cart no longer qualifies.');
      }
      const applied = eligible && state.appliedPromo === 'GIKI20';
      const offerLabel = applied ? 'Remove GIKI20' : totals.discount ? 'Switch to GIKI20' : 'Apply GIKI20';

      area.innerHTML = `
        <section class="student-deal" aria-label="Student discount">
          <div>
            <h2>Student discount · 20% off</h2>
            <p>${applied ? 'GIKI20 applied. You save ' + formatMoney(totals.discount) + '.' :
              eligible ? 'Save ' + formatMoney(totals.savings.find(o => o.code === 'GIKI20').amount) + ' with GIKI20. One offer per order.' :
              'Add ' + formatMoney(PROMO_CODES.GIKI20.minSubtotal - totals.subtotal) + ' more in food to qualify.'}</p>
          </div>
          <div class="deal-total">Order total ${priceComparison(totals)}</div>
          <button type="button" id="student-offer" class="btn ${applied ? 'btn-secondary' : 'btn-primary'}" onclick="toggleStudentOffer()" ${eligible ? '' : 'disabled'}>${offerLabel}</button>
        </section>
        <div class="two-col-layout">
          <div class="card" style="padding:18px 22px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <h2 style="font-size:1.18rem;">Items (${state.cart.reduce((s, i) => s + i.qty, 0)})</h2>
              <button type="button" class="btn btn-secondary btn-sm" onclick="navigateTo('menu', { restaurantId: '${state.cart[0].restaurantId}' })">+ Add More Items</button>
            </div>
            ${itemsHtml}
          </div>

          <aside class="card" style="padding:22px;">
            <div class="promo-box">
              <label for="promo-input" class="form-label" style="margin-bottom:2px;">
                <span>Promo codes</span>
                ${state.appliedPromo ? '<span class="pill pill-success">Applied</span>' : ''}
              </label>
              <div class="promo-input-row">
                <input id="promo-input" type="text" class="form-control" placeholder="Enter code (e.g. GIKI20)" value="${state.appliedPromo || ''}" style="text-transform:uppercase;" />
                <button type="button" class="btn btn-primary" onclick="applyPromoFromInput()">Apply</button>
              </div>
              <div class="field-error" id="promo-error" style="margin-top:6px;"></div>
              ${state.appliedPromo ? `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:0.86rem; color:var(--success); font-weight:700;">
                  <span>✓ ${escapeHtml(PROMO_CODES[state.appliedPromo].label)}</span>
                  <button type="button" class="crumb-link" style="color:var(--danger);" onclick="removePromo()">Remove</button>
                </div>
              ` : ''}
              <div class="promo-chips">
                ${totals.savings.map(o => `
                  <button type="button" class="promo-suggest-btn" onclick="applyPromoCode('${o.code}')"
                    aria-pressed="${state.appliedPromo === o.code}" ${o.amount ? '' : 'disabled'}>
                    <span>${o.code}${o.amount && o.amount === totals.bestSaving ? ' · Best saving' : ''}</span>
                    <span>${o.amount ? 'Save ' + formatMoney(o.amount) : o.minSubtotal ? 'Min ' + formatMoney(o.minSubtotal) : 'Already free'}</span>
                  </button>`).join('')}
              </div>
            </div>

            <h2 style="font-size:1.15rem; margin-bottom:10px;">Order Summary</h2>
            <div class="summary-row"><span>Subtotal</span><span>${formatMoney(totals.subtotal)}</span></div>
            <div class="summary-row"><span>Delivery Fee</span><span>${totals.deliveryFee === 0 ? 'Free' : formatMoney(totals.deliveryFee)}</span></div>
            <div class="summary-row"><span>Service Fee</span><span>${formatMoney(totals.serviceFee)}</span></div>
            ${totals.discount > 0 ? `<div class="summary-row discount"><span>Promo (${state.appliedPromo})</span><span>-${formatMoney(totals.discount)}</span></div>` : ''}
            <div class="summary-row total"><span>Total</span>${priceComparison(totals)}</div>

            ${belowMin ? `<div class="pill pill-warning" style="margin-top:12px; width:100%; border-radius:8px; padding:8px 12px;">Add ${formatMoney(minOrder - totals.subtotal)} more to meet the ${formatMoney(minOrder)} minimum order.</div>` : ''}

            <button type="button" class="btn btn-primary btn-block" style="margin-top:16px;" ${belowMin ? 'disabled' : ''} onclick="navigateTo('checkout')">
              Proceed to Checkout →
            </button>
          </aside>
        </div>
      `;
    }

    function updateCartQty(idx, delta) {
      const item = state.cart[idx];
      if (!item) return;
      if (item.qty + delta <= 0) {
        removeCartItem(idx);
        return;
      }
      item.qty += delta;
      saveState();
      updateCartBadges(true);
      renderCart();
    }

    function removeCartItem(idx) {
      const removed = state.cart[idx];
      if (!removed) return;
      lastRemovedBackup = { item: removed, index: idx };
      state.cart.splice(idx, 1);
      saveState();
      updateCartBadges();
      renderCart();
      showToast(`Removed ${removed.name} from cart.`, () => {
        if (!lastRemovedBackup) return;
        state.cart.splice(lastRemovedBackup.index, 0, lastRemovedBackup.item);
        lastRemovedBackup = null;
        saveState();
        updateCartBadges(true);
        renderCart();
      });
    }

    function clearCartWithConfirm() {
      if (confirm('Remove all items from your cart?')) {
        state.cart = [];
        state.appliedPromo = null;
        saveState();
        updateCartBadges();
        renderCart();
        showToast('Cart cleared.');
      }
    }

    function applyPromoFromInput() {
      const val = (document.getElementById('promo-input')?.value || '').trim().toUpperCase();
      applyPromoCode(val);
    }

    function applyPromoCode(code) {
      const promoErr = document.getElementById('promo-error');
      const promoInput = document.getElementById('promo-input');
      if (promoErr) {
        promoErr.classList.remove('visible');
        promoInput?.classList.remove('is-invalid');
      }

      if (!code) {
        if (promoErr) {
          promoErr.textContent = 'Please enter a promo code or tap one of the offers below.';
          promoErr.classList.add('visible');
          promoInput?.classList.add('is-invalid');
        }
        return;
      }

      const promo = PROMO_CODES[code];
      if (!promo) {
        if (promoErr) {
          promoErr.textContent = `"${code}" is invalid or expired. Try GIKI20, SAVE200, or FREEDEL.`;
          promoErr.classList.add('visible');
          promoInput?.classList.add('is-invalid');
        }
        return;
      }

      const totals = computeTotals();
      if (totals.subtotal < promo.minSubtotal) {
        if (promoErr) {
          promoErr.textContent = `${code} requires a minimum subtotal of ${formatMoney(promo.minSubtotal)}.`;
          promoErr.classList.add('visible');
          promoInput?.classList.add('is-invalid');
        }
        return;
      }

      state.appliedPromo = code;
      saveState();
      renderCart();
      showToast(`Promo code ${code} applied!`);
    }

    function removePromo() {
      state.appliedPromo = null;
      saveState();
      renderCart();
      showToast('Promo code removed.');
    }

    /* =========================================================================
       9. SCREEN 5: CHECKOUT & VALIDATION
       ========================================================================= */
    function renderCheckout() {
      document.getElementById('co-address').value = state.selectedAddress;
      selectPaymentMethod(state.paymentMethod, false);
      selectTip(state.tipAmount, false);
      renderCheckoutSummary();
    }

    function selectPaymentMethod(method, doSave = true) {
      state.paymentMethod = method;
      if(method !== 'card') ['num','exp','cvv'].forEach((key,i)=>setFieldValidation('co-card-'+key,['err-co-card','err-co-exp','err-co-cvv'][i],true));
      if (doSave) saveState();
      document.querySelectorAll('.pay-tile').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.pay === method);
        btn.setAttribute('aria-pressed', btn.dataset.pay === method);
      });
      document.getElementById('card-fields-box').style.display = method === 'card' ? 'block' : 'none';
      document.getElementById('wallet-fields-box').style.display = method === 'wallet' ? 'block' : 'none';
      document.getElementById('cod-fields-box').style.display = method === 'cod' ? 'block' : 'none';
    }

    function selectTip(amount, doSave = true) {
      state.tipAmount = amount;
      if (doSave) saveState();
      document.querySelectorAll('[data-tip]').forEach(btn => {
        btn.classList.toggle('active', Number(btn.dataset.tip) === amount);
        btn.setAttribute('aria-pressed', Number(btn.dataset.tip) === amount);
      });
      renderCheckoutSummary();
    }

    function renderCheckoutSummary() {
      const totals = computeTotals();
      const card = document.getElementById('checkout-summary-card');
      card.innerHTML = `
        <h2 style="font-size:1.18rem; margin-bottom:12px;">Order Summary</h2>
        <div style="display:flex; flex-direction:column; gap:8px; padding-bottom:12px; margin-bottom:12px; border-bottom:1px solid var(--border-color);">
          ${state.cart.map(i => {
            const unit = i.basePrice + i.sizeDelta + (i.addons || []).reduce((s, a) => s + a.delta, 0);
            return `<div style="display:flex; justify-content:space-between; gap:10px; font-size:0.93rem;">
              <span><strong>${i.qty}×</strong> ${escapeHtml(i.name)}</span>
              <span>${formatMoney(unit * i.qty)}</span>
            </div>`;
          }).join('')}
        </div>
        <div class="summary-row"><span>Subtotal</span><span>${formatMoney(totals.subtotal)}</span></div>
        <div class="summary-row"><span>Delivery Fee</span><span>${totals.deliveryFee === 0 ? 'Free' : formatMoney(totals.deliveryFee)}</span></div>
        <div class="summary-row"><span>Service Fee</span><span>${formatMoney(totals.serviceFee)}</span></div>
        <div class="summary-row"><span>Rider Tip</span><span>${formatMoney(totals.tip)}</span></div>
        ${totals.discount > 0 ? `<div class="summary-row discount"><span>Promo (${state.appliedPromo})</span><span>-${formatMoney(totals.discount)}</span></div>` : ''}
        <div class="summary-row total"><span>Total Due</span>${priceComparison(totals)}</div>
      `;
      document.getElementById('place-order-btn').textContent = `Place Order (${formatMoney(totals.total)})`;
    }

    function setFieldValidation(inputId, errId, isValid) {
      const input = document.getElementById(inputId);
      const err = document.getElementById(errId);
      if (input) {
        input.setAttribute('aria-invalid', String(!isValid));
        input.setAttribute('aria-describedby',inputId === 'co-phone' ? 'phone-help ' + errId : errId);
      }
      if (input) input.classList.toggle('is-invalid', !isValid);
      if (err) err.classList.toggle('visible', !isValid);
      return isValid;
    }

    function useSamplePhone() {
      const phone = document.getElementById('co-phone');
      phone.value = '03005551234';
      validateMobile();
      phone.focus();
    }

    function validateMobile() {
      const value = document.getElementById('co-phone').value.trim();
      const digits = value.replace(/\D/g, '');
      return setFieldValidation('co-phone', 'err-co-phone',
        /^\+?[\d ()-]+$/.test(value) && digits.length >= 10 && digits.length <= 13);
    }

    document.getElementById('co-phone').addEventListener('input', e => {
      if (e.target.classList.contains('is-invalid') || /[a-z]/i.test(e.target.value)) validateMobile();
    });

    function placeOrder(e) {
      e.preventDefault();
      const nameVal = document.getElementById('co-name').value.trim();

      const addrVal = document.getElementById('co-address').value.trim();

      let valid = true;
      valid = setFieldValidation('co-name', 'err-co-name', nameVal.length >= 2) && valid;
      valid = validateMobile() && valid;
      valid = setFieldValidation('co-address', 'err-co-address', addrVal.length >= 5) && valid;

      if (state.paymentMethod === 'card') {
        const cardDigits = document.getElementById('co-card-num').value.replace(/\D/g, '');
        const expVal = document.getElementById('co-card-exp').value.trim();
        const cvvVal = document.getElementById('co-card-cvv').value.replace(/\D/g, '');
        valid = setFieldValidation('co-card-num', 'err-co-card', cardDigits.length === 16) && valid;
        valid = setFieldValidation('co-card-exp', 'err-co-exp', /^(0[1-9]|1[0-2])\/\d{2}$/.test(expVal) && new Date(2000 + Number(expVal.slice(3)), Number(expVal.slice(0,2)), 1) > new Date()) && valid;
        valid = setFieldValidation('co-card-cvv', 'err-co-cvv', cvvVal.length >= 3 && cvvVal.length <= 4) && valid;
      }

      if (!valid) {
        const firstError = document.querySelector('#checkout-form .is-invalid');
        firstError?.focus({preventScroll:true});
        firstError?.scrollIntoView({block:'center',behavior:'instant'});
        return;
      }

      if(state.activeOrder && state.activeOrder.stage < 3) return showToast('Finish or cancel your current order in Track first.');
      const btn = document.getElementById('place-order-btn');
      if(btn.disabled || !state.cart.length) return;
      const schedule = document.getElementById('co-schedule').value;
      const dropoff = document.getElementById('co-dropoff').value;
      btn.disabled = true;
      btn.textContent = 'Confirming with kitchen...';

      {
        const totals = computeTotals();
        const orderId = `CD-${Math.floor(4900 + Math.random() * 5000)}`;
        const summaryStr = state.cart.map(i => `${i.qty}× ${i.name}`).join(', ');
        const rest = totals.rest || RESTAURANTS[0];

        state.selectedAddress = addrVal;
        state.activeOrder = {
          id: orderId,
          restaurantName: rest.name,
          etaMinutes: rest.etaMin, schedule, dropoff,
          stage: 0,
          itemsSummary: summaryStr,
          total: totals.total,
          address: addrVal,
          courier: { name: 'Bilal Ahmed', vehicle: 'Honda CD-70 • LHR-4921', rating: '4.9' },
          messages: [
            { from: 'courier', text: `Hi ${nameVal.split(' ')[0]}! I am assigned to pick up your ${rest.name} order.` }
          ]
        };

        state.pastOrders.unshift({
          id: orderId,
          date: new Date().toLocaleString('en-GB'),
          restaurantId: rest.id,
          restaurantName: rest.name,
          total: totals.total,
          dropoff,
          status: 'In Progress',
          rating: 0,
          items: state.cart.map(i => ({ dishId: i.dishId, qty: i.qty }))
        });

        state.cart = [];
        state.appliedPromo = null;
        saveState();
        updateCartBadges();
        btn.disabled = false;
        
        navigateTo('track');
      }
    }

    /* =========================================================================
       10. SCREEN 6: LIVE ORDER TRACKING
       ========================================================================= */
    const TRACK_STAGES = [
      { title: 'Order Confirmed', desc: 'Kitchen received your ticket', eta: '22 min' },
      { title: 'Preparing Food', desc: 'Chefs are cooking your order fresh', eta: '15 min' },
      { title: 'Out for Delivery', desc: 'Rider is heading to your location', eta: '7 min' },
      { title: 'Delivered', desc: 'Enjoy your meal!', eta: 'Arrived' }
    ];

    function renderTrack() {
      const area = document.getElementById('track-content-area');
      const ord = state.activeOrder;
      if (!ord) {
        area.innerHTML = `
          <div class="empty-state">
            <h2>No active order right now</h2>
            <p class="section-subtitle" style="margin:8px 0 18px;">Place an order to watch live kitchen prep and rider progress.</p>
            <button type="button" class="btn btn-primary" onclick="navigateTo('home')">Order Food Now</button>
          </div>
        `;
        return;
      }

      const stageInfo = TRACK_STAGES[ord.stage] || TRACK_STAGES[0];
      const courierPositions = [
        { x: 75, y: 185 },
        { x: 165, y: 145 },
        { x: 345, y: 95 },
        { x: 525, y: 55 }
      ];
      const pos = courierPositions[ord.stage] || courierPositions[0];

      area.innerHTML = `
        <div class="card track-header-card">
          <div>
            <span class="pill ${ord.stage === 3 ? 'pill-success' : 'pill-info'}" style="margin-bottom:8px;">Order #${escapeHtml(ord.id)}</span>
            <h1 id="track-heading" style="font-size:1.55rem;">${escapeHtml(stageInfo.title)}</h1>
            <p class="section-subtitle">${escapeHtml(ord.restaurantName)} • ${escapeHtml(ord.address)}</p>
            ${ord.dropoff ? `<p class="handoff"><b>Handoff</b> · ${escapeHtml(ord.dropoff)}</p>` : ''}
            <button class="crumb-link" type="button" onclick="navigateTo('account')">View order history →</button>
          </div>
          <div style="text-align:right;">
            <div class="field-hint">Estimated Arrival</div>
            <div style="font-family:var(--font-display); font-size:1.85rem; font-weight:800; color:var(--primary);">${escapeHtml(ord.stage < 3 && ord.schedule?.startsWith('In ') ? ord.schedule : ord.stage === 0 ? ord.etaMinutes + ' min' : stageInfo.eta)}</div>
          </div>
        </div>

        <div class="stage-timeline">
          ${TRACK_STAGES.map((st, idx) => {
            const cls = idx < ord.stage ? 'done' : idx === ord.stage ? 'active' : '';
            return `
              <div class="stage-node ${cls}">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <strong>${idx + 1}. ${escapeHtml(st.title)}</strong>
                  <span>${idx < ord.stage ? '✓' : idx === ord.stage ? '●' : ''}</span>
                </div>
                <span class="field-hint">${escapeHtml(st.desc)}</span>
              </div>
            `;
          }).join('')}
        </div>

        <div class="two-col-layout">
          <div class="card" style="padding:18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
              <h2 style="font-size:1.12rem;">Live Delivery Map</h2>
              <div style="display:flex; gap:8px;">
                <button type="button" class="btn btn-secondary btn-sm" onclick="advanceOrderStage()" ${ord.stage >= 3 ? 'disabled' : ''}>
                  Simulate Next Stage →
                </button>
              </div>
            </div>
            <div class="map-stage">
              <svg width="100%" height="100%" viewBox="0 0 600 240" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Delivery route from restaurant to your address">
                <rect width="600" height="240" fill="var(--bg-muted)"/>
                <path d="M0 60h600M0 130h600M0 195h600M120 0v240M280 0v240M440 0v240" stroke="var(--border-color)" stroke-width="6"/>
                <path d="M75 185 Q 210 120, 345 95 T 525 55" fill="none" stroke="var(--primary)" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>
                <!-- Restaurant Pin -->
                <circle cx="75" cy="185" r="14" fill="#0F172A"/>
                <text x="75" y="216" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">${escapeHtml(ord.restaurantName)}</text>
                <!-- Destination Pin -->
                <circle cx="525" cy="55" r="14" fill="#15803D"/>
                <text x="525" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Your Doorstep</text>
                <!-- Rider Dot -->
                <circle cx="${pos.x}" cy="${pos.y}" r="18" fill="rgba(48, 100, 201, 0.24)"/>
                <circle cx="${pos.x}" cy="${pos.y}" r="10" fill="#3164c7" stroke="#FFFFFF" stroke-width="3"/>
              </svg>
            </div>
          </div>

          <aside style="display:flex; flex-direction:column; gap:16px;">
            <div class="card" style="padding:20px;">
              <h2 style="font-size:1.12rem; margin-bottom:10px;">Your Delivery Partner</h2>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:14px;">
                <div>
                  <strong>${escapeHtml(ord.courier.name)}</strong>
                  <div class="field-hint">${escapeHtml(ord.courier.vehicle)}</div>
                </div>
                <span class="rating-badge">★ ${escapeHtml(ord.courier.rating)}</span>
              </div>
              <button type="button" class="btn btn-primary btn-block" onclick="openCourierModal()">Message Courier</button>
            </div>

            <div class="card" style="padding:20px;">
              <h2 style="font-size:1.12rem; margin-bottom:8px;">Order Receipt</h2>
              <p class="field-hint" style="margin-bottom:8px;">${escapeHtml(ord.itemsSummary)}</p>
              <div class="summary-row total" style="font-size:1.05rem;">
                <span>Total Paid</span>
                <span>${formatMoney(ord.total)}</span>
              </div>
              ${ord.stage < 2
                ? `<button type="button" class="btn btn-danger btn-sm btn-block" style="margin-top:12px;" onclick="cancelActiveOrder()">Cancel Order</button>`
                : `<p class="field-hint" style="margin-top:10px;">Cancellation disabled once courier is dispatched (Error Prevention).</p>`
              }
            </div>
          </aside>
        </div>
      `;
    }

    function advanceOrderStage() {
      if (!state.activeOrder || state.activeOrder.stage >= 3) return;
      state.activeOrder.stage += 1;
      if (state.activeOrder.stage === 3) {
        const match = state.pastOrders.find(o => o.id === state.activeOrder.id);
        if (match) match.status = 'Delivered';
        showToast('Order delivered! Enjoy your meal.');
      } else {
        showToast(`Status updated: ${TRACK_STAGES[state.activeOrder.stage].title}`);
      }
      saveState();
      renderTrack();
    }

    function cancelActiveOrder() {
      if (!state.activeOrder || state.activeOrder.stage >= 2) return;
      if (!confirm('Are you sure you want to cancel this order? A full refund will be issued.')) return;
      const match = state.pastOrders.find(o => o.id === state.activeOrder.id);
      if (match) match.status = 'Cancelled';
      state.activeOrder = null;
      saveState();
      renderTrack();
      showToast('Order cancelled and refunded.');
    }

    function openCourierModal() {
      renderCourierChat();
      openModal('courier-modal');
    }

    function renderCourierChat() {
      const log = document.getElementById('courier-chat-log');
      const msgs = state.activeOrder?.messages || [];
      log.innerHTML = msgs.map(m => `
        <div style="align-self:${m.from === 'user' ? 'flex-end' : 'flex-start'}; background:${m.from === 'user' ? 'var(--primary)' : 'var(--bg-surface)'}; color:${m.from === 'user' ? '#fff' : 'var(--text-primary)'}; padding:8px 12px; border-radius:10px; max-width:85%; font-size:0.9rem; border:1px solid var(--border-color);">
          ${escapeHtml(m.text)}
        </div>
      `).join('');
    }

    function sendCourierMessage(e) {
      e.preventDefault();
      const input = document.getElementById('courier-msg-input');
      const txt = input.value.trim();
      if (!txt || !state.activeOrder) return;
      state.activeOrder.messages.push({ from: 'user', text: txt });
      input.value = '';
      renderCourierChat();
      setTimeout(() => {
        state.activeOrder?.messages.push({ from: 'courier', text: 'Got it, thank you! See you shortly.' });
        saveState();
        renderCourierChat();
      }, 500);
      saveState();
    }

    /* =========================================================================
       11. SCREEN 7: ORDER HISTORY, REORDER, RATING & ACCESSIBILITY
       ========================================================================= */
    function renderAccount() {
      const list = document.getElementById('past-orders-list');
      list.innerHTML = state.pastOrders.map(ord => `
        <article class="card past-order-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; margin-bottom:8px;">
            <div>
              <h3 style="font-size:1.1rem;">${escapeHtml(ord.restaurantName)}</h3>
              <span class="field-hint">Order #${escapeHtml(ord.id)} • ${escapeHtml(ord.date)}</span>
              ${ord.dropoff ? `<p class="handoff"><b>Handoff</b> · ${escapeHtml(ord.dropoff)}</p>` : ''}
            </div>
            <span class="pill ${ord.status === 'Delivered' ? 'pill-success' : ord.status === 'Cancelled' ? 'pill-danger' : 'pill-info'}">${escapeHtml(ord.status)}</span>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding-top:10px; border-top:1px solid var(--border-color);">
            <strong>Total: ${formatMoney(ord.total)}</strong>
            <div style="display:flex; gap:8px;">
              ${ord.status !== 'Delivered' ? '' : ord.rating > 0
                ? `<span class="rating-badge">Rated ${ord.rating} ★</span>`
                : `<button type="button" class="btn btn-secondary btn-sm" onclick="openRateModal('${ord.id}')">Rate Order</button>`
              }
              <button type="button" class="btn btn-primary btn-sm" onclick="reorderPastOrder('${ord.id}')">1-Click Reorder</button>
            </div>
          </div>
        </article>
      `).join('');

      document.getElementById('saved-addresses-list').innerHTML = state.addresses.map(addr => `
        <div style="padding:10px 12px; border-radius:10px; border:1px solid ${addr === state.selectedAddress ? 'var(--primary)' : 'var(--border-color)'}; background:${addr === state.selectedAddress ? 'var(--primary-soft)' : 'var(--bg-muted)'}; font-size:0.9rem; font-weight:600;">
          ${escapeHtml(addr)} ${addr === state.selectedAddress ? '• Active' : ''}
        </div>
      `).join('');
    }

    function reorderPastOrder(orderId) {
      const ord = state.pastOrders.find(o => o.id === orderId);
      if (!ord) return;
      if(state.cart.length && !confirm('Replace the items in your cart with this order?')) return;
      state.cart = [];
      state.appliedPromo = null;
      ord.items.forEach(ref => {
        const { restaurant, dish } = findDishById(ref.dishId);
        state.cart.push({
          uid: `reorder-${Date.now()}-${ref.dishId}`,
          restaurantId: restaurant.id,
          restaurantName: restaurant.name,
          dishId: dish.id,
          image: dish.image,
          name: dish.name,
          artType: dish.artType,
          basePrice: dish.price,
          sizeId: 'standard',
          sizeLabel: 'Standard Portion',
          sizeDelta: 0,
          addons: [],
          spice: dish.spicy ? 'Medium' : 'Mild',
          notes: '',
          qty: ref.qty
        });
      });
      saveState();
      updateCartBadges(true);
      showToast(`Loaded items from ${ord.restaurantName} into your cart.`);
      navigateTo('cart');
    }

    function openRateModal(orderId) {
      ratingTargetOrderId = orderId;
      pendingStarValue = 5;
      const ord = state.pastOrders.find(o => o.id === orderId);
      document.getElementById('rate-order-label').textContent = ord ? `${ord.restaurantName} (#${ord.id})` : '';
      document.getElementById('rate-comment').value = '';
      renderRateStars();
      openModal('rate-modal');
    }

    function renderRateStars() {
      const row = document.getElementById('rate-stars-row');
      row.innerHTML = [1, 2, 3, 4, 5].map(n => `
        <button type="button" class="star-btn ${n <= pendingStarValue ? 'lit' : ''}" onclick="setStar(${n})" aria-label="Rate ${n} stars">★</button>
      `).join('');
    }

    function setStar(n) {
      pendingStarValue = n;
      renderRateStars();
    }

    function submitOrderRating() {
      const ord = state.pastOrders.find(o => o.id === ratingTargetOrderId);
      if (ord) ord.rating = pendingStarValue;
      saveState();
      closeModal('rate-modal');
      renderAccount();
      showToast(`Thanks for your ${pendingStarValue}-star review!`);
    }

    function toggleDarkMode() {
      state.a11y.dark = !state.a11y.dark;
      saveState();
      applyA11yClasses();
    }

    function applyA11yClasses() {
      const isDark = !!state.a11y.dark;
      document.documentElement.classList.toggle('theme-dark', isDark);
      document.documentElement.classList.toggle('large-text', !!state.a11y.largeText);
      document.documentElement.classList.toggle('reduce-motion', !!state.a11y.reduceMotion);

      const themeBtn = document.getElementById('header-theme-btn');
      const themeIcon = document.getElementById('header-theme-icon');
      const themeLabel = document.getElementById('header-theme-label');
      if (themeBtn && themeIcon && themeLabel) {
        themeBtn.setAttribute('aria-pressed', String(isDark));
        themeLabel.textContent = isDark ? 'Light' : 'Dark';
        themeIcon.innerHTML = isDark
          ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
          : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
      }
    }

    /* =========================================================================
       12. ADDRESS MODAL & GLOBAL CHROME UPDATES
       ========================================================================= */
    function openAddressModal() {
      const container = document.getElementById('modal-address-options');
      container.innerHTML = state.addresses.map((addr, i) => `
        <button type="button" class="choice-item ${addr === state.selectedAddress ? 'selected' : ''}" onclick="selectAddress(${i})" style="width:100%; text-align:left;">
          <span style="font-weight:600;">${escapeHtml(addr)}</span>
          <span>${addr === state.selectedAddress ? 'Selected ✓' : 'Use'}</span>
        </button>
      `).join('');
      openModal('address-modal');
    }

    function selectAddress(index) {
      state.selectedAddress = state.addresses[index];
      saveState();
      updateHeaderAddress();
      closeModal('address-modal');
      if (state.activeScreen === 'checkout') renderCheckout();
      if (state.activeScreen === 'account') renderAccount();
      showToast('Delivery address updated.');
    }

    function addCustomAddress(e) {
      e.preventDefault();
      const input = document.getElementById('new-address-input');
      const val = input.value.trim();
      if (val.length < 4) return;
      state.addresses.unshift(val);
      state.selectedAddress = val;
      input.value = '';
      saveState();
      updateHeaderAddress();
      closeModal('address-modal');
      if (state.activeScreen === 'checkout') renderCheckout();
      if (state.activeScreen === 'account') renderAccount();
      showToast('New address saved & selected.');
    }

    function openHciModal() {
      openModal('hci-modal');
    }

    function updateHeaderAddress() {
      document.getElementById('header-address-text').textContent = state.selectedAddress;
      const addressButton = document.querySelector('.address-pill');
      addressButton.title = state.selectedAddress;
      addressButton.setAttribute('aria-label', 'Change delivery address, currently ' + state.selectedAddress);
    }

    function updateCartBadges(pulse = false) {
      const count = state.cart.reduce((s, i) => s + i.qty, 0);
      const desktopBadge = document.getElementById('desktop-cart-badge');
      const mobBadge = document.getElementById('mob-cart-badge');
      desktopBadge.textContent = count;
      mobBadge.textContent = count;
      mobBadge.style.display = count > 0 ? 'grid' : 'none';

      if (pulse && !state.a11y.reduceMotion) {
        desktopBadge.classList.remove('badge-pulse');
        void desktopBadge.offsetWidth;
        desktopBadge.classList.add('badge-pulse');
      }

      const floatingBar = document.getElementById('floating-cart-bar');
      if (floatingBar) {
        if (count > 0 && state.activeScreen === 'menu') {
          const totals = computeTotals();
          floatingBar.style.display = 'flex';
          document.getElementById('floating-cart-count').textContent = `${count} item${count > 1 ? 's' : ''} in cart`;
          document.getElementById('floating-cart-subtotal').textContent = formatMoney(totals.subtotal);
        } else {
          floatingBar.style.display = 'none';
        }
      }
    }

    /* =========================================================================
       13. EVENT WIRING & INITIALIZATION
       ========================================================================= */
    document.getElementById('home-search-input').addEventListener('input', (e) => {
      state.homeSearch = e.target.value;
      saveState();
      renderHome();
    });

    document.getElementById('home-search-clear').addEventListener('click', () => {
      state.homeSearch = '';
      saveState();
      renderHome();
      document.getElementById('home-search-input').focus();
    });

    document.getElementById('home-sort-select').addEventListener('change', (e) => {
      state.homeSort = e.target.value;
      saveState();
      renderHome();
    });

    document.getElementById('menu-search-input').addEventListener('input', (e) => {
      state.menuSearch = e.target.value;
      saveState();
      renderMenu();
    });

    document.getElementById('kitchen-notes').addEventListener('input', (e) => {
      customDraft.notes = e.target.value;
      document.getElementById('notes-counter').textContent = `${e.target.value.length} / 120`;
    });

    function renderCurrentScreen() {
      updateHeaderAddress();
      updateCartBadges();
      switch (state.activeScreen) {
        case 'home': renderHome(); break;
        case 'menu': renderMenu(); break;
        case 'customize': renderCustomize(); break;
        case 'cart': renderCart(); break;
        case 'checkout': renderCheckout(); break;
        case 'track': renderTrack(); break;
        case 'account': renderAccount(); break;
        default: renderHome();
      }
    }

    function renderAll() {
      renderCurrentScreen();
    }

    // Initialize on load
    initShowcase();
    applyA11yClasses();
    navigateTo(state.activeScreen || 'home');
