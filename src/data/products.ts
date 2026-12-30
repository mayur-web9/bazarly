import type { Category, CategoryId, Product } from "../types";

export const categories: Category[] = [
  { id: "audio", name: "Audio", tagline: "Sound that moves" },
  { id: "electronics", name: "Electronics", tagline: "Smart picks" },
  { id: "fashion", name: "Fashion", tagline: "Wear the mood" },
  { id: "home", name: "Home & Kitchen", tagline: "Make it yours" },
  { id: "beauty", name: "Beauty", tagline: "Glow ritual" },
  { id: "grocery", name: "Grocery", tagline: "Fresh daily" },
];

export const products: Product[] = [
  {
    id: "orbit-anc-headphones",
    name: "Orbit ANC Headphones",
    category: "audio",
    price: 4499,
    mrp: 5999,
    rating: 4.6,
    reviews: 2140,
    image: "/img/headphones.jpg",
    blurb: "40 hr battery, deep quiet mode",
    badge: "Bestseller",
  },
  {
    id: "pulse-fit-smartwatch",
    name: "Pulse Fit Smartwatch",
    category: "electronics",
    price: 3299,
    mrp: 5499,
    rating: 4.4,
    reviews: 980,
    image: "/img/watch.jpg",
    blurb: "AMOLED dial, 7-day battery",
  },
  {
    id: "drift-court-sneakers",
    name: "Drift Court Sneakers",
    category: "fashion",
    price: 2799,
    mrp: 3999,
    rating: 4.5,
    reviews: 1320,
    image: "/img/sneakers.jpg",
    blurb: "Cushioned soles, all-day comfort",
    badge: "New",
  },
  {
    id: "brewly-pour-over-kettle",
    name: "Brewly Pour-Over Kettle",
    category: "home",
    price: 1899,
    mrp: 2499,
    rating: 4.7,
    reviews: 412,
    image: "/img/kettle.jpg",
    blurb: "Gooseneck spout, matte finish",
  },
  {
    id: "glow-ritual-face-set",
    name: "Glow Ritual Face Set",
    category: "beauty",
    price: 999,
    mrp: 1499,
    rating: 4.3,
    reviews: 760,
    image: "/img/skincare.jpg",
    blurb: "Cleanser, serum and night gel",
    badge: "Bestseller",
  },
  {
    id: "roam-22l-daypack",
    name: "Roam 22L Daypack",
    category: "fashion",
    price: 2199,
    mrp: 2999,
    rating: 4.5,
    reviews: 654,
    image: "/img/backpack.jpg",
    blurb: "Water-resistant, laptop sleeve",
  },
  {
    id: "solaris-sunglasses",
    name: "Solaris Sunglasses",
    category: "fashion",
    price: 1299,
    mrp: 1999,
    rating: 4.2,
    reviews: 305,
    image: "/img/sunglasses.jpg",
    blurb: "Polarised lenses, UV 400",
  },
  {
    id: "halo-bedside-lamp",
    name: "Halo Bedside Lamp",
    category: "home",
    price: 2499,
    mrp: 3299,
    rating: 4.6,
    reviews: 228,
    image: "/img/lamp.jpg",
    blurb: "Warm glow, touch dimmer",
    badge: "New",
  },
  {
    id: "terra-ceramic-mug",
    name: "Terra Ceramic Mug",
    category: "home",
    price: 549,
    mrp: 699,
    rating: 4.8,
    reviews: 1024,
    image: "/img/mug.jpg",
    blurb: "Hand-glazed, 350 ml",
  },
  {
    id: "retro-snap-camera",
    name: "Retro Snap Camera",
    category: "electronics",
    price: 6999,
    mrp: 8999,
    rating: 4.4,
    reviews: 187,
    image: "/img/camera.jpg",
    blurb: "Instant prints, vintage body",
  },
  {
    id: "boom-mini-speaker",
    name: "Boom Mini Speaker",
    category: "audio",
    price: 1999,
    mrp: 2999,
    rating: 4.3,
    reviews: 890,
    image: "/img/speaker.jpg",
    blurb: "Pocket size, 12 hr playtime",
  },
  {
    id: "woven-lounge-chair",
    name: "Woven Lounge Chair",
    category: "home",
    price: 8999,
    mrp: 12999,
    rating: 4.7,
    reviews: 96,
    image: "/img/chair.jpg",
    blurb: "Cane weave, solid teak frame",
    badge: "Premium",
  },
  {
    id: "daily-fresh-basket",
    name: "Daily Fresh Basket",
    category: "grocery",
    price: 449,
    mrp: 599,
    rating: 4.5,
    reviews: 540,
    image: "/img/groceries.jpg",
    blurb: "Fruit, greens and pantry staples",
  },
];

export const productById = new Map(products.map((p) => [p.id, p]));

const categoryNameById = new Map(categories.map((c) => [c.id, c.name]));

export function categoryName(id: CategoryId): string {
  return categoryNameById.get(id) ?? id;
}

/** Match each word in the query. Allows a trailing plural "s" (mugs → mug). */
export function searchProducts(list: Product[], query: string): Product[] {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return list;

  return list.filter((product) => {
    const haystack = `${product.name} ${product.blurb} ${categoryName(product.category)}`.toLowerCase();
    return tokens.every((token) => {
      if (haystack.includes(token)) return true;
      return token.length > 3 && token.endsWith("s") && haystack.includes(token.slice(0, -1));
    });
  });
}
