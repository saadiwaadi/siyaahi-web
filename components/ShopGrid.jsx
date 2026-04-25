"use client";

import { useState } from "react";
import Link from "next/link";
import { mockProducts } from "@/lib/mock-data";
import { useCart } from "@/context/cart-context";
import ScrollReveal from "@/components/ScrollReveal";

const filters = ["All", "Stickers", "Posters"];

export default function ShopGrid() {
  const [active, setActive] = useState("All");
  const { addItem } = useCart();

  const filtered =
    active === "All"
      ? mockProducts
      : mockProducts.filter(
          (p) => p.category === active.toLowerCase().slice(0, -1)
        );

  return (
    <section className="section" id="shop">
      <ScrollReveal variant="fade-up">
        <div className="section-header">
          <h2 className="section-title">The Collection</h2>
          <span className="section-count">
            {String(filtered.length).padStart(2, "0")} Designs Available
          </span>
        </div>
      </ScrollReveal>

      <ScrollReveal variant="fade-up" delay={100}>
        <div className="filter-bar">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-btn${active === f ? " active" : ""}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </ScrollReveal>

      <div className="products-grid">
        {filtered.map((product, i) => (
          <ScrollReveal key={product.id} variant="scale-in" delay={i * 80}>
            <div className="product-card">
              {product.isNew && <div className="badge-new">New</div>}
              <Link href={`/product/${product.handle}`}>
                <div
                  className="product-img-wrap"
                  style={product.bgColor ? { background: product.bgColor } : {}}
                  dangerouslySetInnerHTML={{ __html: product.svg }}
                />
              </Link>
              <div
                className="product-overlay"
                onClick={() => addItem(product)}
              >
                <button className="add-btn">Add to Cart</button>
              </div>
              <div className="product-info">
                <Link href={`/product/${product.handle}`}>
                  <p className="product-name">{product.name}</p>
                </Link>
                <p className="product-idea">{product.idea}</p>
                <div className="product-meta">
                  <span className="product-tag">{product.tag}</span>
                  <span className="product-price">
                    {product.currency} {product.price}
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
