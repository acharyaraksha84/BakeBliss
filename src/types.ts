export type CakeCategory = 'All' | 'Birthday' | 'Wedding' | 'Cupcakes' | 'Eggless';

export interface SizeOption {
  label: string;
  multiplier: number;
  servings: string;
}

export interface CakeItem {
  id: string;
  name: string;
  description: string;
  basePrice: number; // Base price for first size option (500g or Box of 6)
  categories: Exclude<CakeCategory, 'All'>[];
  image: string;
  badge?: string;
  isEggless?: boolean;
  isCupcake?: boolean;
  sizes: SizeOption[];
}

export interface CartItem {
  cartKey: string;
  id: string;
  name: string;
  size: string;
  unitPrice: number;
  quantity: number;
  image: string;
  isCustom?: boolean;
  customSummary?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  occasion: string;
  rating: number;
  quote: string;
  cakeOrdered: string;
  initials: string;
}

export interface CustomCakeConfig {
  flavor: string;
  spongeType: string;
  frosting: string;
  tierSize: string;
  eggPreference: 'Egg' | 'Eggless';
  message: string;
  deliveryDate: string;
  inspirationPhotoName: string;
  inspirationPhotoUrl: string | null;
  notes: string;
}
