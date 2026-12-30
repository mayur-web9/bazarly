import { Check, Eye, Minus, Plus, Star } from "lucide-react";
import { MAX_QTY, useCart } from "../context/CartContext";
import { categoryName } from "../data/products";
import { discountPercent, formatINR } from "../lib/format";
import type { Product } from "../types";
import { WishButton } from "./WishButton";

interface ProductCardProps {
  product: Product;
  onQuickView: (productId: string) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addItem, removeItem, setQty, qtyOf } = useCart();
  const qty = qtyOf(product.id);
  const off = discountPercent(product.price, product.mrp);

  return (
    <article className="product-card">
      <button
        type="button"
        className="product-media"
        onClick={() => onQuickView(product.id)}
        aria-label={`Quick view: ${product.name}`}
      >
        <img
          src={product.image}
          alt=""
          loading="lazy"
          width={900}
          height={675}
        />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        {off > 0 && <span className="product-off">−{off}%</span>}
        <span className="quick-view-hint" aria-hidden="true">
          <Eye size={15} />
          Quick view
        </span>
      </button>

      <WishButton
        productId={product.id}
        productName={product.name}
        className="card-wish"
      />

      <div className="product-body">
        <div className="product-meta">
          <span className="product-cat">{categoryName(product.category)}</span>
          <span className="product-rating">
            <Star size={13} fill="currentColor" aria-hidden="true" />
            {product.rating.toFixed(1)}
            <span className="product-reviews">({product.reviews.toLocaleString("en-IN")})</span>
          </span>
        </div>

        <h3 className="product-name">
          <button type="button" onClick={() => onQuickView(product.id)}>
            {product.name}
          </button>
        </h3>
        <p className="product-blurb">{product.blurb}</p>

        <div className="product-price-row">
          <span className="price">{formatINR(product.price)}</span>
          <span className="mrp">{formatINR(product.mrp)}</span>
        </div>

        {qty > 0 ? (
          <div
            className="stepper stepper-card"
            role="group"
            aria-label={`Quantity of ${product.name}`}
          >
            <button
              type="button"
              onClick={() => (qty === 1 ? removeItem(product.id) : setQty(product.id, qty - 1))}
              aria-label={qty === 1 ? `Remove ${product.name}` : `Decrease ${product.name} quantity`}
            >
              <Minus size={16} aria-hidden="true" />
            </button>
            <span className="stepper-qty" aria-live="polite">
              <Check className="stepper-check" size={14} aria-hidden="true" />
              {qty}
              <span className="stepper-label"> in bag</span>
            </span>
            <button
              type="button"
              onClick={() => addItem(product.id)}
              disabled={qty >= MAX_QTY}
              aria-label={`Increase ${product.name} quantity`}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button type="button" className="btn btn-add" onClick={() => addItem(product.id)}>
            Add to cart
            <Plus size={17} aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
}
