import { useEffect, useRef, useState } from "react";
import { Minus, Plus, Star, Truck, X } from "lucide-react";
import { MAX_QTY, useCart } from "../context/CartContext";
import { categoryName } from "../data/products";
import { useModal } from "../hooks/useModal";
import { discountPercent, formatINR } from "../lib/format";
import type { Product } from "../types";
import { WishButton } from "./WishButton";

interface QuickViewProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickView({ product, onClose }: QuickViewProps) {
  const { addItem, qtyOf } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [qty, setQty] = useState(1);
  const isOpen = product !== null;

  useModal(isOpen, onClose, closeRef);

  useEffect(() => {
    setQty(1);
  }, [product?.id]);

  if (!product) return null;

  const inBag = qtyOf(product.id);
  const inBagMaxed = inBag >= MAX_QTY;
  const off = discountPercent(product.price, product.mrp);

  return (
    <div className="quick-layer">
      <div className="quick-overlay" onClick={onClose} aria-hidden="true" />

      <div
        className="quick-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-title"
      >
        <button
          ref={closeRef}
          type="button"
          className="icon-button quick-close"
          onClick={onClose}
          aria-label="Close quick view"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="quick-media">
          <img src={product.image} alt={product.name} width={900} height={675} />
          {product.badge && <span className="product-badge">{product.badge}</span>}
          {off > 0 && <span className="product-off">−{off}%</span>}
          <WishButton
            productId={product.id}
            productName={product.name}
            className="quick-wish"
            size={20}
          />
        </div>

        <div className="quick-info">
          <p className="quick-cat">{categoryName(product.category)}</p>
          <h2 id="quick-title">{product.name}</h2>

          <div className="quick-rating">
            <Star size={15} fill="currentColor" aria-hidden="true" />
            <strong>{product.rating.toFixed(1)}</strong>
            <span>· {product.reviews.toLocaleString("en-IN")} reviews</span>
          </div>

          <p className="quick-blurb">{product.blurb}</p>

          <div className="quick-price">
            <span className="price">{formatINR(product.price)}</span>
            <span className="mrp">{formatINR(product.mrp)}</span>
            {off > 0 && <span className="quick-save">{off}% off</span>}
          </div>

          <dl className="quick-facts">
            <div>
              <dt>Category</dt>
              <dd>{categoryName(product.category)}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>Free on orders from ₹499</dd>
            </div>
            <div>
              <dt>Returns</dt>
              <dd>7-day easy returns</dd>
            </div>
          </dl>

          <div className="quick-buy">
            <div
              className="stepper stepper-small quick-qty"
              role="group"
              aria-label={`Quantity of ${product.name}`}
            >
              <button
                type="button"
                onClick={() => setQty((value) => Math.max(1, value - 1))}
                disabled={qty <= 1}
                aria-label="Decrease quantity"
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <span className="stepper-qty" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((value) => Math.min(MAX_QTY, value + 1))}
                disabled={qty >= MAX_QTY}
                aria-label="Increase quantity"
              >
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary quick-add"
              onClick={() => addItem(product.id, qty)}
              disabled={inBagMaxed}
            >
              {inBagMaxed ? "Bag limit reached" : `Add to bag · ${formatINR(product.price * qty)}`}
              {!inBagMaxed && <Plus size={17} aria-hidden="true" />}
            </button>
          </div>

          <p className="quick-bag-note">
            <Truck size={15} aria-hidden="true" />
            {inBag > 0 ? `${inBag} in your bag` : "Free delivery on orders from ₹499"}
          </p>
        </div>
      </div>
    </div>
  );
}
