import { useEffect, useState, type FormEvent } from "react";
import { Heart, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

interface HeaderProps {
  query: string;
  onQueryChange: (value: string) => void;
}

interface SearchFieldProps {
  id: string;
  className: string;
  placeholder: string;
  query: string;
  onQueryChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

const NAV_LINKS = [
  { label: "Shop all", href: "#products" },
  { label: "Categories", href: "#categories" },
  { label: "Why Bazarly", href: "#perks" },
];

function SearchField({
  id,
  className,
  placeholder,
  query,
  onQueryChange,
  onSubmit,
}: SearchFieldProps) {
  return (
    <form className={`search-box ${className}`} role="search" onSubmit={onSubmit}>
      <Search size={18} aria-hidden="true" />
      <label htmlFor={id} className="sr-only">
        Search products
      </label>
      <input
        id={id}
        type="search"
        placeholder={placeholder}
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        autoComplete="off"
        maxLength={80}
      />
      {query && (
        <button
          type="button"
          className="search-clear"
          onClick={() => onQueryChange("")}
          aria-label="Clear search"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </form>
  );
}

export function Header({ query, onQueryChange }: HeaderProps) {
  const { count, openCart } = useCart();
  const { count: wishCount, openWishlist } = useWishlist();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="topbar">
        <p>
          Free delivery from ₹499 <span aria-hidden="true">·</span> Ships in 24 hrs{" "}
          <span className="topbar-extra">
            <span aria-hidden="true">·</span> 7-day easy returns
          </span>
        </p>
      </div>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`} id="top">
        <div className="container header-row">
          <a href="#top" className="brand" aria-label="Bazarly home">
            <span className="brand-mark" aria-hidden="true">
              B
            </span>
            <span className="brand-word">bazarly</span>
          </a>

          <nav className="desktop-nav" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <SearchField
            id="search-desktop"
            className="desktop-search"
            placeholder="Search mugs, headphones, sneakers…"
            query={query}
            onQueryChange={onQueryChange}
            onSubmit={handleSubmit}
          />

          <div className="header-actions">
            <button
              type="button"
              className="wishlist-button"
              onClick={openWishlist}
              aria-label={`Open wishlist, ${wishCount} ${wishCount === 1 ? "item" : "items"} saved`}
            >
              <Heart
                size={20}
                aria-hidden="true"
                fill={wishCount > 0 ? "currentColor" : "none"}
              />
              <span className="bag-label">Saved</span>
              <span className={`bag-count${wishCount > 0 ? " is-active" : ""}`}>
                {wishCount}
              </span>
            </button>
            <button
              type="button"
              className="bag-button"
              onClick={openCart}
              aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <ShoppingBag size={20} aria-hidden="true" />
              <span className="bag-label">Bag</span>
              <span className={`bag-count${count > 0 ? " is-active" : ""}`}>{count}</span>
            </button>
          </div>
        </div>

        <div className="container mobile-search-row">
          <SearchField
            id="search-mobile"
            className="mobile-search"
            placeholder="Search products…"
            query={query}
            onQueryChange={onQueryChange}
            onSubmit={handleSubmit}
          />
        </div>
      </header>
    </>
  );
}
