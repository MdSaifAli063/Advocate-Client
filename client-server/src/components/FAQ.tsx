"use client";

import React, { useState } from "react";
import { siteConfig, FAQItem } from "@/src/data/siteConfig";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E8E2D9]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold">
            Common Questions
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] mt-3 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-[#555555]">
            Key details regarding consultations, procedures, document expectations, and fee transparency.
          </p>
          <div className="w-16 h-0.5 bg-[#B08D57] mx-auto mt-6" />
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {siteConfig.faq.map((item: FAQItem, index: number) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="border border-[#E8E2D9] rounded-sm bg-[#FAF8F5] overflow-hidden transition-all duration-200 hover:border-[#B08D57]"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left focus:outline-none focus:bg-[#F6F2EA]/60 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif-heading text-lg sm:text-xl font-bold text-[#111111] pr-4">
                    {item.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center border border-[#E8E2D9] bg-white text-[#B08D57] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-[#111111] text-white border-[#111111]" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#4A4A4A] leading-relaxed border-t border-[#E8E2D9]/60">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
