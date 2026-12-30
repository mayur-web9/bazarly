import {
  ArrowUpRight,
  CookingPot,
  Headphones,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { categories } from "../data/products";
import type { CategoryId } from "../types";

interface CategoriesProps {
  onSelect: (id: CategoryId) => void;
}

const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  audio: Headphones,
  electronics: Smartphone,
  fashion: Shirt,
  home: CookingPot,
  beauty: Sparkles,
  grocery: ShoppingBasket,
};

export function Categories({ onSelect }: CategoriesProps) {
  return (
    <section className="section categories" id="categories" aria-labelledby="categories-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">Shop by mood</p>
            <h2 id="categories-title">Find your aisle</h2>
          </div>
          <p className="section-note">
            Six small sections, each curated by hand. Tap a tile to filter the shelf.
          </p>
        </div>

        <div className="category-grid" data-reveal>
          {categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            return (
              <button
                key={category.id}
                type="button"
                className={`category-tile tile-${category.id}`}
                onClick={() => onSelect(category.id)}
              >
                <span className="category-icon" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <span className="category-text">
                  <span className="category-name">{category.name}</span>
                  <span className="category-tagline">{category.tagline}</span>
                </span>
                <ArrowUpRight className="category-arrow" size={20} aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
