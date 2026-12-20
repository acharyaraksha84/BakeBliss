import { CakeItem, Testimonial } from '../types';

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1609618297918-5d63310dd266?auto=format&fit=crop&w=1800&q=85';

export const ABOUT_IMAGE_PRIMARY =
  'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=85';

export const ABOUT_IMAGE_SECONDARY =
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85';

const CAKE_SIZES = [
  { label: '500g', multiplier: 1, servings: 'Serves 4–6' },
  { label: '1kg', multiplier: 1.85, servings: 'Serves 8–12' },
  { label: '2kg', multiplier: 3.45, servings: 'Serves 18–24' },
];

const CUPCAKE_SIZES = [
  { label: 'Box of 6', multiplier: 1, servings: '6 pcs' },
  { label: 'Box of 12', multiplier: 1.85, servings: '12 pcs' },
  { label: 'Box of 24', multiplier: 3.4, servings: '24 pcs' },
];

export const SIGNATURE_CAKES: CakeItem[] = [
  {
    id: 'belgian-truffle-berry',
    name: 'Belgian Truffle & Berry',
    description:
      '70% dark Belgian chocolate sponge layered with silky ganache and crowned with fresh orchard strawberries.',
    basePrice: 890,
    categories: ['Birthday', 'Eggless'],
    image:
      'https://images.unsplash.com/photo-1609618297918-5d63310dd266?auto=format&fit=crop&w=900&q=80',
    badge: 'Bestseller',
    isEggless: true,
    sizes: CAKE_SIZES,
  },
  {
    id: 'ivory-floral-wedding',
    name: 'Ivory Garden Floral Cake',
    description:
      'Vanilla bean almond tiers dressed in Swiss meringue buttercream and hand-arranged seasonal blooms.',
    basePrice: 2450,
    categories: ['Wedding'],
    image:
      'https://images.unsplash.com/photo-1614878257906-91bdeb16c470?auto=format&fit=crop&w=900&q=80',
    badge: 'Signature Tier',
    sizes: [
      { label: '1kg', multiplier: 1, servings: 'Serves 10–12' },
      { label: '2kg', multiplier: 1.9, servings: 'Serves 20–24' },
      { label: '3kg', multiplier: 2.75, servings: 'Serves 32–40' },
    ],
  },
  {
    id: 'crimson-red-velvet',
    name: 'Crimson Red Velvet Royale',
    description:
      'Velvety cocoa-tinted sponge paired with whipped Madagascar vanilla cream cheese frosting.',
    basePrice: 920,
    categories: ['Birthday', 'Wedding'],
    image:
      'https://images.unsplash.com/photo-1574473321878-56823b9e2768?auto=format&fit=crop&w=900&q=80',
    badge: 'Chef’s Pick',
    sizes: CAKE_SIZES,
  },
  {
    id: 'rosewater-strawberry-velvet',
    name: 'Rosewater Strawberry Shortcake',
    description:
      'Cloud-soft eggless sponge brushed with rose syrup, fresh mascarpone cream, and macerated berries.',
    basePrice: 840,
    categories: ['Birthday', 'Eggless'],
    image:
      'https://images.unsplash.com/photo-1561924607-7e9b21fb51ec?auto=format&fit=crop&w=900&q=80',
    isEggless: true,
    sizes: CAKE_SIZES,
  },
  {
    id: 'classic-three-tier-pearl',
    name: 'Pearl Three-Tier Celebration',
    description:
      'Timeless tiered heirloom cake finished in satin ivory frosting, delicate pearls, and gold-leaf accents.',
    basePrice: 3200,
    categories: ['Wedding', 'Eggless'],
    image:
      'https://images.unsplash.com/photo-1741865079571-6efd72a6cf92?auto=format&fit=crop&w=900&q=80',
    badge: 'Luxury',
    isEggless: true,
    sizes: [
      { label: '1.5kg', multiplier: 1, servings: 'Serves 16–20' },
      { label: '2.5kg', multiplier: 1.6, servings: 'Serves 28–34' },
      { label: '4kg', multiplier: 2.45, servings: 'Serves 48–56' },
    ],
  },
  {
    id: 'red-velvet-cupcakes',
    name: 'Red Velvet Swirl Cupcakes',
    description:
      'Tender mini crimson sponges swirled sky-high with tangy cream cheese buttercream and cocoa dust.',
    basePrice: 540,
    categories: ['Cupcakes', 'Birthday'],
    image:
      'https://images.unsplash.com/photo-1761746350777-b86ae72e8f41?auto=format&fit=crop&w=900&q=80',
    isCupcake: true,
    sizes: CUPCAKE_SIZES,
  },
  {
    id: 'artisan-frosted-cupcakes',
    name: 'Blush Vanilla & Cocoa Cupcakes',
    description:
      'Assorted eggless cupcake box featuring Madagascar vanilla, salted caramel, and blush berry buttercream.',
    basePrice: 520,
    categories: ['Cupcakes', 'Eggless'],
    image:
      'https://images.unsplash.com/photo-1599785209796-786432b228bc?auto=format&fit=crop&w=900&q=80',
    badge: 'Gift Box',
    isEggless: true,
    isCupcake: true,
    sizes: CUPCAKE_SIZES,
  },
  {
    id: 'pistachio-berry-gateau',
    name: 'Pistachio & Wild Berry Gâteau',
    description:
      'Roasted Iranian pistachio sponge folded with cardamom cream, raspberry compote, and edible petals.',
    basePrice: 980,
    categories: ['Wedding', 'Birthday', 'Eggless'],
    image:
      'https://images.unsplash.com/photo-1716579862099-acd0967de37b?auto=format&fit=crop&w=900&q=80',
    badge: 'New',
    isEggless: true,
    sizes: CAKE_SIZES,
  },
  {
    id: 'dark-cocoa-cream',
    name: 'Midnight Cocoa & Fresh Cream',
    description:
      'Rich espresso-kissed chocolate layers paired with airy whipped cream and ripe strawberry ribbons.',
    basePrice: 860,
    categories: ['Birthday'],
    image:
      'https://images.unsplash.com/photo-1647188842142-ab7fb7178eb8?auto=format&fit=crop&w=900&q=80',
    sizes: CAKE_SIZES,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Meera Kapoor',
    occasion: 'Wedding Reception',
    rating: 5,
    quote:
      'Our ivory three-tier cake looked like it belonged in a bridal magazine and tasted even better. Guests are still messaging us about the pistachio raspberry layer!',
    cakeOrdered: 'Ivory Garden Floral Cake',
    initials: 'MK',
  },
  {
    id: 't2',
    name: 'Rohan Deshmukh',
    occasion: '30th Birthday',
    rating: 5,
    quote:
      'I uploaded a quick Pinterest sketch through the custom builder and BakeBliss nailed every gold-leaf swirl. Delivered right on time, chilled and spotless.',
    cakeOrdered: 'Custom Belgian Truffle Tier',
    initials: 'RD',
  },
  {
    id: 't3',
    name: 'Priya Nair',
    occasion: 'Anniversary',
    rating: 5,
    quote:
      'Finally an eggless bakery that doesn’t compromise on crumb or lightness! The Rosewater Strawberry Shortcake was airy, balanced, and never overly sweet.',
    cakeOrdered: 'Rosewater Strawberry Shortcake',
    initials: 'PN',
  },
  {
    id: 't4',
    name: 'Siddharth & Kavya',
    occasion: 'Baby Shower',
    rating: 5,
    quote:
      'The blush cupcake boxes stole the entire dessert table. Every detail—from the hand-tied ribbon to the creamy frosting—felt so thoughtful and artisanal.',
    cakeOrdered: 'Blush Vanilla & Cocoa Cupcakes',
    initials: 'SK',
  },
];

export const CUSTOM_OPTIONS = {
  flavors: [
    { name: 'Belgian Dark Chocolate', priceAdd: 200, swatch: '#4A2C20' },
    { name: 'Vanilla Bean & Berry', priceAdd: 0, swatch: '#F5E6D3' },
    { name: 'Red Velvet', priceAdd: 180, swatch: '#8E2A32' },
    { name: 'Roasted Pistachio Rose', priceAdd: 280, swatch: '#A3B18A' },
    { name: 'Salted Caramel Hazelnut', priceAdd: 240, swatch: '#C68B59' },
    { name: 'Lemon Elderflower', priceAdd: 160, swatch: '#F2E2A2' },
  ],
  sponges: [
    { name: 'Classic Velvet Sponge', priceAdd: 0 },
    { name: 'Rich Mud Cake', priceAdd: 180 },
    { name: 'Light Chiffon Sponge', priceAdd: 120 },
    { name: 'Gluten-Friendly Almond', priceAdd: 300 },
  ],
  frostings: [
    { name: 'Swiss Meringue Buttercream', priceAdd: 150, color: '#FBF6EE' },
    { name: 'Blush Whipped Ganache', priceAdd: 220, color: '#F3D5D0' },
    { name: 'Cream Cheese Frosting', priceAdd: 180, color: '#F6EFE6' },
    { name: 'Silky Dark Chocolate Ganache', priceAdd: 250, color: '#4B2E22' },
    { name: 'Champagne Chantilly Cream', priceAdd: 100, color: '#F4E5D2' },
  ],
  tierSizes: [
    { name: 'Single Tier (500g)', basePrice: 1150, tiers: 1, servings: '4–6 servings' },
    { name: 'Single Tier Tall (1kg)', basePrice: 1850, tiers: 1, servings: '10–12 servings' },
    { name: 'Two-Tier Classic (2kg)', basePrice: 3600, tiers: 2, servings: '20–24 servings' },
    { name: 'Three-Tier Grand (3.5kg)', basePrice: 6400, tiers: 3, servings: '38–45 servings' },
  ],
};
