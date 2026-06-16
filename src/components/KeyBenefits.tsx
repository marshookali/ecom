// "use client";

// import React, { useEffect, useRef } from "react";

// const BENEFITS = [
//   {
//     id: "b1",
//     title: "Botanical Purity",
//     description: "Every extract is cold-pressed and minimally processed to preserve the full spectrum of bioactive compounds. No fillers. No synthetic fragrances.",
//     metric: "97% naturally derived",
//     icon: (
//       <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5" className="mx-auto">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-5M12 16c0-7 7-9 7-9S12 5 12 16c0-11-7-9-7-9s7 2 7 9z" />
//       </svg>
//     ),
//     iconSize: "w-[48px]"
//   },
//   {
//     id: "b2",
//     title: "Deep Hydration",
//     description: "Our hyaluronic acid complexes penetrate beyond the surface layer, binding moisture within the dermis for sustained hydration that lasts 72 hours.",
//     metric: "72-hour moisture retention",
//     icon: (
//       <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5" className="mx-auto">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.5c0 0-5.5 7-5.5 11a5.5 5.5 0 1011 0c0-4-5.5-11-5.5-11z" />
//         <ellipse cx="12" cy="21" rx="8" ry="1.5" strokeOpacity="0.4" />
//       </svg>
//     ),
//     iconSize: "w-[52px]"
//   },
//   {
//     id: "b3",
//     title: "Barrier Restoration",
//     description: "Ceramide-rich formulas strengthen the skin's natural lipid barrier, reducing sensitivity and protecting against environmental stressors.",
//     metric: "Clinically proven in 4 weeks",
//     icon: (
//       <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5" className="mx-auto">
//         <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
//         <path strokeLinecap="round" strokeLinejoin="round" d="M12 17v-4m0 0c0-2 2-2 2-2s-2-1-2 2c0-2-2-2-2-2s2 1 2 2z" />
//       </svg>
//     ),
//     iconSize: "w-[48px]"
//   }
// ];

// export default function KeyBenefits(): React.JSX.Element {
//   const sectionRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.remove("opacity-0", "translate-y-[30px]");
//             entry.target.classList.add("opacity-100", "translate-y-0");
//             observer.unobserve(entry.target);
//           }
//         });
//       },
//       { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
//     );

//     const elements = document.querySelectorAll(".benefit-animate");
//     elements.forEach((el) => observer.observe(el));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section className="w-full bg-[#FAFAF8] pt-[100px] pb-[100px] overflow-hidden" ref={sectionRef}>
//       <div className="max-w-[1400px] mx-auto px-6 md:px-[60px]">
        
//         {/* Header */}
//         <div 
//           className="benefit-animate opacity-0 translate-y-[30px] flex flex-col items-center text-center transition-all duration-800 ease-out mb-[80px]"
//         >
//           <h2 className="font-display text-[#1A1A1A] text-[36px] md:text-[42px] lg:text-[48px] font-normal leading-[1.15]">
//             Visible results. Invisible ingredients.
//           </h2>
//           <p className="font-sans text-[#4A4A4A] text-[15px] font-normal leading-[1.7] max-w-[480px] mt-5">
//             Our bioformulations are designed to work with your skin's natural biology, not against it.
//           </p>
//         </div>

//         {/* 3-Column Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6 lg:gap-8">
//           {BENEFITS.map((benefit, index) => (
//             <div 
//               key={benefit.id}
//               className="benefit-animate opacity-0 translate-y-[30px] flex flex-col items-center text-center group transition-all duration-800 ease-out cursor-default hover:-translate-y-1 hover:duration-400"
//               style={{ transitionDelay: `${(index + 1) * 150}ms` }}
//             >
//               {/* Icon */}
//               <div className="h-[80px] flex items-end justify-center mb-8">
//                 {benefit.icon}
//               </div>

//               {/* Title */}
//               <h3 className="font-display text-[#1A1A1A] text-[24px] lg:text-[26px] font-normal leading-tight">
//                 {benefit.title}
//               </h3>

//               {/* Hairline Divider */}
//               <div className="w-[40px] h-[1px] bg-[#1A1A1A] my-[24px]"></div>

//               {/* Description */}
//               <p className="font-sans text-[#4A4A4A] text-[14px] font-normal leading-[1.7] max-w-[280px]">
//                 {benefit.description}
//               </p>

//               {/* Spacer */}
//               <div className="flex-1 min-h-[48px]"></div>

//               {/* Metric */}
//               <div className="mt-auto">
//                 <span className="font-sans text-[12px] font-medium tracking-[1px] uppercase text-[#6B6B6B] group-hover:text-[#1A1A1A] transition-colors duration-400">
//                   {benefit.metric}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }
