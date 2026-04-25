import { CartProvider } from "@/context/cart-context";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import ProductDetailClient from "./ProductDetailClient";
import { mockProducts, getProductByHandle, getRelatedProducts } from "@/lib/mock-data";

export function generateStaticParams() {
  return mockProducts.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  return {
    title: product
      ? `${product.name} — SIYAAHI.`
      : "Product Not Found — SIYAAHI.",
    description: product?.idea || "A design from Siyaahi.",
  };
}

export default async function ProductPage({ params }) {
  const { handle } = await params;
  const product = getProductByHandle(handle);

  if (!product) {
    return (
      <CartProvider>
        <CustomCursor />
        <Navbar />
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <p style={{ fontFamily: "var(--font-garamond)", fontSize: "24px", fontStyle: "italic", color: "rgba(240,237,230,0.4)" }}>
            This piece doesn&apos;t exist — or maybe it hasn&apos;t been made yet.
          </p>
        </div>
        <Footer />
        <CartDrawer />
      </CartProvider>
    );
  }

  const related = getRelatedProducts(handle, 3);

  return (
    <CartProvider>
      <CustomCursor />
      <Navbar />
      <ProductDetailClient product={product} related={related} />
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
