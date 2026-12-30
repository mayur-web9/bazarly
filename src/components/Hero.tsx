import { ArrowRight, ArrowUpRight, RotateCcw, Star, Truck } from "lucide-react";
import { formatINR } from "../lib/format";
import { productById } from "../data/products";

const featured = productById.get("orbit-anc-headphones");

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-glow hero-glow-a" aria-hidden="true" />
      <div className="hero-glow hero-glow-b" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            New season · 2026 drop
          </p>
          <h1 id="hero-title">
            Everyday things,
            <br />
            <em>elevated.</em>
          </h1>
          <p className="hero-lead">
            A small-batch bazaar for the things you use every day. Honest prices,
            thoughtful design, and a courier that actually shows up.
          </p>

          <div className="hero-cta">
            <a href="#products" className="btn btn-primary">
              Shop the edit
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#categories" className="btn btn-ghost">
              Browse categories
            </a>
          </div>

          <ul className="hero-trust" aria-label="Store highlights">
            <li>
              <span className="star" aria-hidden="true">
                <Star size={16} fill="currentColor" />
              </span>
              <strong>4.8</strong>
              <span>from 12k reviews</span>
            </li>
            <li>
              <Truck size={17} aria-hidden="true" />
              <span>1-day metro delivery</span>
            </li>
            <li>
              <RotateCcw size={17} aria-hidden="true" />
              <span>7-day returns</span>
            </li>
          </ul>
        </div>

        <div className="hero-art">
          <div className="hero-frame">
            <img
              src="/img/hero.jpg"
              alt="Curated Bazarly products arranged on a warm studio backdrop"
              fetchPriority="high"
            />
          </div>

          <div className="hero-badge" aria-hidden="true">
            <span className="hero-badge-big">30%</span>
            <span className="hero-badge-small">weekend drop</span>
          </div>

          {featured && (
            <div className="hero-chip">
              <img src={featured.image} alt="" width={56} height={56} />
              <div>
                <p className="hero-chip-name">{featured.name}</p>
                <p className="hero-chip-meta">
                  <span className="hero-chip-price">{formatINR(featured.price)}</span>
                  <span className="hero-chip-mrp">{formatINR(featured.mrp)}</span>
                </p>
              </div>
              <a
                href="#products"
                className="hero-chip-link"
                aria-label="See headphones in the product list"
              >
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
