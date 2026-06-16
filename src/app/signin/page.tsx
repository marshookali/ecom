import React, { Suspense } from "react";
import SignInClient from "@/components/auth/SignInClient";

export default function SignInPage(): React.JSX.Element {
  return (
    <main className="w-full min-h-screen bg-white">
      <Suspense fallback={<div className="w-full h-screen flex items-center justify-center bg-[#F0EDE6]"><div className="w-8 h-8 border-2 border-[#1A1A1A]/30 border-t-[#1A1A1A] rounded-full animate-spin"></div></div>}>
        <SignInClient />
      </Suspense>
    </main>
  );
}
