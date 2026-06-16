// "use client";

// import React, { useRef, useState } from "react";

// const TESTIMONIALS = [
//   {
//     id: "t1",
//     quote: "I've never experienced a serum that absorbs so completely. No residue, no waiting — just skin that feels alive.",
//     product: "— Organic kelp anti-ageing serum",
//     author: "Margaret T.",
//     detail: "London / Mature skin"
//   },
//   {
//     id: "t2",
//     quote: "The ritual of applying SOJA each evening has become non-negotiable. It's not skincare anymore — it's a form of listening to myself.",
//     product: "— Sea kelp overnight mask",
//     author: "Yuki S.",
//     detail: "Kyoto / Sensitive skin"
//   },
//   {
//     id: "t3",
//     quote: "After three weeks, the redness I've managed for years simply softened. I stopped covering it and started seeing my own skin again.",
//     product: "— Vitamin E nourishing face cream",
//     author: "Sofia L.",
//     detail: "Milan / Reactive skin"
//   },
//   {
//     id: "t4",
//     quote: "I bought the travel set to test the line. Within a month, I had replaced every product on my shelf. The consistency across formulations is remarkable.",
//     product: "— Travel essentials kit",
//     author: "James K.",
//     detail: "New York / Normal skin"
//   },
//   {
//     id: "t5",
//     quote: "The hand soap sits by my kitchen sink and I find myself washing my hands just to experience the scent. Mandarin and coriander — understated, unforgettable.",
//     product: "— Mandarin and coriander hand soap",
//     author: "Clara O.",
//     detail: "Copenhagen / Dry skin"
//   },
//   {
//     id: "t6",
//     quote: "As someone who formulates for a living, I recognize the patience in these products. Eighteen months of development shows in the texture alone.",
//     product: "— Organic argan hair oil",
//     author: "Dr. Amara N.",
//     detail: "Lagos / Combination skin"
//   }
// ];

// export default function Testimonials(): React.JSX.Element {
//   const scrollRef = useRef<HTMLDivElement>(null);
//   const [isDragging, setIsDragging] = useState(false);
//   const [startX, setStartX] = useState(0);
//   const [scrollLeft, setScrollLeft] = useState(0);

//   const handleMouseDown = (e: React.MouseEvent) => {
//     if (!scrollRef.current) return;
//     setIsDragging(true);
//     setStartX(e.pageX - scrollRef.current.offsetLeft);
//     setScrollLeft(scrollRef.current.scrollLeft);
//   };

//   const handleMouseLeave = () => {
//     setIsDragging(false);
//   };

//   const handleMouseUp = () => {
//     setIsDragging(false);
//   };

//   const handleMouseMove = (e: React.MouseEvent) => {
//     if (!isDragging || !scrollRef.current) return;
//     e.preventDefault();
//     const x = e.pageX - scrollRef.current.offsetLeft;
//     const walk = (x - startX) * 2; // Scroll-fast multiplier
//     scrollRef.current.scrollLeft = scrollLeft - walk;
//   };

//   return (
//     <section className="w-full bg-[#F5F0E8] pt-[100px] pb-[120px] overflow-hidden">
      
//       {/* Header */}
//       <div className="px-6 md:px-[60px] mb-[80px] max-w-[1400px] mx-auto">
//         <h2 className="font-display text-[#1A1A1A] text-[36px] md:text-[42px] font-normal leading-[1.2]">
//           Words from our community
//         </h2>
//         <p className="font-sans text-[#4A4A4A] text-[15px] font-normal leading-[1.7] max-w-[480px] mt-[16px]">
//           Discover how SOJA has become part of daily rituals around the world.
//         </p>
//       </div>

//       {/* Horizontal Scroll Track */}
//       <div 
//         ref={scrollRef}
//         onMouseDown={handleMouseDown}
//         onMouseLeave={handleMouseLeave}
//         onMouseUp={handleMouseUp}
//         onMouseMove={handleMouseMove}
//         className={`w-full overflow-x-auto flex gap-6 px-6 md:px-[60px] pb-12 snap-x snap-mandatory md:snap-none
//           [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]
//           ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
//         aria-label="Testimonials scroll region"
//       >
//         {TESTIMONIALS.map((testimonial, index) => {
//           const isStaggered = index % 2 !== 0;
//           return (
//             <div 
//               key={testimonial.id}
//               className={`flex-none w-[85vw] md:w-[380px] bg-white p-[40px] md:p-[48px] snap-center
//                 transition-all duration-400 ease-out hover:-translate-y-[6px] hover:shadow-[0_8px_32px_rgba(0,0,0,0.06)] shadow-[0_4px_24px_rgba(0,0,0,0.04)]
//                 ${isStaggered ? "mt-0 md:mt-[40px]" : "mt-0"}`}
//             >
//               {/* Quote Mark */}
//               <div className="font-display text-[72px] font-light text-[#D4B896] opacity-60 leading-none -ml-2 -mt-4 mb-2 select-none">
//                 "
//               </div>
              
//               {/* Quote Text */}
//               <p className="font-display text-[#1A1A1A] text-[20px] md:text-[22px] font-normal italic leading-[1.6] mb-8">
//                 {testimonial.quote}
//               </p>
              
//               {/* Product Reference */}
//               {testimonial.product && (
//                 <p className="font-sans text-[#6B6B6B] text-[11px] md:text-[12px] font-medium tracking-[0.5px] uppercase mb-10">
//                   {testimonial.product}
//                 </p>
//               )}
              
//               {/* Divider */}
//               <div className="w-[40px] h-[1px] bg-[#1A1A1A] mb-6"></div>
              
//               {/* Author Block */}
//               <div className="flex flex-col">
//                 <span className="font-sans text-[#1A1A1A] text-[14px] font-medium">
//                   {testimonial.author}
//                 </span>
//                 <span className="font-sans text-[#6B6B6B] text-[13px] font-normal mt-1">
//                   {testimonial.detail}
//                 </span>
//               </div>
//             </div>
//           );
//         })}
//         {/* Spacer for right padding on track */}
//         <div className="flex-none w-[1px] md:w-[20px]"></div>
//       </div>

//     </section>
//   );
// }
