export type MenuCategory = "strawberry" | "banana" | "marshmallow" | "specials"
export type FormatType = "stick" | "cup" | "combo" | "shot" | "shake" | "set"
export type ChocolateProfile = "milk" | "dark" | "white" | "triple"

export interface ChocolateLayer {
  name: string
  hex: string
  highlightHex: string
  percent: number
}

export interface IngredientItem {
  name: string
  portion: string
  role: string
}

export interface PrepStep {
  step: number
  title: string
  detail: string
}

export interface MenuDish {
  id: string
  name: string
  category: MenuCategory
  subCategory: string
  format: FormatType
  chocolateProfile: ChocolateProfile
  priceDisplay: string
  badge?: string
  image: string
  shortSubtitle: string
  prepTime: string
  servingStyle: string
  allergens: string[]
  chocolateLayers: ChocolateLayer[]
  whatsInside: IngredientItem[]
  howItsMade: PrepStep[]
}

export interface AddOnItem {
  id: string
  name: string
  price: string
  image: string
  note: string
}

const LAYER_MILK: ChocolateLayer = {
  name: "Warm Milk Chocolate",
  hex: "#6e3b25",
  highlightHex: "#a7694b",
  percent: 100,
}

const LAYER_DARK: ChocolateLayer = {
  name: "Hot Dark Chocolate",
  hex: "#2d150f",
  highlightHex: "#5f3629",
  percent: 100,
}

const LAYER_WHITE: ChocolateLayer = {
  name: "Creamy Ivory White Chocolate",
  hex: "#f2e3c6",
  highlightHex: "#fffaf0",
  percent: 100,
}

export const ADD_ONS: AddOnItem[] = [
  {
    id: "addon-dip",
    name: "Chocolate Dip",
    price: "₹20/-",
    image: `${import.meta.env.BASE_URL}images/addon_dip.png`,
    note: "Extra warm cup of glossy melted chocolate",
  },
  {
    id: "addon-mallow",
    name: "Marshmallow",
    price: "₹20/-",
    image: `${import.meta.env.BASE_URL}images/addon_mallow.png`,
    note: "Side portion of pillowy soft marshmallows",
  },
  {
    id: "addon-oreo",
    name: "Oreo Crush",
    price: "₹20/-",
    image: `${import.meta.env.BASE_URL}images/addon_oreo.png`,
    note: "Crushed dark chocolate cookie crumble",
  },
  {
    id: "addon-sprinkles",
    name: "Rainbow Sprinkles",
    price: "₹20/-",
    image: `${import.meta.env.BASE_URL}images/addon_sprinkles.png`,
    note: "Crisp colorful sugar confetti topping",
  },
]

export const MENU_DISHES: MenuDish[] = [
  // ===================== STRAWBERRY STICK =====================
  {
    id: "strawberry-milk-stick",
    name: "Milk Choco Stick",
    category: "strawberry",
    subCategory: "Strawberry Stick",
    format: "stick",
    chocolateProfile: "milk",
    priceDisplay: "₹60/-",
    image: `${import.meta.env.BASE_URL}images/strawberry_milk_stick_1797948655311.jpg`,
    shortSubtitle: "4 fresh chilled strawberries skewered & coated in warm silky milk chocolate",
    prepTime: "2 mins fresh",
    servingStyle: "Bamboo Skewer",
    allergens: ["Dairy", "Soy Lecithin"],
    chocolateLayers: [LAYER_MILK],
    whatsInside: [
      { name: "Fresh Ripe Strawberries", portion: "4 whole berries", role: "Chilled, firm & naturally sweet-tart core" },
      { name: "Hot Melted Milk Chocolate", portion: "35g warm pour", role: "Velvety, sweet cocoa glaze that clings smoothly" },
      { name: "Bamboo Serving Skewer", portion: "1 stick", role: "Clean handheld dip-and-walk grip" },
    ],
    howItsMade: [
      { step: 1, title: "Select & Dry Berries", detail: "Four bright-red strawberries are washed, chilled crisp, and patted bone-dry so chocolate adheres cleanly." },
      { step: 2, title: "Skewer Alignment", detail: "Mounted upright onto a sturdy bamboo skewer with fresh green calyxes left intact." },
      { step: 3, title: "Warm Milk Chocolate Pour", detail: "Ladled slowly with warm milk chocolate so glossy ribbons coat every curve." },
      { step: 4, title: "Served Hot-Over-Cold", detail: "Handed over immediately while the chocolate drip stays molten against the chilled berry." },
    ],
  },
  {
    id: "strawberry-white-stick",
    name: "White Choco Stick",
    category: "strawberry",
    subCategory: "Strawberry Stick",
    format: "stick",
    chocolateProfile: "white",
    priceDisplay: "₹70/-",
    image: `${import.meta.env.BASE_URL}images/strawberry_white_stick.jpg`,
    shortSubtitle: "4 plump strawberries draped in creamy ivory white chocolate",
    prepTime: "2 mins fresh",
    servingStyle: "Bamboo Skewer",
    allergens: ["Dairy", "Soy Lecithin"],
    chocolateLayers: [LAYER_WHITE],
    whatsInside: [
      { name: "Fresh Ripe Strawberries", portion: "4 whole berries", role: "Bright ruby berries balancing rich cocoa butter" },
      { name: "Ivory White Chocolate", portion: "35g warm melt", role: "Creamy, vanilla-forward cocoa butter glaze" },
      { name: "Bamboo Serving Skewer", portion: "1 stick", role: "Clean handheld grip" },
    ],
    howItsMade: [
      { step: 1, title: "Berry Prep & Drying", detail: "Hand-selected strawberries are chilled and dried completely to keep white chocolate silky." },
      { step: 2, title: "Gentle Cocoa-Butter Melt", detail: "White chocolate is kept warm at 38°C so it pours smooth and creamy ivory." },
      { step: 3, title: "Full Ivory Glaze", detail: "Skewered berries are rotated under a steady cascade of warm white chocolate." },
      { step: 4, title: "Serve Fresh", detail: "Enjoyed immediately while creamy and velvety soft." },
    ],
  },
  {
    id: "strawberry-dark-stick",
    name: "Dark Choco Stick",
    category: "strawberry",
    subCategory: "Strawberry Stick",
    format: "stick",
    chocolateProfile: "dark",
    priceDisplay: "₹70/-",
    image: `${import.meta.env.BASE_URL}images/strawberry_dark_stick.jpg`,
    shortSubtitle: "4 crisp strawberries coated in intense glossy hot dark chocolate",
    prepTime: "2 mins fresh",
    servingStyle: "Bamboo Skewer",
    allergens: ["Soy Lecithin", "May contain trace dairy"],
    chocolateLayers: [LAYER_DARK],
    whatsInside: [
      { name: "Fresh Ripe Strawberries", portion: "4 whole berries", role: "Tart-sweet fruit balancing deep roasted cocoa" },
      { name: "Hot Dark Chocolate", portion: "35g glossy melt", role: "Bold bittersweet cocoa finish with mirror shine" },
      { name: "Bamboo Serving Skewer", portion: "1 stick", role: "Clean handheld stick" },
    ],
    howItsMade: [
      { step: 1, title: "Chill & Dry Strawberries", detail: "Four large berries are sorted for firmness and dried thoroughly before skewering." },
      { step: 2, title: "Midnight Cocoa Tempering", detail: "Dark chocolate is whisked smooth for an intense cocoa aroma and high-gloss sheen." },
      { step: 3, title: "Deep Coat Drizzle", detail: "Each berry along the skewer receives a generous waterfall pour of dark chocolate." },
      { step: 4, title: "Serve Immediately", detail: "Cool berry skin gently sets the inner rim while keeping the outer drip glossy." },
    ],
  },
  {
    id: "strawberry-triple-stick",
    name: "Tripple Layer Stick",
    category: "strawberry",
    subCategory: "Strawberry Stick",
    format: "stick",
    chocolateProfile: "triple",
    priceDisplay: "₹80/-",
    badge: "Most Loved",
    image: `${import.meta.env.BASE_URL}images/strawberry_triple_stick.jpg`,
    shortSubtitle: "4 strawberries layered with Milk, Dark & White chocolate ribbons",
    prepTime: "3 mins fresh",
    servingStyle: "Bamboo Skewer",
    allergens: ["Dairy", "Soy Lecithin"],
    chocolateLayers: [
      { ...LAYER_MILK, percent: 34 },
      { ...LAYER_DARK, percent: 33 },
      { ...LAYER_WHITE, percent: 33 },
    ],
    whatsInside: [
      { name: "Fresh Ripe Strawberries", portion: "4 whole berries", role: "Juicy sweet-tart fruit core" },
      { name: "Milk Chocolate Base", portion: "15g coat", role: "Creamy foundational sweetness" },
      { name: "Dark Chocolate Ribbon", portion: "15g drizzle", role: "Deep cocoa contrast" },
      { name: "White Chocolate Swirl", portion: "12g finish", role: "Velvety vanilla-ivory highlight" },
    ],
    howItsMade: [
      { step: 1, title: "Skewer Prep", detail: "Four chilled strawberries are mounted neatly on a bamboo skewer." },
      { step: 2, title: "First Layer — Milk Coat", detail: "Berries receive an even base pour of warm milk chocolate." },
      { step: 3, title: "Second Layer — Dark Ribbons", detail: "Dark chocolate is drizzled diagonally across the berries." },
      { step: 4, title: "Third Layer — White Swirl", detail: "Finished with silky ivory white chocolate stripes — our Most Loved strawberry stick." },
    ],
  },

  // ===================== STRAWBERRY CUP =====================
  {
    id: "strawberry-milk-cup",
    name: "Milk Chocolate Cup",
    category: "strawberry",
    subCategory: "Strawberry Cup",
    format: "cup",
    chocolateProfile: "milk",
    priceDisplay: "₹150/-",
    image: `${import.meta.env.BASE_URL}images/strawberry_milk_cup.jpg`,
    shortSubtitle: "Packed clear cup of cut strawberries flooded in warm milk chocolate",
    prepTime: "3 mins fresh",
    servingStyle: "Clear Cup + Wooden Fork",
    allergens: ["Dairy", "Soy Lecithin"],
    chocolateLayers: [LAYER_MILK],
    whatsInside: [
      { name: "Halved Fresh Strawberries", portion: "~180g packed cup", role: "Juicy strawberry halves layered bottom to top" },
      { name: "Warm Milk Chocolate", portion: "70g double-pour", role: "Coats the middle pocket and top crown generously" },
      { name: "Wooden Tasting Fork", portion: "1 eco fork", role: "For dipping through pooled warm chocolate" },
    ],
    howItsMade: [
      { step: 1, title: "Hull & Halve Berries", detail: "Stems are trimmed clean and strawberries are sliced into fork-sized halves to order." },
      { step: 2, title: "Mid-Cup Chocolate Layer", detail: "Half the berries fill the cup, topped with warm milk chocolate so lower layers stay rich." },
      { step: 3, title: "Crown & Flood", detail: "Top strawberries are stacked high and drenched in glossy melted milk chocolate." },
      { step: 4, title: "Fork & Serve", detail: "Paired with a wooden fork and served warm-over-chilled." },
    ],
  },
  {
    id: "strawberry-dark-cup",
    name: "Dark Chocolate Cup",
    category: "strawberry",
    subCategory: "Strawberry Cup",
    format: "cup",
    chocolateProfile: "dark",
    priceDisplay: "₹140/-",
    image: `${import.meta.env.BASE_URL}images/strawberry_dark_cup.jpg`,
    shortSubtitle: "Fresh cut strawberries drenched in rich hot dark chocolate ganache",
    prepTime: "3 mins fresh",
    servingStyle: "Clear Cup + Wooden Fork",
    allergens: ["Soy Lecithin", "May contain trace dairy"],
    chocolateLayers: [LAYER_DARK],
    whatsInside: [
      { name: "Halved Fresh Strawberries", portion: "~180g packed cup", role: "Cool, juicy berry sweetness" },
      { name: "Hot Dark Chocolate", portion: "70g double-pour", role: "Rich bittersweet cocoa cascading between berry layers" },
      { name: "Wooden Tasting Fork", portion: "1 eco fork", role: "Clean cup dining" },
    ],
    howItsMade: [
      { step: 1, title: "Fresh Trim & Cut", detail: "Strawberries are hulled and halved right before assembly." },
      { step: 2, title: "Base Cocoa Pool", detail: "A warm ribbon of dark chocolate coats the bottom berry tier first." },
      { step: 3, title: "Top Crown Waterfall", detail: "Remaining strawberries mound over the rim and get a thick dark chocolate cascade." },
      { step: 4, title: "Serve Hot", detail: "Handed over with a wooden fork while molten and glossy." },
    ],
  },
  {
    id: "strawberry-white-cup",
    name: "White Chocolate Cup",
    category: "strawberry",
    subCategory: "Strawberry Cup",
    format: "cup",
    chocolateProfile: "white",
    priceDisplay: "₹170/-",
    image: `${import.meta.env.BASE_URL}images/strawberry_white_cup_1797948556540.jpg`,
    shortSubtitle: "Halved strawberries bathed in creamy ivory white chocolate cascades",
    prepTime: "3 mins fresh",
    servingStyle: "Clear Cup + Wooden Fork",
    allergens: ["Dairy", "Soy Lecithin"],
    chocolateLayers: [LAYER_WHITE],
    whatsInside: [
      { name: "Halved Fresh Strawberries", portion: "~180g packed cup", role: "Bright berry acidity balancing ivory cream" },
      { name: "Warm Ivory White Chocolate", portion: "70g silky melt", role: "Smooth cocoa-butter velvet sauce throughout" },
      { name: "Wooden Tasting Fork", portion: "1 eco fork", role: "For scooping berries coated in white chocolate" },
    ],
    howItsMade: [
      { step: 1, title: "Dry & Halve Berries", detail: "Strawberries are chilled, pat-dried, and halved into crisp cup-sized pieces." },
      { step: 2, title: "Mid-Cup Cream Layer", detail: "White chocolate is ladled over the first layer of berries inside the cup." },
      { step: 3, title: "Ivory Crown Pour", detail: "Top berries are generously draped in flowing white chocolate ribbons." },
      { step: 4, title: "Serve Fresh", detail: "Tucked with a wooden fork and served right away." },
    ],
  },
  {
    id: "strawberry-loaded-cup",
    name: "Fully Loaded Choco Cup",
    category: "strawberry",
    subCategory: "Strawberry Cup",
    format: "cup",
    chocolateProfile: "triple",
    priceDisplay: "₹200/-",
    badge: "Best Selling",
    image: `${import.meta.env.BASE_URL}images/strawberry_loaded_cup_1797948574215.jpg`,
    shortSubtitle: "Fresh strawberries, triple chocolate cascade, biscuit crunch, roasted nuts & choco curls",
    prepTime: "4 mins fresh",
    servingStyle: "Clear Cup + Wooden Fork",
    allergens: ["Dairy", "Gluten (Biscuit)", "Tree Nuts", "Soy Lecithin"],
    chocolateLayers: [
      { ...LAYER_MILK, percent: 34 },
      { ...LAYER_DARK, percent: 33 },
      { ...LAYER_WHITE, percent: 33 },
    ],
    whatsInside: [
      { name: "Fresh Halved Strawberries", portion: "~200g overflowing cup", role: "Cool juicy fruit layered in two tiers" },
      { name: "Milk + Dark + White Chocolate", portion: "85g triple cascade", role: "Three warm chocolate sauces layered & swirled" },
      { name: "Golden Biscuit Crunch", portion: "1 tbsp crushed", role: "Buttery crisp texture contrast" },
      { name: "Chopped Roasted Nuts", portion: "1 tbsp crumble", role: "Toasted nut crunch & aroma" },
      { name: "Chocolate Curls", portion: "Crown garnish", role: "Delicate melt-in-mouth cocoa shavings" },
    ],
    howItsMade: [
      { step: 1, title: "Double-Tier Berry Pack", detail: "Fresh halved strawberries fill the cup with an internal coat of milk & white chocolate." },
      { step: 2, title: "Triple Waterfall Drizzle", detail: "Top berries are drenched sequentially in hot milk, dark, and ivory white chocolate." },
      { step: 3, title: "Crunch & Nut Crusting", detail: "Crushed biscuit crumble and roasted nuts are scattered over the wet chocolate crown." },
      { step: 4, title: "Curl Finish & Fork", detail: "Topped with chocolate curls and a wooden fork — our #1 Best Selling cup." },
    ],
  },

  // ===================== BANANA CLASSIC & LOADED =====================
  {
    id: "banana-crunchy-stick",
    name: "Crunchy Choco Stick",
    category: "banana",
    subCategory: "Banana Classic",
    format: "stick",
    chocolateProfile: "milk",
    priceDisplay: "₹60/-",
    image: `${import.meta.env.BASE_URL}images/banana_crunchy_stick_1797948652574.jpg`,
    shortSubtitle: "Milk Chocolate + Biscuit Crush over thick golden banana medallions",
    prepTime: "2 mins fresh",
    servingStyle: "Bamboo Skewer",
    allergens: ["Dairy", "Gluten (Biscuit)", "Soy Lecithin"],
    chocolateLayers: [LAYER_MILK],
    whatsInside: [
      { name: "Fresh Ripe Banana Chunks", portion: "4 thick medallions", role: "Creamy, naturally sweet center" },
      { name: "Warm Milk Chocolate", portion: "35g glaze", role: "Binds the biscuit crunch onto every medallion" },
      { name: "Golden Biscuit Crush", portion: "2 tbsp crumble", role: "Crisp toasted biscuit exterior" },
    ],
    howItsMade: [
      { step: 1, title: "Fresh Slice & Skewer", detail: "Ripe bananas are sliced into thick medallions right to order and skewered." },
      { step: 2, title: "Milk Choco Dip", detail: "Coated evenly in warm, glossy milk chocolate." },
      { step: 3, title: "Biscuit Crush Coat", detail: "Dusted immediately with crushed butter biscuit while the glaze is wet." },
      { step: 4, title: "Served Crisp & Creamy", detail: "Crunchy golden shell outside, soft sweet banana inside." },
    ],
  },
  {
    id: "banana-silky-drip-stick",
    name: "Silky Drip Stick",
    category: "banana",
    subCategory: "Banana Classic",
    format: "stick",
    chocolateProfile: "milk",
    priceDisplay: "₹60/-",
    image: `${import.meta.env.BASE_URL}images/banana_milky_drip_stick_1797948552581.jpg`,
    shortSubtitle: "Thick Milk Chocolate + Silky Drizzle over creamy banana bites",
    prepTime: "2 mins fresh",
    servingStyle: "Bamboo Skewer",
    allergens: ["Dairy", "Soy Lecithin"],
    chocolateLayers: [LAYER_MILK],
    whatsInside: [
      { name: "Fresh Ripe Banana Chunks", portion: "4 thick medallions", role: "Soft tropical sweetness" },
      { name: "Thick Milk Chocolate", portion: "32g base dip", role: "Rich, smooth milk cocoa coat" },
      { name: "Silky Drizzle Finish", portion: "15g extra pour", role: "Double-gloss flowing drip texture" },
    ],
    howItsMade: [
      { step: 1, title: "Cut & Skewer", detail: "Fresh banana is cut into four even coins and threaded securely onto a skewer." },
      { step: 2, title: "Thick Milk Chocolate Coat", detail: "Dipped in thick warm milk chocolate for full coverage." },
      { step: 3, title: "Silky Second Drizzle", detail: "Finished with flowing extra-silky chocolate ribbons dripping down the skewer." },
      { step: 4, title: "Served Hot", detail: "Handed over straight from the chocolate spout." },
    ],
  },
  {
    id: "banana-midnight-dark",
    name: "Signature Midnight Dark",
    category: "banana",
    subCategory: "Banana Classic",
    format: "stick",
    chocolateProfile: "dark",
    priceDisplay: "₹70/-",
    badge: "Signature",
    image: `${import.meta.env.BASE_URL}images/banana_midnight_dark_stick_1797948563748.jpg`,
    shortSubtitle: "Hot Dark Chocolate Dripp over thick sweet banana chunks",
    prepTime: "2 mins fresh",
    servingStyle: "Bamboo Skewer",
    allergens: ["Soy Lecithin", "May contain trace dairy"],
    chocolateLayers: [LAYER_DARK],
    whatsInside: [
      { name: "Fresh Ripe Banana Chunks", portion: "4 thick medallions", role: "Creamy sweet counterbalance to intense cocoa" },
      { name: "Hot Dark Chocolate Dripp", portion: "40g deep pour", role: "Bold bittersweet chocolate with velvet gloss" },
    ],
    howItsMade: [
      { step: 1, title: "Fresh Medallion Cut", detail: "Thick banana rounds are cut fresh and skewered upright." },
      { step: 2, title: "Hot Dark Chocolate Pour", detail: "Drenched slowly in hot dark chocolate kept silky and aromatic." },
      { step: 3, title: "Double Drip Glaze", detail: "A second dark drizzle creates deep glossy waves over each slice." },
      { step: 4, title: "Serve Fresh", detail: "Balanced sweet-and-bitter treat crafted to order." },
    ],
  },
  {
    id: "banana-triple-drip-stick",
    name: "Triple Choco Drip Stick",
    category: "banana",
    subCategory: "Banana Loaded",
    format: "stick",
    chocolateProfile: "triple",
    priceDisplay: "₹80/-",
    image: `${import.meta.env.BASE_URL}images/banana_triple_drip_stick_1797948582881.jpg`,
    shortSubtitle: "Milk + Dark + White Chocolate Layers cascading over banana medallions",
    prepTime: "3 mins fresh",
    servingStyle: "Bamboo Skewer",
    allergens: ["Dairy", "Soy Lecithin"],
    chocolateLayers: [
      { ...LAYER_MILK, percent: 34 },
      { ...LAYER_DARK, percent: 33 },
      { ...LAYER_WHITE, percent: 33 },
    ],
    whatsInside: [
      { name: "Fresh Ripe Banana Chunks", portion: "4 thick medallions", role: "Soft golden fruit core" },
      { name: "Milk Chocolate Layer", portion: "16g coat", role: "Creamy sweet layer" },
      { name: "Dark Chocolate Layer", portion: "16g ribbon", role: "Rich cocoa contrast" },
      { name: "White Chocolate Layer", portion: "14g swirl", role: "Velvety ivory sweetness" },
    ],
    howItsMade: [
      { step: 1, title: "Banana Skewer", detail: "Four thick banana slices are skewered cleanly with spacing for chocolate waterfalls." },
      { step: 2, title: "Milk Chocolate Base", detail: "Coated first in warm milk chocolate." },
      { step: 3, title: "Dark & White Ribbons", detail: "Alternating dark and ivory white chocolate drizzles are layered across all four pieces." },
      { step: 4, title: "Serve Loaded", detail: "Delivered glistening with all three chocolate flavors." },
    ],
  },
  {
    id: "banana-crunch-bomb",
    name: "Choco Crunch Bomb",
    category: "banana",
    subCategory: "Banana Loaded",
    format: "stick",
    chocolateProfile: "triple",
    priceDisplay: "₹100/-",
    badge: "Most Ordered",
    image: `${import.meta.env.BASE_URL}images/banana_crunch_bomb_1797948605435.jpg`,
    shortSubtitle: "3 Layered Choco + Oreo + Nuts + Sprinkles — our crunchiest loaded stick",
    prepTime: "3 mins fresh",
    servingStyle: "Bamboo Skewer",
    allergens: ["Dairy", "Gluten (Oreo)", "Tree Nuts", "Soy Lecithin"],
    chocolateLayers: [
      { ...LAYER_MILK, percent: 34 },
      { ...LAYER_DARK, percent: 33 },
      { ...LAYER_WHITE, percent: 33 },
    ],
    whatsInside: [
      { name: "Fresh Ripe Banana Chunks", portion: "4 thick medallions", role: "Creamy fruit anchor" },
      { name: "3 Layered Chocolate", portion: "45g Milk + Dark + White", role: "Thick molten blanket holding every topping" },
      { name: "Crushed Oreo Crumble", portion: "1.5 tbsp", role: "Crunchy dark cocoa cookie crust" },
      { name: "Roasted Chopped Nuts", portion: "1 tbsp", role: "Toasted nutty crunch & aroma" },
      { name: "Rainbow & Choco Sprinkles", portion: "1 tsp finish", role: "Crisp sweet crunch & pop of color" },
    ],
    howItsMade: [
      { step: 1, title: "Skewer Fresh Banana", detail: "Four thick banana slices are cut fresh and skewered." },
      { step: 2, title: "3-Layer Chocolate Coat", detail: "Generously layered with milk, dark, and white melted chocolate." },
      { step: 3, title: "Oreo & Nut Armor", detail: "Rolled and dusted thoroughly with Oreo crush and roasted chopped nuts while wet." },
      { step: 4, title: "Sprinkle Crown", detail: "Finished with crisp sprinkles and served hot — our Most Ordered Banana stick!" },
    ],
  },

  // ===================== MARSHMALLOW STICKS & CUPS =====================
  {
    id: "marshmallow-midnight-stick",
    name: "Midnight Choco Stick",
    category: "marshmallow",
    subCategory: "Marshmallow Sticks",
    format: "stick",
    chocolateProfile: "dark",
    priceDisplay: "₹60/-",
    image: `${import.meta.env.BASE_URL}images/marshmallow_midnight_stick.jpg`,
    shortSubtitle: "Pillowy soft marshmallows glazed in rich Dark Chocolate",
    prepTime: "2 mins fresh",
    servingStyle: "Bamboo Skewer",
    allergens: ["Soy Lecithin", "Gelatin", "May contain trace dairy"],
    chocolateLayers: [LAYER_DARK],
    whatsInside: [
      { name: "Fluffy Vanilla Marshmallows", portion: "4 marshmallows", role: "Airy, melt-in-mouth pillowy base" },
      { name: "Hot Dark Chocolate", portion: "35g warm pour", role: "Deep bittersweet chocolate shell over sweet mallow" },
    ],
    howItsMade: [
      { step: 1, title: "Skewer Soft Mallows", detail: "Four fresh, pillowy vanilla marshmallows are threaded onto a wooden skewer." },
      { step: 2, title: "Dark Chocolate Pour", detail: "Warm dark chocolate is poured slowly so it drapes smoothly over each mallow." },
      { step: 3, title: "Served Glossy", detail: "Handed over while the chocolate sheen hugs the soft marshmallow." },
    ],
  },
  {
    id: "marshmallow-milky-bliss-stick",
    name: "Milky Bliss Stick",
    category: "marshmallow",
    subCategory: "Marshmallow Sticks",
    format: "stick",
    chocolateProfile: "milk",
    priceDisplay: "₹70/-",
    image: `${import.meta.env.BASE_URL}images/marshmallow_milky_bliss_stick_1797948553906.jpg`,
    shortSubtitle: "4 fluffy marshmallows bathed in creamy warm Milk Chocolate",
    prepTime: "2 mins fresh",
    servingStyle: "Bamboo Skewer",
    allergens: ["Dairy", "Soy Lecithin", "Gelatin"],
    chocolateLayers: [LAYER_MILK],
    whatsInside: [
      { name: "Fluffy Vanilla Marshmallows", portion: "4 marshmallows", role: "Cloud-soft sweet vanilla puff" },
      { name: "Warm Milk Chocolate", portion: "38g glaze", role: "Silky, nostalgic milk-cocoa blanket" },
    ],
    howItsMade: [
      { step: 1, title: "Skewer Alignment", detail: "Four full-sized vanilla marshmallows are skewered evenly." },
      { step: 2, title: "Warm Milk Drizzle", detail: "Coated generously from top to bottom in warm milk chocolate." },
      { step: 3, title: "Served Velvet-Warm", detail: "Handed over while the chocolate is molten and glossy." },
    ],
  },
  {
    id: "marshmallow-triple-stick",
    name: "Triple Choco Stick",
    category: "marshmallow",
    subCategory: "Marshmallow Sticks",
    format: "stick",
    chocolateProfile: "triple",
    priceDisplay: "₹80/-",
    image: `${import.meta.env.BASE_URL}images/marshmallow_triple_stick_1797948566513.jpg`,
    shortSubtitle: "Fluffy marshmallows laced in Milk, Dark & White chocolate ribbons",
    prepTime: "3 mins fresh",
    servingStyle: "Bamboo Skewer",
    allergens: ["Dairy", "Soy Lecithin", "Gelatin"],
    chocolateLayers: [
      { ...LAYER_MILK, percent: 34 },
      { ...LAYER_DARK, percent: 33 },
      { ...LAYER_WHITE, percent: 33 },
    ],
    whatsInside: [
      { name: "Fluffy Vanilla Marshmallows", portion: "4 marshmallows", role: "Soft pillowy canvas" },
      { name: "Milk + Dark + White Chocolate", portion: "45g trio drizzle", role: "Layered ribbons combining all three chocolate notes" },
    ],
    howItsMade: [
      { step: 1, title: "Skewer Prep", detail: "Four soft marshmallows are mounted on a bamboo skewer." },
      { step: 2, title: "Milk & Dark Base", detail: "First coated in alternating ribbons of warm milk and dark chocolate." },
      { step: 3, title: "Ivory White Finish", detail: "Cross-hatched drizzles of creamy white chocolate complete the trio." },
    ],
  },
  {
    id: "marshmallow-dark-delight-cup",
    name: "Dark Delight Cup",
    category: "marshmallow",
    subCategory: "Signature Marshmallow Cup",
    format: "cup",
    chocolateProfile: "dark",
    priceDisplay: "₹140/-",
    image: `${import.meta.env.BASE_URL}images/marshmallow_dark_delight_cup_1797948575390.jpg`,
    shortSubtitle: "Signature cup packed with soft marshmallows drenched in dark chocolate",
    prepTime: "3 mins fresh",
    servingStyle: "Clear Cup + Wooden Fork",
    allergens: ["Soy Lecithin", "Gelatin", "May contain trace dairy"],
    chocolateLayers: [LAYER_DARK],
    whatsInside: [
      { name: "Mini & Classic Marshmallows", portion: "Full packed cup", role: "Warm-softening pillowy puffs" },
      { name: "Hot Dark Chocolate Sauce", portion: "70g warm flood", role: "Deep bittersweet chocolate pooling through every layer" },
      { name: "Wooden Tasting Fork", portion: "1 eco fork", role: "For scooping warm chocolate-dipped mallows" },
    ],
    howItsMade: [
      { step: 1, title: "Mallow Cup Layering", detail: "Marshmallows are layered into the cup for maximum chocolate-to-mallow pockets." },
      { step: 2, title: "Mid-Cup Dark Drizzle", detail: "Warm dark chocolate is poured at mid-fill so lower mallows are coated thoroughly." },
      { step: 3, title: "Crown Pour & Serve", detail: "Topped off with glossy dark chocolate sauce that gently softens the marshmallows." },
    ],
  },
  {
    id: "marshmallow-milky-melt-cup",
    name: "Milky Melt Cup",
    category: "marshmallow",
    subCategory: "Signature Marshmallow Cup",
    format: "cup",
    chocolateProfile: "milk",
    priceDisplay: "₹140/-",
    image: `${import.meta.env.BASE_URL}images/marshmallow_milky_melt_cup_1797948584947.jpg`,
    shortSubtitle: "Pillowy marshmallows swimming in warm, silky melted milk chocolate",
    prepTime: "3 mins fresh",
    servingStyle: "Clear Cup + Wooden Fork",
    allergens: ["Dairy", "Soy Lecithin", "Gelatin"],
    chocolateLayers: [LAYER_MILK],
    whatsInside: [
      { name: "Mini & Classic Marshmallows", portion: "Full packed cup", role: "Soft vanilla marshmallow puffs" },
      { name: "Silky Milk Chocolate Melt", portion: "70g warm pour", role: "Smooth, creamy milk chocolate flooding every pocket" },
      { name: "Wooden Tasting Fork", portion: "1 eco fork", role: "For clean dipping" },
    ],
    howItsMade: [
      { step: 1, title: "Cup Fill", detail: "Soft marshmallows are stacked neatly inside a clear Berry Drip cup." },
      { step: 2, title: "Warm Milk Melt Pour", detail: "Flooded in two pours of warm milk chocolate so mallows turn pillowy-soft." },
      { step: 3, title: "Fork & Handover", detail: "Served hot with a wooden fork while molten and silky." },
    ],
  },
  {
    id: "marshmallow-choco-blast-cup",
    name: "Choco Blast Loaded Cup",
    category: "marshmallow",
    subCategory: "Signature Marshmallow Cup",
    format: "cup",
    chocolateProfile: "triple",
    priceDisplay: "₹160/-",
    badge: "Loaded Signature",
    image: `${import.meta.env.BASE_URL}images/marshmallow_choco_blast_cup_1797948594691.jpg`,
    shortSubtitle: "Layered marshmallows with triple chocolate, Oreo crumble & dark choco chips",
    prepTime: "4 mins fresh",
    servingStyle: "Clear Cup + Wooden Fork",
    allergens: ["Dairy", "Gluten (Cookie)", "Soy Lecithin", "Gelatin"],
    chocolateLayers: [
      { ...LAYER_MILK, percent: 34 },
      { ...LAYER_DARK, percent: 33 },
      { ...LAYER_WHITE, percent: 33 },
    ],
    whatsInside: [
      { name: "Fluffy Marshmallows", portion: "Full stacked cup", role: "Gooey sweet cloud base" },
      { name: "Milk + Dark + White Chocolate", portion: "80g triple layers", role: "Triple molten chocolate ribbons" },
      { name: "Crushed Cookie / Oreo Crunch", portion: "1.5 tbsp", role: "Crispy chocolate-cookie texture" },
      { name: "Dark Choco Chips", portion: "1 tbsp crown", role: "Extra cocoa bite in every spoonful" },
    ],
    howItsMade: [
      { step: 1, title: "Layered Mallow & Ganache", detail: "Alternating layers of dark, milk, and white chocolate build inside the cup." },
      { step: 2, title: "Mallow Crown", detail: "Piled high with soft marshmallows drizzled in warm chocolate." },
      { step: 3, title: "Cookie & Chip Blast", detail: "Finished with crushed chocolate cookie crumble and dark choco chips." },
      { step: 4, title: "Serve Fresh", detail: "Delivered with a wooden fork for indulgent dipping." },
    ],
  },

  // ===================== COMBOS, SETS, SHAKES & SHOTS =====================
  {
    id: "couple-combo-offer",
    name: "Couple Combo",
    category: "specials",
    subCategory: "Combo Offer",
    format: "combo",
    chocolateProfile: "triple",
    priceDisplay: "₹299/-",
    badge: "Combo Offer",
    image: `${import.meta.env.BASE_URL}images/couple_combo_offer.jpg`,
    shortSubtitle: "1 Loaded Chocolate Cup + 2 Chocolate Sticks — made for sharing",
    prepTime: "5 mins fresh",
    servingStyle: "1 Loaded Cup + 2 Skewers",
    allergens: ["Dairy", "Gluten", "Tree Nuts", "Soy Lecithin"],
    chocolateLayers: [
      { ...LAYER_MILK, percent: 34 },
      { ...LAYER_DARK, percent: 33 },
      { ...LAYER_WHITE, percent: 33 },
    ],
    whatsInside: [
      { name: "1 Loaded Chocolate Cup", portion: "Full signature cup", role: "Fresh strawberries drenched in triple chocolate, crunch & nuts" },
      { name: "2 Chocolate Sticks", portion: "2 fresh skewers", role: "Your pick of chocolate-dipped fruit or marshmallow sticks" },
      { name: "Dual Wooden Forks", portion: "2 eco forks", role: "Built for sharing together" },
    ],
    howItsMade: [
      { step: 1, title: "Choose Your 2 Sticks", detail: "Pick any two classic chocolate sticks to pair alongside the loaded cup." },
      { step: 2, title: "Assemble Loaded Cup", detail: "Fresh strawberries are layered with triple melted chocolate, biscuit crunch, nuts & curls." },
      { step: 3, title: "Dip Sticks Fresh", detail: "Both skewers are dipped and drizzled fresh so everything arrives hot at once." },
      { step: 4, title: "Couple Handover", detail: "Served together at just ₹299/-." },
    ],
  },
  {
    id: "choco-lava-mallow-set",
    name: "Signature Choco Lava Mallow Set",
    category: "specials",
    subCategory: "Signature Sharing Set",
    format: "set",
    chocolateProfile: "dark",
    priceDisplay: "₹180/-",
    badge: "Best Price",
    image: `${import.meta.env.BASE_URL}images/choco_lava_mallow_set.jpg`,
    shortSubtitle: "Roasted Marshmallow + Rich Melted Chocolate Dip + Crunchy Topping • Serves 2–3",
    prepTime: "4 mins fresh",
    servingStyle: "Dipping Bowl + Platter (2–3 People)",
    allergens: ["Dairy", "Soy Lecithin", "Gelatin"],
    chocolateLayers: [
      { ...LAYER_DARK, percent: 60 },
      { ...LAYER_MILK, percent: 40 },
    ],
    whatsInside: [
      { name: "Plump Marshmallows", portion: "12–14 full mallows", role: "Lightly toasted & fresh pillowy marshmallows around the platter" },
      { name: "Rich Melted Chocolate Dip", portion: "120g lava bowl", role: "Warm, glossy dipping pool right in the center" },
      { name: "Crunchy Sprinkle & Choco Topping", portion: "Dip & roll finish", role: "Crisp cocoa & rainbow sprinkles for coating every bite" },
    ],
    howItsMade: [
      { step: 1, title: "Warm Chocolate Lava Bowl", detail: "Hot melted chocolate is poured into the central dipping bowl until swirling and glossy." },
      { step: 2, title: "Marshmallow Ring & Toast", detail: "Plump marshmallows are arranged around the bowl, with a centerpiece toasted mallow on a skewer." },
      { step: 3, title: "Crunchy Coating", detail: "The centerpiece marshmallow is dipped into molten chocolate and rolled in chocolate & rainbow sprinkles." },
      { step: 4, title: "Dip & Share", detail: "Served warm with skewers for 2–3 people to dip, drip, and customize." },
    ],
  },
  {
    id: "cocoa-drip-shake",
    name: "Cocoa Drip Shake",
    category: "specials",
    subCategory: "Signature Beverage",
    format: "shake",
    chocolateProfile: "milk",
    priceDisplay: "₹80/-",
    badge: "Just ₹80/-",
    image: `${import.meta.env.BASE_URL}images/cocoa_drip_shake.jpg`,
    shortSubtitle: "Thick chilled cocoa shake swirled with dark chocolate cup drips",
    prepTime: "3 mins fresh",
    servingStyle: "Domed Cup + Wide Straw",
    allergens: ["Dairy", "Soy Lecithin"],
    chocolateLayers: [
      { ...LAYER_MILK, percent: 70 },
      { ...LAYER_DARK, percent: 30 },
    ],
    whatsInside: [
      { name: "Chilled Cocoa Milk Blend", portion: "350ml thick shake", role: "Creamy cold cocoa body spun thick & frothy" },
      { name: "Hot Dark Chocolate Wall Drip", portion: "Cup-rim glaze", role: "Rich chocolate cascades inside the clear cup walls" },
      { name: "Domed Cup & Paper Straw", portion: "1 serving", role: "Easy cold sip alongside hot dipped desserts" },
    ],
    howItsMade: [
      { step: 1, title: "Chocolate-Drip the Cup", detail: "Warm dark chocolate is drizzled around the inside rim of the clear cup so thick drips cling down the walls." },
      { step: 2, title: "Blend Thick Cocoa Shake", detail: "Chilled milk, rich cocoa, and chocolate syrup are blended thick and frothy." },
      { step: 3, title: "Pour & Cap", detail: "Poured carefully inside the chocolate-dripped cup and topped with a dome lid & wide straw." },
    ],
  },
  {
    id: "strawberry-chocolate-shots",
    name: "Strawberry Chocolate Shots",
    category: "specials",
    subCategory: "Shots",
    format: "shot",
    chocolateProfile: "dark",
    priceDisplay: "₹20/-",
    badge: "Just ₹20/-",
    image: `${import.meta.env.BASE_URL}images/strawberry_chocolate_shot.jpg`,
    shortSubtitle: "Cored fresh strawberry rimmed in sugar crystals & filled with hot melted chocolate",
    prepTime: "1 min fresh",
    servingStyle: "Single-Bite Edible Shot",
    allergens: ["Dairy", "Soy Lecithin"],
    chocolateLayers: [LAYER_DARK],
    whatsInside: [
      { name: "Jumbo Cored Strawberry", portion: "1 hollowed berry", role: "Fresh juicy edible shot cup" },
      { name: "Hot Melted Chocolate Fill", portion: "15g rich pour", role: "Velvety warm chocolate piped inside the strawberry" },
      { name: "Fine Sugar Crystal Rim", portion: "Light sparkle coat", role: "Delicate crisp crunch on the outer berry bite" },
    ],
    howItsMade: [
      { step: 1, title: "Core Jumbo Strawberry", detail: "A firm ripe strawberry is trimmed flat at the base and hollowed cleanly in the center." },
      { step: 2, title: "Sugar Sparkle Dusting", detail: "Lightly rolled in fine sugar crystals for subtle texture and sparkle." },
      { step: 3, title: "Pipe Hot Chocolate", detail: "Filled right to the brim with hot glossy melted chocolate and served in one decadent bite." },
    ],
  },
]

export const CATEGORY_META: Record<
  MenuCategory,
  { label: string; tagline: string }
> = {
  strawberry: {
    label: "Strawberry",
    tagline: "Fresh chilled strawberries on sticks & layered clear cups",
  },
  banana: {
    label: "Banana",
    tagline: "Thick fresh-cut banana medallions in Classic & Loaded drips",
  },
  marshmallow: {
    label: "Marshmallow",
    tagline: "Pillowy marshmallows on skewers & Signature Marshmallow Cups",
  },
  specials: {
    label: "Combos, Sets & Shakes",
    tagline: "Couple Combo (₹299), Choco Lava Mallow Set (₹180), Cocoa Drip Shake (₹80) & Shots (₹20)",
  },
}
