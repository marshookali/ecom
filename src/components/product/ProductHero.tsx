"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/products";
import { useCart } from "@/lib/CartContext";
import { useAuth } from "@/lib/AuthContext";

interface ProductHeroProps {
  product: Product;
}

export default function ProductHero({ product }: ProductHeroProps): React.JSX.Element {
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImage, setActiveImage] = useState<number>(0);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [addToCartStatus, setAddToCartStatus] = useState<"idle" | "success">("idle");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Use the single product image, but simulate 4 thumbnails by duplicating it (or use variants if we had them)
  const images = [product.image, product.image, product.image, product.image];

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      router.push(`/signin?redirect=/product/${product.slug}`);
      return;
    }
    
    addItem(product, quantity);
    setAddToCartStatus("success");
    setTimeout(() => setAddToCartStatus("idle"), 3000);
  };

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <>
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-[60px] pb-[40px]">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_1fr] gap-[80px]">
          
          {/* LEFT COLUMN: IMAGERY */}
          <div 
            className={`flex flex-col transition-all duration-800 ease-out transform ${isMounted ? 'translate-y-0 opacity-100' : 'translate-y-[20px] opacity-0'}`}
          >
            {/* Main Image */}
            <div 
              className="relative w-full aspect-square md:aspect-[4/5] overflow-hidden cursor-zoom-in"
              style={{ backgroundColor: "#D4B896" }}
              onClick={() => setIsZoomed(true)}
            >
              <div className="absolute inset-0 p-[60px] flex items-center justify-center">
                <div className="relative w-full h-full">
                  <Image
                    src={images[activeImage]}
                    alt={`${product.name} main view`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-contain drop-shadow-2xl transition-opacity duration-300 ease-in-out"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex flex-row gap-[12px] mt-[12px]">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-[80px] h-[80px] overflow-hidden transition-all duration-200 focus:outline-none
                    ${activeImage === idx ? 'border-2 border-[#1A1A1A]' : 'border border-[#1A1A1A]/10 hover:border-[#1A1A1A]'}
                  `}
                  style={{ backgroundColor: "#D4B896" }}
                >
                  <div className="absolute inset-0 p-2 flex items-center justify-center">
                    <div className="relative w-full h-full">
                      <Image
                        src={img}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        fill
                        sizes="80px"
                        className="object-contain"
                      />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: INFO */}
          <div 
            className={`flex flex-col transition-all duration-800 ease-out delay-100 transform ${isMounted ? 'translate-y-0 opacity-100' : 'translate-y-[20px] opacity-0'}`}
          >
            <h1 className="font-display text-[#1A1A1A] text-[36px] font-normal leading-[1.2] mb-[8px]">
              {product.name}
            </h1>
            <p className="font-sans text-[#6B6B6B] text-[14px] font-normal mb-[24px]">
              A potent formulation for optimal skin health.
            </p>
            <p className="font-sans text-[#1A1A1A] text-[24px] font-normal mb-[8px]">
              {product.price}
            </p>
            <p className="font-sans text-[#6B6B6B] text-[14px] font-normal mb-[32px]">
              {product.volume}
            </p>

            <p className="font-sans text-[#4A4A4A] text-[15px] font-normal leading-[1.7] max-w-[400px] mb-[40px]">
              Cold-pressed organic extracts combined with advanced molecular science. Penetrates beyond the surface to restore balance and vitality.
            </p>

            {/* Quantity Selector */}
            <div className="flex flex-col mb-[24px]">
              <span className="font-sans text-[#6B6B6B] text-[12px] font-medium uppercase tracking-[0.5px] mb-[10px]">
                Quantity
              </span>
              <div className="flex flex-row items-center h-[44px]">
                <button 
                  onClick={decreaseQuantity}
                  className="w-[44px] h-[44px] border border-[#1A1A1A] flex items-center justify-center text-[16px] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors focus:outline-none"
                  aria-label="Decrease quantity"
                >
                  –
                </button>
                <div className="w-[44px] h-[44px] border-t border-b border-[#1A1A1A] flex items-center justify-center font-sans text-[14px] text-[#1A1A1A]">
                  {quantity}
                </div>
                <button 
                  onClick={increaseQuantity}
                  className="w-[44px] h-[44px] border border-[#1A1A1A] flex items-center justify-center text-[16px] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors focus:outline-none"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className={`w-full h-[56px] font-sans text-[14px] font-medium uppercase tracking-[0.5px] transition-all duration-400 ease-out focus:outline-none active:scale-[0.98]
                ${addToCartStatus === 'success' ? 'bg-[#2D5016] text-white' : 'bg-[#1A1A1A] text-white hover:bg-[#D4B896] hover:text-[#1A1A1A]'}
              `}
            >
              {addToCartStatus === 'success' ? 'Added ✓' : 'Add to cart'}
            </button>

            {/* Secondary Actions */}
            <div className="flex flex-row gap-[24px] mt-[20px]">
              <button className="font-sans text-[#6B6B6B] text-[13px] hover:text-[#1A1A1A] hover:underline focus:outline-none transition-colors">
                Add to wishlist
              </button>
              <button className="font-sans text-[#6B6B6B] text-[13px] hover:text-[#1A1A1A] hover:underline focus:outline-none transition-colors">
                Share
              </button>
            </div>

            {/* Product Meta */}
            <div className="mt-[32px] pt-[24px] border-t border-[#1A1A1A]/10 flex flex-col gap-[20px]">
              <div className="flex items-center gap-[12px]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
                <span className="font-sans text-[#6B6B6B] text-[12px]">Free shipping over $200</span>
              </div>
              <div className="flex items-center gap-[12px]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                </svg>
                <span className="font-sans text-[#6B6B6B] text-[12px]">97% naturally derived</span>
              </div>
              <div className="flex items-center gap-[12px]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m21 16-4 4-4-4"></path>
                  <path d="M17 20V4"></path>
                  <path d="m3 8 4-4 4 4"></path>
                  <path d="M7 4v16"></path>
                </svg>
                <span className="font-sans text-[#6B6B6B] text-[12px]">Refillable packaging</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* LIGHTBOX OVERLAY */}
      {isZoomed && (
        <div 
          className="fixed inset-0 z-[100] bg-[#1A1A1A]/95 flex items-center justify-center cursor-zoom-out animate-fade-in"
          onClick={() => setIsZoomed(false)}
        >
          <button 
            className="absolute top-8 right-8 text-white hover:opacity-70 focus:outline-none transition-opacity"
            onClick={(e) => { e.stopPropagation(); setIsZoomed(false); }}
            aria-label="Close zoom"
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          <div className="relative w-[90vw] h-[90vh] flex items-center justify-center">
            <div className="relative w-full h-full max-w-[800px] max-h-[800px]">
              <Image
                src={images[activeImage]}
                alt={`${product.name} full view`}
                fill
                sizes="(max-width: 800px) 100vw, 800px"
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
