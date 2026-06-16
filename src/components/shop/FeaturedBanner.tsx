import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function FeaturedBanner(): React.JSX.Element {
  return (
    <section className="w-full my-[80px]">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
        {/* Left: Image */}
        <div className="relative w-full h-[300px] md:h-auto bg-[#C9A97A]">
          <div className="absolute inset-0 p-8 md:p-16 flex items-center justify-center">
            <div className="relative w-full h-full">
              <Image
                src="/images/featured_banner.png"
                alt="Featured Product Collection"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover md:object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="bg-[#F5F0E8] flex flex-col justify-center px-8 md:px-[60px] py-16 md:py-20">
          <span className="font-sans text-[#6B6B6B] text-[12px] uppercase tracking-[2px] font-medium mb-6">
            The Ritual Collection
          </span>
          <h2 className="font-display text-[#1A1A1A] text-[36px] md:text-[42px] font-normal leading-[1.15] mb-6">
            Complete your daily ritual with our curated sets
          </h2>
          <p className="font-sans text-[#4A4A4A] text-[15px] font-normal leading-[1.7] max-w-[420px] mb-10">
            Each set is thoughtfully composed to work in harmony with your skin's natural rhythms. Save 15% when you purchase a complete ritual.
          </p>
          <Link 
            href="/shop/sets"
            className="inline-flex items-center text-[#1A1A1A] font-sans text-[14px] font-normal group focus:outline-none"
          >
            Explore the collection
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-2">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
