import { useState, useEffect } from "react";
import { Mail } from "lucide-react";

import type { Product, CartItem } from "../types";
import {
  EMAIL_CONFIGURED,
  OWNER_EMAIL,
} from "../config/emailjs";

import Header from "../components/Header";
import Hero from "../components/Hero";
import TrustBar from "../components/TrustBar";
import ShopSection from "../components/ShopSection";
import CraftSection from "../components/CraftSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import CartSidebar from "../components/CartSidebar";
import ProductModal from "../components/ProductModal";
import CheckoutModal from "../components/CheckoutModal";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  function addToCart(item: CartItem) {
    setCart((prev) => {
      const existing = prev.find(
        (i) =>
          i.id === item.id &&
          i.selectedColor === item.selectedColor &&
          i.selectedSize === item.selectedSize,
      );
      if (existing) {
        return prev.map((i) =>
          i.id === item.id &&
          i.selectedColor === item.selectedColor &&
          i.selectedSize === item.selectedSize
            ? { ...i, qty: i.qty + item.qty }
            : i,
        );
      }
      return [...prev, item];
    });
    setSelectedProduct(null);
    setCartOpen(true);
  }

  function updateQty(id: number, delta: number) {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id ? { ...i, qty: i.qty + delta } : i,
        )
        .filter((i) => i.qty > 0),
    );
  }

  function removeItem(id: number) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  function handleOrderPlaced() {
    setCart([]);
    setCheckoutOpen(false);
  }

  // Lock body scroll when any overlay is open
  useEffect(() => {
    const open = cartOpen || !!selectedProduct || checkoutOpen;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, selectedProduct, checkoutOpen]);

  return (
    <div className="min-h-screen bg-background font-['DM_Sans']">
      {/* EmailJS setup banner */}
      {!EMAIL_CONFIGURED && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center text-xs font-['DM_Sans'] text-amber-800">
          <Mail size={12} className="inline mr-1" />
          <strong>EmailJS not configured.</strong> Orders
          display on-screen but won&apos;t be emailed. Fill in
          your credentials in{" "}
          <code className="bg-amber-100 px-1 rounded">
            src/config/emailjs.ts
          </code>{" "}
          to send order notifications → {OWNER_EMAIL}
        </div>
      )}

      <Header
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
      />
      <Hero />
      <TrustBar />
      <ShopSection onSelectProduct={setSelectedProduct} />
      <CraftSection />
      <ContactSection />
      <Footer />

      {cartOpen && (
        <CartSidebar
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateQty}
          onRemove={removeItem}
          onCheckout={() => {
            setCartOpen(false);
            setCheckoutOpen(true);
          }}
        />
      )}

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}

      {checkoutOpen && (
        <CheckoutModal
          cart={cart}
          onClose={() => setCheckoutOpen(false)}
          onOrderPlaced={handleOrderPlaced}
        />
      )}
    </div>
  );
}