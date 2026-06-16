import React from "react";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import HomeProductList from "@/components/HomeProductList";
// import WhyChooseUs from "@/components/WhyChooseUs";
// import KeyBenefits from "@/components/KeyBenefits";
// import Testimonials from "@/components/Testimonials";

export default function Home(): React.JSX.Element {
  return (
    <main className="w-full flex-1 min-h-screen">
      <Hero />
      <ProductGrid />
      <HomeProductList />
      {/* <WhyChooseUs /> */}
      {/* <KeyBenefits /> */}
      {/* <Testimonials /> */}
    </main>
  );
}
