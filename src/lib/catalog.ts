import { discountPercent } from "./format";
import type { PriceBandId, Product, SortOption } from "../types";

export interface SortChoice {
  id: SortOption;
  label: string;
}

export const SORT_OPTIONS: SortChoice[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "rating", label: "Top rated" },
  { id: "discount", label: "Biggest discount" },
];

export interface PriceBand {
  id: PriceBandId;
  label: string;
  /** Lowest price in the band (inclusive). */
  min: number;
  /** Highest price in the band (exclusive). */
  max: number;
}

export const PRICE_BANDS: PriceBand[] = [
  { id: "all", label: "All prices", min: 0, max: Number.POSITIVE_INFINITY },
  { id: "under-1000", label: "Under ₹1,000", min: 0, max: 1000 },
  { id: "1000-2500", label: "₹1,000 – ₹2,500", min: 1000, max: 2500 },
  { id: "2500-6000", label: "₹2,500 – ₹6,000", min: 2500, max: 6000 },
  { id: "over-6000", label: "Over ₹6,000", min: 6000, max: Number.POSITIVE_INFINITY },
];

/** True when the price sits inside the chosen band. An unknown band matches all. */
export function inPriceBand(price: number, bandId: PriceBandId): boolean {
  const band = PRICE_BANDS.find((item) => item.id === bandId);
  if (!band) return true;
  return price >= band.min && price < band.max;
}

/** Return a sorted copy of the list. "featured" keeps the catalog order. */
export function sortProducts(items: Product[], sort: SortOption): Product[] {
  if (sort === "featured") return items;
  const sorted = [...items];

  switch (sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      break;
    case "discount":
      sorted.sort(
        (a, b) =>
          discountPercent(b.price, b.mrp) - discountPercent(a.price, a.mrp) ||
          a.price - b.price,
      );
      break;
  }

  return sorted;
}
