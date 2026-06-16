import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "SOJA - Rituals of Natural Skincare",
  description: "Experience the ritual of SOJA skincare. Award-winning bioformulations hand-crafted and balanced with ethically-sourced ingredients from Sweden.",
};

import Footer from "@/components/Footer";
import { CartProvider } from "@/lib/CartContext";
import { AuthProvider } from "@/lib/AuthContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#1A0F0A] text-white font-sans overflow-x-hidden selection:bg-[#c9a96e] selection:text-[#1a1a1a]">
        <AuthProvider>
          <CartProvider>
            <div className="flex flex-col flex-1">
              {children}
            </div>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}


