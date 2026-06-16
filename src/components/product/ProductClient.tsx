"use client";

import React, { useEffect } from "react";
import { Product } from "@/lib/products";
import Breadcrumb from "./Breadcrumb";
import ProductHero from "./ProductHero";
import DetailsTabs from "./DetailsTabs";
import RelatedProducts from "./RelatedProducts";
import StickyCart from "./StickyCart";

interface ProductClientProps {
  product: Product;
}

export default function ProductClient({ product }: ProductClientProps): React.JSX.Element {
  useEffect(() => {
    // Scroll to top on mount to ensure a clean slate
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Breadcrumb product={product} />
      <ProductHero product={product} />
      <DetailsTabs product={product} />
      <RelatedProducts product={product} />
      <StickyCart product={product} />
    </>
  );
}
