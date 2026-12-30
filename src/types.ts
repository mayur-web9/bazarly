export type CategoryId =
  | "audio"
  | "electronics"
  | "fashion"
  | "home"
  | "beauty"
  | "grocery";

export type CategoryFilter = CategoryId | "all";

export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "discount";

export type PriceBandId =
  | "all"
  | "under-1000"
  | "1000-2500"
  | "2500-6000"
  | "over-6000";

export interface Category {
  id: CategoryId;
  name: string;
  tagline: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  image: string;
  blurb: string;
  badge?: string;
}
