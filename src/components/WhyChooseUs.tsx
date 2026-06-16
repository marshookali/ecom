// "use client";

// import React, { useEffect, useRef } from "react";
// import Image from "next/image";

// const VALUE_CARDS = [
//   {
//     number: "01",
//     title: "Ethically Sourced Botanicals",
//     description: "We partner with small-scale farms across Scandinavia and the Mediterranean to harvest ingredients at their peak potency. Every botanical is traceable to its origin."
//   },
//   {
//     number: "02",
//     title: "Laboratory-Crafted Formulations",
//     description: "Our bioformulations are developed over 18-month cycles in our Stockholm laboratory. Each batch is hand-blended and tested for efficacy, texture, and skin compatibility."
//   },
//   {
//     number: "03",
//     title: "Sustainable by Design",
//     description: "From refillable amber glass vessels to compostable packaging, every decision considers its environmental footprint. We operate a closed-loop recycling program for all SOJA containers."
//   }
// ];

// export default function WhyChooseUs(): React.JSX.Element {
//   const sectionRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.remove("opacity-0", "translate-y-5");
//             entry.target.classList.add("opacity-100", "translate-y-0");
//             observer.unobserve(entry.target);
//           }
//         });
//       },
//       { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
//     );

//     const cards = document.querySelectorAll(".value-card-animate");
//     cards.forEach((card) => observer.observe(card));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section className="w-full bg-[#FAFAF8] py-[120px] overflow-hidden" ref={sectionRef}>
//       <div className="max-w-[1400px] mx-auto">
        
//         {/* Section Header */}
//         <div className="px-6 md:px-[60px] mb-16 md:mb-20">
//           <h2 className="font-display text-[#1A1A1A] text-[36px] md:text-[42px] font-normal leading-[1.2]">
//             Formulated with intention. Sourced with care
//           </h2>
//           <p className="font-sans text-[#4A4A4A] text-[15px] font-normal leading-[1.7] max-w-[520px] mt-5">
//             Every SOJA product begins in our Stockholm laboratory, where traditional botanical wisdom meets modern bioformulation science.
//           </p>
//         </div>

//         {/* Layout Composition */}
//         <div className="flex flex-col lg:flex-row gap-12 lg:gap-[80px] px-6 md:px-[60px]">
          
//           {/* Left Zone: Image */}
//           <div className="w-full lg:w-[45%]">
//             <div className="relative w-full aspect-[16/9] lg:aspect-[3/4] overflow-hidden">
//               <Image
//                 src="/images/why_choose_us.png"
//                 alt="Hands holding dried botanicals"
//                 fill
//                 sizes="(max-width: 1024px) 100vw, 45vw"
//                 className="object-cover object-center"
//               />
//             </div>
//           </div>

//           {/* Right Zone: Value Cards */}
//           <div className="w-full lg:w-[55%] flex flex-col justify-center">
//             <div className="flex flex-col">
//               {VALUE_CARDS.map((card, index) => (
//                 <div 
//                   key={card.number}
//                   className={`value-card-animate opacity-0 translate-y-5 flex flex-col py-10 group cursor-default transition-all duration-700 ease-out ${
//                     index !== 0 ? 'border-t border-[#1A1A1A]/10' : 'pt-0 lg:pt-10'
//                   }`}
//                   style={{ transitionDelay: `${index * 150}ms` }}
//                 >
//                   <span className="font-sans text-[12px] font-medium tracking-[2px] uppercase text-[#6B6B6B] group-hover:text-[#1A1A1A] transition-colors duration-300 mb-4">
//                     {card.number}
//                   </span>
//                   <h3 className="font-display text-[#1A1A1A] text-[24px] md:text-[28px] font-normal leading-[1.3] mb-3">
//                     {card.title}
//                   </h3>
//                   <p className="font-sans text-[#4A4A4A] text-[14px] font-normal leading-[1.7] max-w-[400px]">
//                     {card.description}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }
