"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";

export default function Navbar() {
  const { itemCount, setIsOpen } = useCart();

  return (
    <nav>
      <Link href="/" className="nav-logo">
        SIYA<span>AHI.</span>
      </Link>
      <ul className="nav-links">
        <li><Link href="#shop">Shop</Link></li>
        <li><Link href="#drops">Drops</Link></li>
        <li><Link href="#about">About</Link></li>
      </ul>
      <button className="nav-cart" onClick={() => setIsOpen(true)}>
        Cart ({itemCount})
      </button>
    </nav>
  );
}
