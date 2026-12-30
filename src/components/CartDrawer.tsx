import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { MAX_QTY, useCart } from "../context/CartContext";
import { useModal } from "../hooks/useModal";
import { formatINR } from "../lib/format";

export function CartDrawer() {
  const {
    entries,
    count,
    subtotal,
    savings,
    deliveryFee,
    total,
    freeDeliveryThreshold,
    isOpen,
    closeCart,
    addItem,
    removeItem,
    setQty,
    clearCart,
  } = useCart();

  const closeRef = useRef<HTMLButtonElement>(null);
  const [demoNotice, setDemoNotice] = useState(false);

  useModal(isOpen, closeCart, closeRef);

  useEffect(() => {
    if (!isOpen) setDemoNotice(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const remaining = Math.max(0, freeDeliveryThreshold - subtotal);
  const progress = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  const handleStartShopping = () => {
    closeCart();
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="cart-layer">
      <div className="cart-overlay" onClick={closeCart} aria-hidden="true" />

      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
      >
        <header className="cart-head">
          <div>
            <h2>Your bag</h2>
            <p>
              {count} {count === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="icon-button"
            onClick={closeCart}
            aria-label="Close bag"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {entries.length === 0 ? (
          <div className="cart-empty">
            <span className="empty-icon" aria-hidden="true">
              <ShoppingBag size={28} />
            </span>
            <h3>Your bag is empty</h3>
            <p>Add a few nice things. They will wait here for you.</p>
            <button type="button" className="btn btn-primary" onClick={handleStartShopping}>
              Start shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-progress">
              <div className="cart-progress-text">
                <Truck size={16} aria-hidden="true" />
                {remaining > 0 ? (
                  <span>
                    Add <strong>{formatINR(remaining)}</strong> more for free delivery
                  </span>
                ) : (
                  <span>
                    <Check size={14} aria-hidden="true" /> Free delivery unlocked
                  </span>
                )}
              </div>
              <div
                className="progress-track"
                role="progressbar"
                aria-label="Progress to free delivery"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
              >
                <span
                  className={`progress-fill${remaining === 0 ? " is-done" : ""}`}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="cart-items">
              {entries.map(({ product, qty }) => (
                <li key={product.id} className="cart-item">
                  <img
                    src={product.image}
                    alt={product.name}
                    width={76}
                    height={76}
                    className="cart-item-img"
                  />
                  <div className="cart-item-info">
                    <h3>{product.name}</h3>
                    <p className="cart-item-unit">{formatINR(product.price)} each</p>
                    <div
                      className="stepper stepper-small"
                      role="group"
                      aria-label={`Quantity of ${product.name}`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          qty === 1 ? removeItem(product.id) : setQty(product.id, qty - 1)
                        }
                        aria-label={
                          qty === 1
                            ? `Remove ${product.name}`
                            : `Decrease ${product.name} quantity`
                        }
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <span className="stepper-qty">{qty}</span>
                      <button
                        type="button"
                        onClick={() => addItem(product.id)}
                        disabled={qty >= MAX_QTY}
                        aria-label={`Increase ${product.name} quantity`}
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-side">
                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => removeItem(product.id)}
                      aria-label={`Remove ${product.name} from bag`}
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                    <span className="cart-item-total">{formatINR(product.price * qty)}</span>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="cart-foot">
              <dl className="cart-summary">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatINR(subtotal)}</dd>
                </div>
                {savings > 0 && (
                  <div className="is-savings">
                    <dt>You save</dt>
                    <dd>{formatINR(savings)}</dd>
                  </div>
                )}
                <div>
                  <dt>Delivery</dt>
                  <dd>{deliveryFee === 0 ? "Free" : formatINR(deliveryFee)}</dd>
                </div>
                <div className="cart-total-row">
                  <dt>Total</dt>
                  <dd>{formatINR(total)}</dd>
                </div>
              </dl>

              <button
                type="button"
                className="btn btn-primary btn-checkout"
                onClick={() => setDemoNotice(true)}
              >
                Checkout · {formatINR(total)}
                <ArrowRight size={18} aria-hidden="true" />
              </button>

              {demoNotice && (
                <p className="cart-demo-note" role="status">
                  This is a frontend demo. No payment was started.
                </p>
              )}

              <div className="cart-foot-links">
                <button type="button" onClick={closeCart}>
                  Continue shopping
                </button>
                <button type="button" onClick={clearCart} className="is-muted">
                  Clear bag
                </button>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
