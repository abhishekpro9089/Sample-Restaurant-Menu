import { CategoryDefinition, MenuItem } from '../types/menu';

export const RESTAURANT_INFO = {
  name: 'MAISON ÉTOILE',
  tagline: 'An Experience Beyond Taste',
  cuisine: 'Luxury Fine Dining & Modern European Cuisine',
  intro:
    'Seasonal European technique meets heritage Indian warmth. Each plate is prepared to order using hand-selected produce, slow-simmered reductions, and quiet attention to detail.',
  hours: 'Open Daily · 12:00 PM – 11:30 PM',
  hoursShort: '12:00 PM – 11:30 PM',
  location: '24 Heritage Promenade, South Extension, New Delhi',
  locationShort: 'South Extension, New Delhi',
  phone: '+91 11 4820 9100',
  heroImage: '/src/assets/images/hero_maison_etoile_1798284192312.jpg',
};

const IMG = {
  heroRisotto: '/src/assets/images/hero_maison_etoile_1798284192312.jpg',
  starters: '/src/assets/images/dish_starters_tikka_1798284195249.jpg',
  indianMains: '/src/assets/images/dish_indian_mains_1798284195218.jpg',
  pizzaPasta: '/src/assets/images/dish_pizza_pasta_1798284195706.jpg',
  desserts: '/src/assets/images/dish_desserts_lava_1798284196409.jpg',
  beverages: '/src/assets/images/dish_beverages_craft_1798284195301.jpg',
};

export const MENU_CATEGORIES: CategoryDefinition[] = [
  {
    id: 'chefs-specials',
    label: "Chef's Specials",
    subtitle: 'Signature plates composed each evening by our culinary director.',
  },
  {
    id: 'starters',
    label: 'Starters',
    subtitle: 'Charcoal-kissed openers and crisp small plates to awaken the palate.',
  },
  {
    id: 'main-course',
    label: 'Main Course',
    subtitle: 'Slow-cooked classics crafted with clarified butter, cream, and whole spice.',
  },
  {
    id: 'indian-cuisine',
    label: 'Indian Cuisine',
    subtitle: 'Regional recipes reimagined through refined plating and patient reduction.',
  },
  {
    id: 'pizza-pasta',
    label: 'Pizza & Pasta',
    subtitle: '48-hour fermented sourdough crusts and silk-rolled fresh eggless ribbons.',
  },
  {
    id: 'desserts',
    label: 'Desserts',
    subtitle: 'Warm Belgian couverture, whipped vanilla bean, and house-baked textures.',
  },
  {
    id: 'beverages',
    label: 'Beverages',
    subtitle: 'Cold-brewed estate coffee, botanical coolers, and crisp citrus pours.',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Chef's Specials
  {
    id: 'truffle-mushroom-risotto',
    name: 'Truffle Mushroom Risotto',
    category: 'chefs-specials',
    price: 549,
    dietary: 'veg',
    bestseller: true,
    description:
      'Acquerello Carnaroli rice folded with wild forest mushrooms, shaved black truffle, and aged parmesan crisp.',
    fullDescription:
      'Our house signature. Slow-toasted Carnaroli rice is simmered ladle by ladle in roasted porcini broth, emulsified with cultured butter and 24-month aged Parmigiano-Reggiano, and crowned tableside with shaved winter black truffle, herb oil, and a delicate lace tuile.',
    ingredients: ['Carnaroli rice', 'Wild porcini & cremini', 'Black truffle', 'Aged parmesan', 'Herb oil'],
    prepTime: '22 min',
    spiceLevel: 'Delicate',
    allergens: 'Dairy',
    servingNote: 'Served warm on matte stoneware',
    image: IMG.heroRisotto,
    imagePosition: '50% 62%',
    imageScale: 1.08,
  },
  {
    id: 'signature-grilled-chicken',
    name: 'Signature Grilled Chicken',
    category: 'chefs-specials',
    price: 599,
    dietary: 'non-veg',
    bestseller: true,
    description:
      'Free-range chicken supreme seared with rosemary butter, velvet garlic jus, and charred seasonal greens.',
    fullDescription:
      'Brined overnight in fresh thyme and citrus zest, then pan-roasted to golden perfection with a tender center. Accompanied by silky smoked-butter emulsion, blistered heirloom baby carrots, and a glossy roasted-shallot pan reduction.',
    ingredients: ['Chicken supreme', 'Fresh rosemary & thyme', 'Cultured butter', 'Roasted shallot jus', 'Seasonal greens'],
    prepTime: '25 min',
    spiceLevel: 'Mild',
    allergens: 'Dairy',
    servingNote: 'Chef’s evening tasting selection',
    image: IMG.starters,
    imagePosition: '68% 45%',
    imageScale: 1.24,
  },

  // 2. Starters
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    category: 'starters',
    price: 329,
    dietary: 'veg',
    bestseller: true,
    description:
      'Artisanal cottage cheese marinated in saffron hung curd, charred over embers with mint emulsion.',
    fullDescription:
      'Hand-cut malai paneer steeped in Kashmiri chilli, roasted cumin, and strained yoghurt, then blistered over glowing charcoal. Finished with ruby pomegranate jewels, crispy shallots, and bright garden mint-coriander emulsion.',
    ingredients: ['Fresh malai paneer', 'Kashmiri chilli', 'Hung curd', 'Mint emulsion', 'Crispy shallots'],
    prepTime: '18 min',
    spiceLevel: 'Medium',
    allergens: 'Dairy',
    image: IMG.starters,
    imagePosition: '46% 52%',
    imageScale: 1.02,
  },
  {
    id: 'crispy-corn',
    name: 'Crispy Corn',
    category: 'starters',
    price: 249,
    dietary: 'veg',
    description:
      'Golden wok-tossed sweet corn kernels dusted with toasted spice, cracked pepper, and lime zest.',
    fullDescription:
      'Plump sweet corn kernels lightly dusted and flash-crisped until airy and shattering. Tossed quickly with scallions, finely diced red bell pepper, toasted garlic, and a finishing squeeze of fresh Gondhoraj lime.',
    ingredients: ['Sweet corn kernels', 'Spring onion', 'Red bell pepper', 'Cracked black pepper', 'Fresh lime'],
    prepTime: '14 min',
    spiceLevel: 'Mild',
    allergens: 'Gluten (trace)',
    image: IMG.starters,
    imagePosition: '30% 68%',
    imageScale: 1.28,
  },
  {
    id: 'chicken-tikka',
    name: 'Chicken Tikka',
    category: 'starters',
    price: 399,
    dietary: 'non-veg',
    bestseller: true,
    description:
      'Succulent tandoor-roasted chicken morsels glazed in smoky mustard-spice marinade and micro-herbs.',
    fullDescription:
      'Boneless chicken thighs rested in a classic blend of stone-ground ginger, garlic, smoked paprika, and aged mustard oil before high-heat charcoal roasting. Served resting on warm slate with mint reduction and pickled pearl onions.',
    ingredients: ['Chicken thigh', 'Ginger-garlic paste', 'Mustard oil', 'Smoked paprika', 'Mint chutney'],
    prepTime: '20 min',
    spiceLevel: 'Medium',
    allergens: 'Dairy, Mustard',
    image: IMG.starters,
    imagePosition: '60% 48%',
    imageScale: 1.16,
  },

  // 3. Main Course
  {
    id: 'dal-makhani',
    name: 'Dal Makhani',
    category: 'main-course',
    price: 299,
    dietary: 'veg',
    bestseller: true,
    description:
      'Whole black lentils slow-simmered for 24 hours over gentle embers with vine tomato and velvet cream.',
    fullDescription:
      'Our house heirloom dal simmers patiently through the night on dying charcoal until silky and deeply aromatic. Finished with sun-ripened tomato puree, fenugreek leaf, hand-churned white butter, and a delicate swirl of sweet cream.',
    ingredients: ['Whole urad dal', 'Vine tomato puree', 'White butter', 'Fresh cream', 'Kasuri methi'],
    prepTime: '18 min',
    spiceLevel: 'Mild',
    allergens: 'Dairy',
    image: IMG.indianMains,
    imagePosition: '76% 56%',
    imageScale: 1.32,
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    category: 'main-course',
    price: 449,
    dietary: 'non-veg',
    bestseller: true,
    description:
      'Tandoor-smoked chicken simmered in a satin makhani gravy of blistered tomato, cashew, and honey butter.',
    fullDescription:
      'Char-grilled chicken tikka folded into our silken tomato-cashew reduction infused with green cardamom, mace, and fragrant dried fenugreek. Balanced softly with golden butter and presented warm with fresh micro-coriander.',
    ingredients: ['Charred chicken tikka', 'San Marzano & desi tomatoes', 'Cashew silk', 'Green cardamom', 'Cultured butter'],
    prepTime: '20 min',
    spiceLevel: 'Mild',
    allergens: 'Dairy, Tree Nuts',
    image: IMG.indianMains,
    imagePosition: '36% 56%',
    imageScale: 1.34,
  },
  {
    id: 'shahi-paneer',
    name: 'Shahi Paneer',
    category: 'main-course',
    price: 349,
    dietary: 'veg',
    description:
      'Velvety cottage cheese cubes poached in a delicate saffron, almond, and cardamom royal gravy.',
    fullDescription:
      'Inspired by the royal kitchens of Old Delhi, fresh paneer medallions rest gently inside a fragrant reduction of blanched almonds, saffron threads, caramelized white onion, and sweet cream with a whisper of rose water.',
    ingredients: ['Fresh paneer', 'Kashmiri saffron', 'Blanched almonds', 'Green cardamom', 'Fresh cream'],
    prepTime: '18 min',
    spiceLevel: 'Delicate',
    allergens: 'Dairy, Tree Nuts',
    image: IMG.indianMains,
    imagePosition: '52% 48%',
    imageScale: 1.05,
  },

  // 4. Indian Cuisine
  {
    id: 'awadhi-paneer-biryani',
    name: 'Awadhi Paneer Biryani',
    category: 'indian-cuisine',
    price: 379,
    dietary: 'veg',
    description:
      'Long-grain aged basmati steamed dum-style with saffron paneer, caramelized shallots, and mint.',
    fullDescription:
      'Fragrant two-year-aged basmati rice layered with spiced malai paneer, crispy birista onions, fresh mint, and saffron-infused warm milk. Sealed with pastry and cooked gently to preserve every floral aroma.',
    ingredients: ['Aged basmati rice', 'Spiced paneer', 'Saffron milk', 'Crispy shallots', 'Mint leaves'],
    prepTime: '24 min',
    spiceLevel: 'Medium',
    allergens: 'Dairy',
    image: IMG.indianMains,
    imagePosition: '68% 48%',
    imageScale: 1.18,
  },
  {
    id: 'smoked-mutton-rogan-josh',
    name: 'Smoked Mutton Rogan Josh',
    category: 'indian-cuisine',
    price: 569,
    dietary: 'non-veg',
    bestseller: true,
    description:
      'Braised lamb slow-cooked in Kashmiri red chilli, fennel, and dry ginger until fork-tender.',
    fullDescription:
      'Prime bone-in lamb slowly braised for four hours with aromatic black cardamom, ratan jot, sweet fennel powder, and bright Kashmiri chilli, resulting in a luminous crimson gravy of remarkable depth.',
    ingredients: ['Braised lamb', 'Kashmiri chilli', 'Fennel & dry ginger', 'Black cardamom', 'Ghee'],
    prepTime: '26 min',
    spiceLevel: 'Rich & Spiced',
    allergens: 'Dairy (ghee)',
    image: IMG.indianMains,
    imagePosition: '32% 44%',
    imageScale: 1.24,
  },
  {
    id: 'garlic-truffle-naan',
    name: 'Garlic Truffle Naan',
    category: 'indian-cuisine',
    price: 129,
    dietary: 'veg',
    description:
      'Blistered tandoor flatbread brushed with roasted garlic butter, nigella seeds, and delicate sea salt.',
    fullDescription:
      'Hand-stretched leavened dough baked along the fiery wall of our clay tandoor until puffed and lightly charred. Finished tableside with melted cultured butter, golden roasted garlic, coriander, and flaky Maldon salt.',
    ingredients: ['Artisan flour', 'Roasted garlic', 'Cultured butter', 'Nigella seeds', 'Flaky sea salt'],
    prepTime: '10 min',
    spiceLevel: 'Mild',
    allergens: 'Gluten, Dairy',
    image: IMG.indianMains,
    imagePosition: '18% 36%',
    imageScale: 1.48,
  },

  // 5. Pizza & Pasta
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    category: 'pizza-pasta',
    price: 399,
    dietary: 'veg',
    description:
      'Wood-fired 48-hour sourdough crust topped with San Marzano tomatoes, fior di latte, and fresh basil.',
    fullDescription:
      'Cold-fermented for two full days for an airy, leopard-spotted cornicione. Hand-crushed San Marzano tomato sauce meets silky fior di latte mozzarella, extra-virgin olive oil, and aromatic whole sweet basil leaves.',
    ingredients: ['48-hr sourdough', 'San Marzano tomatoes', 'Fior di latte mozzarella', 'Sweet basil', 'Extra-virgin olive oil'],
    prepTime: '16 min',
    spiceLevel: 'Mild',
    allergens: 'Gluten, Dairy',
    image: IMG.pizzaPasta,
    imagePosition: '24% 48%',
    imageScale: 1.24,
  },
  {
    id: 'alfredo-pasta',
    name: 'Alfredo Pasta',
    category: 'pizza-pasta',
    price: 449,
    dietary: 'veg',
    bestseller: true,
    description:
      'Al dente fettuccine ribbons glazed in velvety aged-parmesan cream sauce with cracked black pepper.',
    fullDescription:
      'Silky bronze-die fettuccine tossed gently with sweet cream, cultured butter, roasted garlic oil, and freshly grated Parmigiano-Reggiano, finished with freshly cracked Tellicherry black pepper and flat-leaf parsley.',
    ingredients: ['Fettuccine ribbons', 'Parmigiano-Reggiano', 'Sweet cream', 'Cultured butter', 'Tellicherry pepper'],
    prepTime: '18 min',
    spiceLevel: 'Delicate',
    allergens: 'Gluten, Dairy',
    image: IMG.pizzaPasta,
    imagePosition: '76% 54%',
    imageScale: 1.28,
  },
  {
    id: 'farmhouse-pizza',
    name: 'Farmhouse Pizza',
    category: 'pizza-pasta',
    price: 499,
    dietary: 'veg',
    description:
      'Charred artisan crust layered with roasted peppers, wild mushrooms, sweet corn, olives, and mozzarella.',
    fullDescription:
      'A harvest-inspired wood-fired creation pairing blistered sourdough with fire-roasted red and yellow bell peppers, sautéed button mushrooms, caramelized onion, kalamata olives, and golden melted mozzarella.',
    ingredients: ['Sourdough base', 'Roasted bell peppers', 'Sautéed mushrooms', 'Black olives', 'Mozzarella'],
    prepTime: '18 min',
    spiceLevel: 'Mild',
    allergens: 'Gluten, Dairy',
    image: IMG.pizzaPasta,
    imagePosition: '40% 42%',
    imageScale: 1.02,
  },

  // 6. Desserts
  {
    id: 'chocolate-lava-cake',
    name: 'Chocolate Lava Cake',
    category: 'desserts',
    price: 249,
    dietary: 'veg',
    bestseller: true,
    description:
      'Warm dark Belgian chocolate cake with a glossy molten heart, paired with Madagascar vanilla bean ice cream.',
    fullDescription:
      'Baked individually to order using 70% dark Belgian couverture. Cracking the delicate crust reveals a flowing core of silky warm ganache, complemented by chilled Madagascar vanilla gelato, crisp cocoa tuile, and fresh raspberry.',
    ingredients: ['70% Belgian dark chocolate', 'Cultured butter', 'Madagascar vanilla bean', 'Cocoa tuile', 'Fresh raspberry'],
    prepTime: '15 min',
    spiceLevel: 'Delicate',
    allergens: 'Gluten, Dairy',
    image: IMG.desserts,
    imagePosition: '50% 50%',
    imageScale: 1.02,
  },
  {
    id: 'classic-cheesecake',
    name: 'Classic Cheesecake',
    category: 'desserts',
    price: 299,
    dietary: 'veg',
    description:
      'Silky slow-baked cream cheese custard resting over toasted brown-butter biscuit and berry compote.',
    fullDescription:
      'Velvet-smooth New York-style cheesecake gently baked in a water bath for a featherlight crumb. Scented with lemon peel and pure vanilla bean, served chilled beside bright tart berry reduction.',
    ingredients: ['Cream cheese', 'Brown-butter biscuit', 'Pure vanilla bean', 'Citrus zest', 'Berry compote'],
    prepTime: '8 min',
    spiceLevel: 'Delicate',
    allergens: 'Gluten, Dairy',
    image: IMG.desserts,
    imagePosition: '56% 36%',
    imageScale: 1.24,
  },
  {
    id: 'brownie-with-ice-cream',
    name: 'Brownie with Ice Cream',
    category: 'desserts',
    price: 279,
    dietary: 'veg',
    bestseller: true,
    description:
      'Rich fudgy walnut-cocoa brownie served warm with a scoop of vanilla bean ice cream and dark fudge.',
    fullDescription:
      'Dense, crackle-topped dark chocolate brownie warmed gently and crowned with cold vanilla bean ice cream, silky espresso-chocolate fudge drizzle, and delicate toasted hazelnut shards.',
    ingredients: ['Dark cocoa fudge', 'Vanilla bean ice cream', 'Toasted nuts', 'Espresso glaze', 'Sea salt'],
    prepTime: '12 min',
    spiceLevel: 'Delicate',
    allergens: 'Gluten, Dairy, Tree Nuts',
    image: IMG.desserts,
    imagePosition: '42% 66%',
    imageScale: 1.22,
  },

  // 7. Beverages
  {
    id: 'classic-cold-coffee',
    name: 'Classic Cold Coffee',
    category: 'beverages',
    price: 179,
    dietary: 'veg',
    bestseller: true,
    description:
      'Chilled single-origin espresso blended velvet-smooth with creamy milk and topped with soft cold foam.',
    fullDescription:
      'Double shot of freshly pulled medium-dark Chikmagalur estate espresso shaken hard over crystal ice with chilled milk and Madagascar vanilla syrup, finished with a cloud of silky poured cream.',
    ingredients: ['Estate espresso', 'Chilled whole milk', 'Vanilla syrup', 'Velvet cold foam', 'Crystal ice'],
    prepTime: '7 min',
    allergens: 'Dairy',
    image: IMG.beverages,
    imagePosition: '70% 42%',
    imageScale: 1.32,
  },
  {
    id: 'blue-lagoon',
    name: 'Blue Lagoon',
    category: 'beverages',
    price: 199,
    dietary: 'veg',
    description:
      'Luminous citrus botanical cooler layered with crushed mint, sparkling soda, and dehydrated lime.',
    fullDescription:
      'Vibrant zero-proof refreshment featuring blue curaçao citrus essence balanced with fresh-pressed lime juice, delicate garden mint, crisp sparkling water, and a fragrant rosemary sprig.',
    ingredients: ['Blue citrus syrup', 'Fresh lime juice', 'Sparkling water', 'Garden mint', 'Rosemary sprig'],
    prepTime: '6 min',
    image: IMG.beverages,
    imagePosition: '30% 45%',
    imageScale: 1.34,
  },
  {
    id: 'fresh-lime-soda',
    name: 'Fresh Lime Soda',
    category: 'beverages',
    price: 99,
    dietary: 'veg',
    description:
      'Hand-pressed lime juice topped with effervescent soda, served sweet, salted, or classically balanced.',
    fullDescription:
      'Crisp, revitalizing table classic squeezed to order from ripe limes and chilled sparkling soda. Request sweet, salted, or mixed in special instructions for your ideal palate cleanser.',
    ingredients: ['Hand-pressed lime', 'Chilled sparkling soda', 'Cane sugar syrup', 'Black salt pinch', 'Crushed ice'],
    prepTime: '5 min',
    image: IMG.beverages,
    imagePosition: '46% 36%',
    imageScale: 1.1,
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
