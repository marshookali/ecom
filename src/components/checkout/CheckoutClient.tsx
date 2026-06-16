"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/lib/CartContext";
import CheckoutForm from "./CheckoutForm";
import CheckoutSummary from "./CheckoutSummary";
import { useRouter } from "next/navigation";

export default function CheckoutClient(): React.JSX.Element {
  const [isOrderComplete, setIsOrderComplete] = useState(false);
  const [shippingCost, setShippingCost] = useState(0);
  const { items, clearCart } = useCart();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleComplete = () => {
    router.push("/payment");
  };

  if (!mounted) return <div className="min-h-screen"></div>;

  if (isOrderComplete) {
    return <OrderConfirmation />;
  }

  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 md:px-[60px] pb-[80px]">
      
      {/* Checkout Header */}
      <div className="pt-[60px] pb-[40px] animate-fade-in">
        <h1 className="font-display text-[#1A1A1A] text-[36px] font-normal leading-[1.2]">
          Complete your ritual.
        </h1>
        <p className="font-sans text-[#4A4A4A] text-[14px] font-normal mt-[12px]">
          You're moments away from beginning your SOJA ritual.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-[60px] lg:gap-[80px]">
        {/* Left Column - Form */}
        <div className="w-full lg:w-[55%] flex flex-col">
          <CheckoutForm 
            onComplete={handleComplete} 
            shippingCost={shippingCost}
            setShippingCost={setShippingCost}
          />
        </div>

        {/* Right Column - Summary */}
        <div className="w-full lg:w-[45%]">
          <CheckoutSummary shippingCost={shippingCost} />
        </div>
      </div>

    </div>
  );
}
