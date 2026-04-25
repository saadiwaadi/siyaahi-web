"use client";

import { useCart } from "@/context/cart-context";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, subtotal } =
    useCart();

  return (
    <>
      <div
        className={`cart-overlay${isOpen ? " open" : ""}`}
        onClick={() => setIsOpen(false)}
      />
      <div className={`cart-drawer${isOpen ? " open" : ""}`}>
        <div className="cart-header">
          <h3 className="cart-title">Your Cart</h3>
          <button className="cart-close" onClick={() => setIsOpen(false)}>
            Close
          </button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <p>Nothing here yet — go find something worth keeping.</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <div
                  className="cart-item-thumb"
                  dangerouslySetInnerHTML={{ __html: item.svg }}
                />
                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-price">
                    {item.currency} {item.price}
                  </p>
                  <div className="cart-item-qty">
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="cart-item-remove"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span className="cart-subtotal-label">Subtotal</span>
              <span className="cart-subtotal-value">PKR {subtotal}</span>
            </div>
            <button className="cart-checkout">Checkout</button>
          </div>
        )}
      </div>
    </>
  );
}
