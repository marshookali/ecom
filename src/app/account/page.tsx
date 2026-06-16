import React, { Suspense } from "react";
import AccountOverviewClient from "@/components/account/AccountOverviewClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account Overview - SOJA",
  description: "View your SOJA account overview, orders, and profile.",
};

export default function AccountPage(): React.JSX.Element {
  return (
    <main className="w-full min-h-screen bg-[#F8F9FA]">
      <Suspense fallback={
        <div className="w-full h-screen flex items-center justify-center bg-[#F8F9FA]">
          <div className="w-8 h-8 border-2 border-[#2563EB]/30 border-t-[#2563EB] rounded-full animate-spin"></div>
        </div>
      }>
        <AccountOverviewClient />
      </Suspense>
    </main>
  );
}
