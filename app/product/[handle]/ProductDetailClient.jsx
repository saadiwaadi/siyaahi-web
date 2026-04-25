"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";

export default function ProductDetailClient({ product, related }) {
  const { addItem } = useCart();

  return (
    <>
      <div className="product-detail">
        <div
          className="product-detail-image"
          style={product.bgColor ? { background: product.bgColor } : {}}
          dangerouslySetInnerHTML={{ __html: product.svg }}
        />

        <div className="product-detail-info">
          <h1 className="product-detail-name">{product.name}</h1>
          <p className="product-detail-idea">{product.idea}</p>
          <p className="product-detail-price">
            {product.currency} {product.price}
          </p>
          <p className="product-detail-desc">
            Each piece is printed on premium vinyl with a matte finish. Designed
            to carry a thought, not just fill space. Weather-resistant,
            scratch-proof, and made to stay longer than it should have.
          </p>
          <p className="product-tag" style={{ marginTop: "4px" }}>
            {product.tag}
          </p>
          <button
            className="product-detail-add"
            onClick={() => addItem(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <div className="related-section">
          <div className="section-header">
            <h2 className="section-title">You might also carry</h2>
          </div>
          <div className="related-grid">
            {related.map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.handle}`}
                className="product-card"
              >
                <div
                  className="product-img-wrap"
                  style={p.bgColor ? { background: p.bgColor } : {}}
                  dangerouslySetInnerHTML={{ __html: p.svg }}
                />
                <div className="product-info">
                  <p className="product-name">{p.name}</p>
                  <p className="product-idea">{p.idea}</p>
                  <div className="product-meta">
                    <span className="product-tag">{p.tag}</span>
                    <span className="product-price">
                      {p.currency} {p.price}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
