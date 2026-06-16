import React from "react";
import ShopNavbar from "@/components/shop/ShopNavbar";
import CartClient from "@/components/cart/CartClient";

export const metadata = {
  title: "Cart - SOJA",
  description: "Review your SOJA formulations.",
};

export default function CartPage() {
  return (
    <main className="w-full min-h-screen bg-[#FAFAF8] relative selection:bg-[#D4B896] selection:text-[#1A1A1A]">
      <ShopNavbar />
      <CartClient />
    </main>
  );
}
