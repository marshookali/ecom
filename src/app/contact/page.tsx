"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const faqs = [
  {
    question: "How do I know which SOJA product is right for my skin?",
    answer: "Every product page includes a detailed skin type guide. For personalized recommendations, email us with your skin concerns and routine — our laboratory team responds directly.",
  },
  {
    question: "What is your shipping policy?",
    answer: "We ship worldwide from Stockholm within 1–2 business days. Standard delivery to Europe is 3–5 days, international 7–14 days. All orders include tracking.",
  },
  {
    question: "Are your ingredients truly organic?",
    answer: "Wherever possible, we use certified organic botanicals. When organic certification isn't available for a specific ingredient, we source from verified wild-harvesting cooperatives. Our full ingredient glossary lists the origin of every component.",
  },
  {
    question: "Can I return a product if it doesn't suit my skin?",
    answer: "Yes. We offer a 30-day satisfaction guarantee. If a product doesn't agree with your skin, contact us for a full refund — no return shipping required. We trust our formulations, but we trust your skin more.",
  },
  {
    question: "Do you offer samples?",
    answer: "Every order includes complimentary samples of two products selected to complement your purchase. We also offer a Travel Essentials kit — four 30ml sizes to explore the range.",
  },
  {
    question: "How should I store my SOJA products?",
    answer: "Store in a cool, dry place away from direct sunlight. Our amber glass packaging protects against UV degradation, but consistent temperatures below 25°C preserve optimal formulation integrity.",
  },
  {
    question: "Are your products tested on animals?",
    answer: "Never. SOJA is Leaping Bunny certified. We test all formulations on human volunteers in our Stockholm laboratory.",
  },
  {
    question: "How can I stock SOJA in my store?",
    answer: "We partner with select retailers who share our values. For wholesale inquiries, please use the contact form above and select 'Press & wholesale' as your subject.",
  },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState<string>("");
  const [formStatus, setFormStatus] = useState<"idle" | "success">("idle");
  const [subject, setSubject] = useState<string>("General inquiry");

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = { 
        timeZone: "Europe/Stockholm", 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
      };
      const formatter = new Intl.DateTimeFormat([], options);
      setCurrentTime(formatter.format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleFaqToggle = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("success");
  };

  return (
    <main className="w-full flex-1 bg-[#FAFAF8] text-[#1A1A1A] relative selection:bg-[#D4B896] selection:text-[#1A1A1A]">
      {/* Navigation - Fixed at top */}
      <nav className="fixed top-0 left-0 w-full flex items-center justify-between z-50 py-8 px-6 md:px-[60px] bg-[#FAFAF8]/90 backdrop-blur-sm border-b border-[#1A1A1A]/5">
        <div className="flex-1">
          <Link
            href="/"
            className="font-display text-[#1A1A1A] text-2xl lg:text-3xl font-light tracking-[0.2em] hover:text-[#D4B896] transition-colors duration-300 focus:outline-none"
          >
            SOJA
          </Link>
        </div>

        <div className="flex-shrink-0 flex items-center justify-center gap-8">
          <Link
            href="/shop"
            className="font-sans text-[#1A1A1A] text-[15px] font-bold uppercase tracking-wider hover:opacity-70 transition-opacity focus:outline-none"
          >
            SHOP
          </Link>
          <Link
            href="/contact"
            className="font-sans text-[#1A1A1A] text-[15px] font-bold uppercase tracking-wider hover:opacity-70 transition-opacity focus:outline-none hidden sm:block"
          >
            CONTACT
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-end gap-6 md:gap-8">
          <button type="button" aria-label="Search" className="flex items-center gap-2 text-[#1A1A1A] hover:opacity-70 transition-opacity focus:outline-none">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span className="font-sans text-[#1A1A1A] text-[15px] font-bold uppercase tracking-wider hidden md:block mt-0.5">SEARCH</span>
          </button>
          <button type="button" aria-label="Cart" className="text-[#1A1A1A] hover:opacity-70 transition-opacity focus:outline-none">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </button>
          <button type="button" aria-label="User account" className="text-[#1A1A1A] hover:opacity-70 transition-opacity focus:outline-none">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </button>
        </div>
      </nav>

      {/* Page Header */}
      <section className="pt-[140px] pb-[80px] px-6 md:px-[60px] mx-auto max-w-[1200px] animate-fade-in">
        <h1 className="font-display text-[#1A1A1A] text-[40px] md:text-[52px] font-normal leading-[1.15]">
          We'd love to hear from you.
        </h1>
        <p className="font-sans text-[#4A4A4A] text-base font-normal leading-[1.7] max-w-[540px] mt-5">
          Whether you have a question about our formulations, your order, or simply want to share your ritual — our team in Stockholm is here.
        </p>
      </section>

      {/* Section 1 - Contact Details */}
      <section className="pb-[80px] px-6 md:px-[60px] mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px] md:gap-[80px]">
          {/* Call Us */}
          <div className="flex flex-col">
            <span className="font-sans text-[#6B6B6B] text-xs font-medium tracking-[2px] uppercase mb-4">
              Call Us
            </span>
            <a href="tel:+46812345678" className="font-display text-[#1A1A1A] text-[28px] font-normal leading-[1.3] hover:text-[#D4B896] transition-colors duration-300 ease-out">
              +46 8 123 456 78
            </a>
            <p className="font-sans text-[#4A4A4A] text-sm font-normal leading-[1.6] mt-3">
              Monday through Friday, 9:00–17:00 CET.<br/>We speak English and Swedish.
            </p>
            <p className="font-sans text-[#6B6B6B] text-[13px] mt-1">
              For order inquiries, please have your order number ready.
            </p>
          </div>

          {/* Email Us */}
          <div className="flex flex-col">
            <span className="font-sans text-[#6B6B6B] text-xs font-medium tracking-[2px] uppercase mb-4">
              Email Us
            </span>
            <a href="mailto:care@sojaskincare.com" className="font-display text-[#1A1A1A] text-[28px] font-normal leading-[1.3] hover:text-[#D4B896] transition-colors duration-300 ease-out">
              care@sojaskincare.com
            </a>
            <p className="font-sans text-[#4A4A4A] text-sm font-normal leading-[1.6] mt-3">
              We respond to every message within 24 hours during business days.
            </p>
            <p className="font-sans text-[#6B6B6B] text-[13px] mt-1">
              For press and wholesale inquiries, please use the form below.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2 - Working Hours */}
      <section className="bg-[#F5F0E8] py-[80px] px-6 md:px-[60px]">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row gap-10 md:gap-[80px]">
          <div className="w-full md:w-[40%] flex flex-col">
            <h2 className="font-display text-[#1A1A1A] text-[36px] font-normal">
              When we're here
            </h2>
            <p className="font-sans text-[#4A4A4A] text-sm font-normal mt-3 max-w-[320px]">
              Our Stockholm laboratory and customer care team keep these hours.
            </p>
          </div>
          
          <div className="w-full md:w-[60%] flex flex-col">
            <div className="flex flex-col space-y-5">
              {[
                { day: "Monday", hours: "9:00–17:00 CET" },
                { day: "Tuesday", hours: "9:00–17:00 CET" },
                { day: "Wednesday", hours: "9:00–17:00 CET" },
                { day: "Thursday", hours: "9:00–17:00 CET" },
                { day: "Friday", hours: "9:00–17:00 CET" },
                { day: "Saturday", hours: "10:00–14:00 CET", italic: false },
                { day: "Sunday", hours: "Closed", italic: true, muted: true },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center group">
                  <span className="font-sans text-[#1A1A1A] text-sm font-normal">{item.day}</span>
                  <span className={`font-sans text-sm font-normal ${item.muted ? 'text-[#6B6B6B]' : 'text-[#4A4A4A]'} ${item.italic ? 'italic' : ''}`}>
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>
            {currentTime && (
              <p className="font-sans text-[#6B6B6B] text-xs italic mt-8">
                It is currently {currentTime} in Stockholm.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Section 3 - Contact Form */}
      <section className="py-[100px] px-6 md:px-[60px] max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row gap-10 md:gap-[80px]">
          <div className="w-full md:w-[35%] flex flex-col">
            <h2 className="font-display text-[#1A1A1A] text-[36px] font-normal">
              Send a message
            </h2>
            <p className="font-sans text-[#4A4A4A] text-[15px] font-normal leading-[1.7] mt-4">
              For order inquiries, ingredient questions, or collaboration proposals — write to us directly. We read every message.
            </p>
            <div className="flex items-center gap-2 mt-8">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <span className="font-sans text-[#6B6B6B] text-xs">
                Your information is never shared.
              </span>
            </div>
          </div>

          <div className="w-full md:w-[65%]">
            {formStatus === "success" ? (
              <div className="h-full min-h-[300px] flex items-center justify-center animate-fade-in">
                <p className="font-display text-[22px] text-[#1A1A1A] text-center max-w-[400px]">
                  Thank you. We've received your message and will respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-8">
                {/* Name */}
                <div className="flex flex-col group">
                  <label htmlFor="name" className="font-sans text-[#6B6B6B] text-xs font-medium tracking-[0.5px] uppercase mb-2.5">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="Your name"
                    className="w-full h-[52px] bg-transparent border-b border-[#1A1A1A]/15 font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors duration-400 placeholder:text-[#1A1A1A]/30"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col group">
                  <label htmlFor="email" className="font-sans text-[#6B6B6B] text-xs font-medium tracking-[0.5px] uppercase mb-2.5">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="your@email.com"
                    className="w-full h-[52px] bg-transparent border-b border-[#1A1A1A]/15 font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors duration-400 placeholder:text-[#1A1A1A]/30 peer invalid:[&:not(:placeholder-shown)]:border-[#8B0000]"
                  />
                  <span className="text-[#8B0000] text-xs font-sans mt-2 hidden peer-invalid:[&:not(:placeholder-shown)]:block">
                    Please enter a valid email address.
                  </span>
                </div>

                {/* Subject */}
                <div className="flex flex-col group relative">
                  <label htmlFor="subject" className="font-sans text-[#6B6B6B] text-xs font-medium tracking-[0.5px] uppercase mb-2.5">
                    Subject
                  </label>
                  <select
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full h-[52px] bg-transparent border-b border-[#1A1A1A]/15 font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors duration-400 appearance-none rounded-none cursor-pointer"
                  >
                    <option>General inquiry</option>
                    <option>Order question</option>
                    <option>Ingredient information</option>
                    <option>Press & wholesale</option>
                    <option>Other</option>
                  </select>
                  <div className="absolute right-0 top-[38px] pointer-events-none text-[#6B6B6B] text-[10px]">
                    ▼
                  </div>
                </div>

                {/* Optional Order Number */}
                {subject === "Order question" && (
                  <div className="flex flex-col group animate-fade-in">
                    <label htmlFor="order" className="font-sans text-[#6B6B6B] text-xs font-medium tracking-[0.5px] uppercase mb-2.5">
                      Order number (optional)
                    </label>
                    <input
                      type="text"
                      id="order"
                      placeholder="If applicable, e.g. SOJA-2026-XXXX"
                      className="w-full h-[52px] bg-transparent border-b border-[#1A1A1A]/15 font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors duration-400 placeholder:text-[#1A1A1A]/30"
                    />
                  </div>
                )}

                {/* Message */}
                <div className="flex flex-col group">
                  <label htmlFor="message" className="font-sans text-[#6B6B6B] text-xs font-medium tracking-[0.5px] uppercase mb-2.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    placeholder="Tell us what's on your mind..."
                    className="w-full min-h-[160px] bg-transparent border-b border-[#1A1A1A]/15 font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors duration-400 placeholder:text-[#1A1A1A]/30 resize-y pt-2 leading-[1.6]"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end mt-4">
                  <button
                    type="submit"
                    className="group flex items-center font-sans text-[14px] font-medium tracking-[0.5px] text-[#1A1A1A] hover:text-[#D4B896] transition-colors duration-300 ease-out"
                  >
                    Send message
                    <span className="ml-2 transition-transform duration-300 ease-out group-hover:translate-x-2">
                      →
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Section 4 - FAQ */}
      <section className="bg-[#F5F0E8] py-[100px] px-6 md:px-[60px]">
        <div className="max-w-[900px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-[#1A1A1A] text-[36px] font-normal">
              Common questions
            </h2>
            <p className="font-sans text-[#4A4A4A] text-sm font-normal mt-3">
              Quick answers to what we're most often asked.
            </p>
          </div>

          <div className="flex flex-col">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="border-t border-[#1A1A1A]/[0.08] last:border-b">
                  <button
                    className="w-full py-7 flex items-center justify-between text-left group focus:outline-none"
                    onClick={() => handleFaqToggle(index)}
                  >
                    <span className={`font-sans text-base font-normal transition-colors duration-300 ease-out pr-8 ${isOpen ? 'text-[#1A1A1A]' : 'text-[#1A1A1A] group-hover:text-[#D4B896]'}`}>
                      {faq.question}
                    </span>
                    <span className="flex-shrink-0 text-[#6B6B6B] transition-transform duration-300 ease-out">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ease-out ${isOpen ? 'rotate-180' : ''}`}>
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </span>
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${isOpen ? 'max-h-[500px] opacity-100 pb-7' : 'max-h-0 opacity-0 pb-0'}`}
                  >
                    <p className="font-sans text-[#4A4A4A] text-[15px] font-normal leading-[1.7] max-w-[720px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
