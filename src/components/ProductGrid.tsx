import { ChevronDown, SearchX } from "lucide-react";
import { categories } from "../data/products";
import { PRICE_BANDS, SORT_OPTIONS } from "../lib/catalog";
import type { CategoryFilter, PriceBandId, Product, SortOption } from "../types";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  items: Product[];
  activeCategory: CategoryFilter;
  priceBand: PriceBandId;
  sort: SortOption;
  query: string;
  loading: boolean;
  onCategoryChange: (value: CategoryFilter) => void;
  onPriceBandChange: (value: PriceBandId) => void;
  onSortChange: (value: SortOption) => void;
  onQuickView: (productId: string) => void;
  onReset: () => void;
}

const SKELETON_COUNT = 8;

function SkeletonCard() {
  return (
    <div className="product-card skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton-media" />
      <div className="product-body">
        <div className="skeleton skeleton-line skeleton-line-sm" />
        <div className="skeleton skeleton-line skeleton-line-md" />
        <div className="skeleton skeleton-line skeleton-line-lg" />
        <div className="skeleton skeleton-line skeleton-line-price" />
        <div className="skeleton skeleton-btn" />
      </div>
    </div>
  );
}

export function ProductGrid({
  items,
  activeCategory,
  priceBand,
  sort,
  query,
  loading,
  onCategoryChange,
  onPriceBandChange,
  onSortChange,
  onQuickView,
  onReset,
}: ProductGridProps) {
  const activeName =
    activeCategory === "all"
      ? null
      : (categories.find((c) => c.id === activeCategory)?.name ?? null);

  const trimmedQuery = query.trim();

  return (
    <section
      className="section products"
      id="products"
      aria-labelledby="products-title"
      aria-busy={loading}
    >
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">The shelf</p>
            <h2 id="products-title">
              {trimmedQuery
                ? `Results for “${trimmedQuery}”`
                : activeName
                  ? `${activeName} picks`
                  : "Trending this week"}
            </h2>
          </div>
          <p className="section-note" aria-live="polite">
            {loading
              ? "Loading products…"
              : `${items.length} ${items.length === 1 ? "product" : "products"}`}
          </p>
        </div>

        <div className="filter-row" role="group" aria-label="Filter by category">
          <button
            type="button"
            aria-pressed={activeCategory === "all"}
            className={`filter-chip${activeCategory === "all" ? " is-active" : ""}`}
            onClick={() => onCategoryChange("all")}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={activeCategory === category.id}
              className={`filter-chip${activeCategory === category.id ? " is-active" : ""}`}
              onClick={() => onCategoryChange(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="shelf-tools">
          <div className="price-chips" role="group" aria-label="Filter by price">
            {PRICE_BANDS.map((band) => (
              <button
                key={band.id}
                type="button"
                aria-pressed={priceBand === band.id}
                className={`filter-chip${priceBand === band.id ? " is-active" : ""}`}
                onClick={() => onPriceBandChange(band.id)}
              >
                {band.label}
              </button>
            ))}
          </div>

          <div className="sort-control">
            <label className="sort-label" htmlFor="shelf-sort">
              Sort by
            </label>
            <span className="sort-field">
              <select
                id="shelf-sort"
                className="sort-select"
                value={sort}
                onChange={(event) => onSortChange(event.target.value as SortOption)}
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} aria-hidden="true" className="sort-caret" />
            </span>
          </div>
        </div>

        {loading ? (
          <div className="product-grid" data-reveal aria-hidden="true">
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        ) : items.length > 0 ? (
          <div className="product-grid" data-reveal>
            {items.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
            ))}
          </div>
        ) : (
          <div className="empty-products">
            <span className="empty-icon" aria-hidden="true">
              <SearchX size={28} />
            </span>
            <h3>Nothing on this shelf yet</h3>
            <p>Try a different word, or clear the filters to see everything.</p>
            <button type="button" className="btn btn-primary" onClick={onReset}>
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
