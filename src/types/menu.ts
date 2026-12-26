export type MenuCategoryId =
  | 'all'
  | 'chefs-specials'
  | 'starters'
  | 'main-course'
  | 'indian-cuisine'
  | 'pizza-pasta'
  | 'desserts'
  | 'beverages';

export type DietaryType = 'veg' | 'non-veg';

export type DietaryFilter = 'all' | 'veg' | 'non-veg';

export interface CategoryDefinition {
  id: Exclude<MenuCategoryId, 'all'>;
  label: string;
  subtitle: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  price: number;
  dietary: DietaryType;
  bestseller?: boolean;
  description: string;
  fullDescription: string;
  ingredients: string[];
  prepTime: string;
  spiceLevel?: 'Mild' | 'Medium' | 'Rich & Spiced' | 'Delicate';
  allergens?: string;
  image: string;
  imagePosition?: string;
  imageScale?: number;
  servingNote?: string;
}
