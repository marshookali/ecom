import React from "react";
import MinimalNav from "@/components/checkout/MinimalNav";
import CheckoutClient from "@/components/checkout/CheckoutClient";

export const metadata = {
  title: "Checkout - SOJA",
  description: "Complete your ritual.",
};

export default function CheckoutPage() {
  return (
    <main className="w-full min-h-screen bg-[#FAFAF8] relative selection:bg-[#D4B896] selection:text-[#1A1A1A]">
      <MinimalNav />
      <CheckoutClient />
    </main>
  );
}
