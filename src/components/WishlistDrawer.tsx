import { useRef } from "react";
import { Heart, ShoppingBag, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useModal } from "../hooks/useModal";
import { formatINR } from "../lib/format";

export function WishlistDrawer() {
  const { entries, count, isOpen, closeWishlist, remove } = useWishlist();
  const { addItem, qtyOf } = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);

  useModal(isOpen, closeWishlist, closeRef);

  if (!isOpen) return null;

  const handleBrowse = () => {
    closeWishlist();
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="cart-layer">
      <div className="cart-overlay" onClick={closeWishlist} aria-hidden="true" />

      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Wishlist"
      >
        <header className="cart-head">
          <div>
            <h2>Your wishlist</h2>
            <p>
              {count} saved {count === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="icon-button"
            onClick={closeWishlist}
            aria-label="Close wishlist"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {entries.length === 0 ? (
          <div className="cart-empty">
            <span className="empty-icon wish-empty-icon" aria-hidden="true">
              <Heart size={28} />
            </span>
            <h3>No saved items yet</h3>
            <p>Tap the heart on any product. It will wait for you here.</p>
            <button type="button" className="btn btn-primary" onClick={handleBrowse}>
              Browse products
            </button>
          </div>
        ) : (
          <ul className="cart-items">
            {entries.map((product) => {
              const inBag = qtyOf(product.id);
              return (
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
                    <p className="wish-price">
                      <span className="price">{formatINR(product.price)}</span>
                      <span className="mrp">{formatINR(product.mrp)}</span>
                    </p>
                    <button
                      type="button"
                      className="wish-add"
                      onClick={() => addItem(product.id)}
                      aria-label={`Add ${product.name} to bag`}
                    >
                      <ShoppingBag size={14} aria-hidden="true" />
                      Add to bag
                    </button>
                  </div>
                  <div className="cart-item-side">
                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => remove(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                    {inBag > 0 && <span className="wish-in-bag">{inBag} in bag</span>}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </aside>
    </div>
  );
}
