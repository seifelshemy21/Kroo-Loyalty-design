export type CafeCategoryId =
  | 'all'
  | 'hot-coffee'
  | 'cold-coffee'
  | 'tea'
  | 'fresh-drinks'
  | 'bakery'
  | 'snacks';

export interface CafeCategory {
  id: CafeCategoryId;
  label: string;
}

export interface CafeProductVariation {
  label: string;
  priceEgp: number;
}

export interface CafeProduct {
  id: string;
  name: string;
  category: Exclude<CafeCategoryId, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  priceEgp: number;
  available: boolean;
  illustrationType: 'hot-cup' | 'iced-glass' | 'teapot' | 'citrus-glass' | 'pastry' | 'snack-plate';
  tone: 'terracotta' | 'moss' | 'mineral' | 'apricot' | 'umber';
  variations?: CafeProductVariation[];
  ingredients?: string[];
  dietaryTags?: string[];
}

export interface CafeMenuQuery {
  category?: CafeCategoryId;
  search?: string;
}
