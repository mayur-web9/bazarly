import { Heart } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";

interface WishButtonProps {
  productId: string;
  productName: string;
  className?: string;
  size?: number;
}

/** Heart toggle that saves or removes one product from the wishlist. */
export function WishButton({ productId, productName, className = "", size = 18 }: WishButtonProps) {
  const { has, toggle } = useWishlist();
  const saved = has(productId);

  return (
    <button
      type="button"
      className={`wish-button${saved ? " is-active" : ""}${className ? ` ${className}` : ""}`}
      onClick={() => toggle(productId)}
      aria-pressed={saved}
      aria-label={
        saved ? `Remove ${productName} from wishlist` : `Add ${productName} to wishlist`
      }
      title={saved ? "Remove from wishlist" : "Save to wishlist"}
    >
      <Heart size={size} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}
