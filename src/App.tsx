import { useCallback, useMemo, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { BottomNav } from "./components/BottomNav";
import { CartDrawer } from "./components/CartDrawer";
import { Categories } from "./components/Categories";
import { Checkout } from "./components/Checkout";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Perks } from "./components/Perks";
import { ProductGrid } from "./components/ProductGrid";
import { QuickView } from "./components/QuickView";
import { Toast } from "./components/Toast";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext";
import { WishlistProvider } from "./context/WishlistContext";
import { productById, products, searchProducts } from "./data/products";
import { useInitialLoading } from "./hooks/useInitialLoading";
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";
import { inPriceBand, sortProducts } from "./lib/catalog";
import type { CategoryFilter, CategoryId, PriceBandId, SortOption } from "./types";

function scrollToProducts() {
  document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function App() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [priceBand, setPriceBand] = useState<PriceBandId>("all");
  const [sort, setSort] = useState<SortOption>("featured");
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const loading = useInitialLoading();
  useRevealOnScroll();

  const filteredProducts = useMemo(() => {
    const matches = searchProducts(products, query);
    const inCategory =
      activeCategory === "all"
        ? matches
        : matches.filter((product) => product.category === activeCategory);
    const inBand = inCategory.filter((product) => inPriceBand(product.price, priceBand));
    return sortProducts(inBand, sort);
  }, [query, activeCategory, priceBand, sort]);

  const quickViewProduct = quickViewId ? (productById.get(quickViewId) ?? null) : null;

  const handleCategorySelect = (id: CategoryId) => {
    setActiveCategory(id);
    scrollToProducts();
  };

  const handleReset = () => {
    setQuery("");
    setActiveCategory("all");
    setPriceBand("all");
  };

  const closeQuickView = useCallback(() => setQuickViewId(null), []);
  const closeCheckout = useCallback(() => setCheckoutOpen(false), []);

  return (
    <ToastProvider>
      <CartProvider>
        <WishlistProvider>
          <a href="#products" className="skip-link">
            Skip to products
          </a>
          <Header query={query} onQueryChange={setQuery} />
          <main>
            <Hero />
            <Marquee />
            <Categories onSelect={handleCategorySelect} />
            <Perks />
            <ProductGrid
              items={filteredProducts}
              activeCategory={activeCategory}
              priceBand={priceBand}
              sort={sort}
              query={query}
              loading={loading}
              onCategoryChange={setActiveCategory}
              onPriceBandChange={setPriceBand}
              onSortChange={setSort}
              onQuickView={setQuickViewId}
              onReset={handleReset}
            />
          </main>
          <Footer />
          <BottomNav />
          <QuickView product={quickViewProduct} onClose={closeQuickView} />
          <CartDrawer onCheckout={() => setCheckoutOpen(true)} />
          <WishlistDrawer />
          <Checkout isOpen={checkoutOpen} onClose={closeCheckout} />
          <Toast />
          <Analytics />
        </WishlistProvider>
      </CartProvider>
    </ToastProvider>
  );
}
