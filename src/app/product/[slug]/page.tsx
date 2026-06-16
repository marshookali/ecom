import React from "react";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/products";
import ProductClient from "@/components/product/ProductClient";
import ShopNavbar from "@/components/shop/ShopNavbar";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  
  if (!product) {
    notFound();
  }

  return (
    <main className="w-full min-h-screen bg-[#FAFAF8] relative selection:bg-[#D4B896] selection:text-[#1A1A1A]">
      <ShopNavbar />
      <ProductClient product={product} />
    </main>
  );
}
