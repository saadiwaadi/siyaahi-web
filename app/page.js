"use client";

import { CartProvider } from "@/context/cart-context";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ShopGrid from "@/components/ShopGrid";
import FeaturedDrop from "@/components/FeaturedDrop";
import About from "@/components/About";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export default function Home() {
  return (
    <CartProvider>
      <CustomCursor />
      <Navbar />
      <Hero />
      <Marquee />
      <ShopGrid />
      <FeaturedDrop />
      <About />
      <Newsletter />
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
