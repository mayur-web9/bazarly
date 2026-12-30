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

const STORAGE_KEY = "bazarly-cart-v1";
export const MAX_QTY = 99;
const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_FEE = 49;

interface CartLine {
  productId: string;
  qty: number;
}

export interface CartEntry extends CartLine {
  product: Product;
}

interface CartContextValue {
  entries: CartEntry[];
  count: number;
  subtotal: number;
  savings: number;
  deliveryFee: number;
  total: number;
  freeDeliveryThreshold: number;
  isOpen: boolean;
  addItem: (productId: string, qty?: number) => void;
  removeItem: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  qtyOf: (productId: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

function clampQty(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(MAX_QTY, Math.max(1, Math.floor(value)));
}

/** Read saved lines and drop any malformed or unknown entries. */
function loadLines(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const seen = new Set<string>();
    const lines: CartLine[] = [];
    for (const item of parsed) {
      if (typeof item !== "object" || item === null) continue;
      const { productId, qty } = item as Record<string, unknown>;
      if (typeof productId !== "string" || typeof qty !== "number") continue;
      if (!productById.has(productId) || seen.has(productId)) continue;
      seen.add(productId);
      lines.push({ productId, qty: clampQty(qty) });
    }
    return lines;
  } catch (error) {
    console.warn("Could not read the saved cart. Starting with an empty bag.", error);
    return [];
  }
}

function saveLines(lines: CartLine[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch (error) {
    console.warn("Could not save the cart to local storage.", error);
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadLines);
  const [isOpen, setIsOpen] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    saveLines(lines);
  }, [lines]);

  const addItem = useCallback(
    (productId: string, qty = 1) => {
      const product = productById.get(productId);
      if (!product) return;
      const amount = clampQty(qty);
      setLines((prev) => {
        const existing = prev.find((line) => line.productId === productId);
        if (existing) {
          return prev.map((line) =>
            line.productId === productId
              ? { ...line, qty: clampQty(line.qty + amount) }
              : line,
          );
        }
        return [...prev, { productId, qty: amount }];
      });
      showToast(
        amount > 1
          ? `${amount} × ${product.name} added to bag`
          : `${product.name} added to bag`,
      );
    },
    [showToast],
  );

  const removeItem = useCallback((productId: string) => {
    setLines((prev) => prev.filter((line) => line.productId !== productId));
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((line) => line.productId !== productId)
        : prev.map((line) =>
            line.productId === productId ? { ...line, qty: clampQty(qty) } : line,
          ),
    );
  }, []);

  const clearCart = useCallback(() => setLines([]), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const entries: CartEntry[] = [];
    for (const line of lines) {
      const product = productById.get(line.productId);
      if (product) entries.push({ ...line, product });
    }

    const subtotal = entries.reduce((sum, e) => sum + e.product.price * e.qty, 0);
    const savings = entries.reduce(
      (sum, e) => sum + (e.product.mrp - e.product.price) * e.qty,
      0,
    );
    const deliveryFee =
      subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;

    return {
      entries,
      count: entries.reduce((sum, e) => sum + e.qty, 0),
      subtotal,
      savings,
      deliveryFee,
      total: subtotal + deliveryFee,
      freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
      isOpen,
      addItem,
      removeItem,
      setQty,
      clearCart,
      openCart,
      closeCart,
      qtyOf: (productId) => entries.find((e) => e.productId === productId)?.qty ?? 0,
    };
  }, [
    lines,
    isOpen,
    addItem,
    removeItem,
    setQty,
    clearCart,
    openCart,
    closeCart,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>.");
  return ctx;
}
