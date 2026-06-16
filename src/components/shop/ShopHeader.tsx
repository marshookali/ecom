import React from "react";

export default function ShopHeader(): React.JSX.Element {
  return (
    <section className="w-full pt-[140px] pb-[60px] px-6 md:px-[60px]">
      <div className="max-w-[700px]">
        <h1 className="font-display text-[#1A1A1A] text-[36px] md:text-[42px] lg:text-[52px] font-normal leading-[1.15] mb-4">
          Our most popular formulations. Renowned for their luxurious sensation on skin and organic formulas.
        </h1>
        <p className="font-sans text-[#4A4A4A] text-[15px] font-normal leading-[1.6]">
          12 products crafted with ethically-sourced ingredients from our laboratory in Stockholm.
        </p>
      </div>
    </section>
  );
}
