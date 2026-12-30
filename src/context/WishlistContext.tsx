import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { productById } from "../data/products";
import type { Product } from "../types";
import { useToast } from "./ToastContext";

const STORAGE_KEY = "bazarly-wishlist-v1";

interface WishlistContextValue {
  entries: Product[];
  count: number;
  isOpen: boolean;
  has: (productId: string) => boolean;
  toggle: (productId: string) => void;
  remove: (productId: string) => void;
  openWishlist: () => void;
  closeWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

/** Read saved ids and drop unknown or duplicate entries. */
function loadIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const seen = new Set<string>();
    const ids: string[] = [];
    for (const item of parsed) {
      if (typeof item !== "string" || !productById.has(item) || seen.has(item)) continue;
      seen.add(item);
      ids.push(item);
    }
    return ids;
  } catch (error) {
    console.warn("Could not read the saved wishlist. Starting with an empty list.", error);
    return [];
  }
}

function saveIds(ids: string[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch (error) {
    console.warn("Could not save the wishlist to local storage.", error);
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(loadIds);
  const [isOpen, setIsOpen] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    saveIds(ids);
  }, [ids]);

  const toggle = useCallback(
    (productId: string) => {
      const product = productById.get(productId);
      if (!product) return;
      const saved = ids.includes(productId);
      setIds((prev) =>
        saved
          ? prev.filter((id) => id !== productId)
          : [productId, ...prev.filter((id) => id !== productId)],
      );
      showToast(
        saved
          ? `${product.name} removed from wishlist`
          : `${product.name} added to wishlist`,
      );
    },
    [ids, showToast],
  );

  const remove = useCallback(
    (productId: string) => {
      const product = productById.get(productId);
      if (!product || !ids.includes(productId)) return;
      setIds((prev) => prev.filter((id) => id !== productId));
      showToast(`${product.name} removed from wishlist`);
    },
    [ids, showToast],
  );

  const openWishlist = useCallback(() => setIsOpen(true), []);
  const closeWishlist = useCallback(() => setIsOpen(false), []);

  const value = useMemo<WishlistContextValue>(() => {
    const entries: Product[] = [];
    for (const id of ids) {
      const product = productById.get(id);
      if (product) entries.push(product);
    }

    return {
      entries,
      count: entries.length,
      isOpen,
      has: (productId) => ids.includes(productId),
      toggle,
      remove,
      openWishlist,
      closeWishlist,
    };
  }, [ids, isOpen, toggle, remove, openWishlist, closeWishlist]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside <WishlistProvider>.");
  return ctx;
}
