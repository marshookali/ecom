import React, { Suspense } from "react";
import PaymentClient from "@/components/payment/PaymentClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment Options - SOJA",
  description: "Select your preferred payment method.",
};

export default function PaymentPage(): React.JSX.Element {
  return (
    <main className="w-full min-h-screen bg-[#FAFAF8] relative selection:bg-[#D4B896] selection:text-[#1A1A1A]">
      <Suspense fallback={
        <div className="w-full h-screen flex items-center justify-center bg-[#FAFAF8]">
          <div className="w-8 h-8 border-2 border-[rgba(26,26,26,0.15)] border-t-[#1A1A1A] rounded-full animate-spin"></div>
        </div>
      }>
        <PaymentClient />
      </Suspense>
    </main>
  );
}
