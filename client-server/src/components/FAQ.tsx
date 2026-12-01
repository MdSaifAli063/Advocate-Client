"use client";

import React, { useState } from "react";
import { siteConfig, FAQItem } from "@/src/data/siteConfig";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-14 sm:py-20 lg:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">
            Frequently Asked Questions
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mt-2 mb-4">
            Common Inquiries & Practice Clarity
          </h2>
          <p className="text-base text-neutral-600">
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
                className="border border-neutral-200 rounded bg-neutral-50 overflow-hidden transition-all duration-200 hover:border-[#B08D57]"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full py-4 px-4 sm:py-5 sm:px-6 flex items-center justify-between text-left focus:outline-none focus:bg-neutral-100 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif-heading text-lg sm:text-xl font-bold text-neutral-900 pr-4">
                    {item.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center border border-neutral-300 bg-white text-black shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 bg-black text-white border-[#B08D57]" : ""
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
                      <div className="px-4 pb-5 pt-1 sm:px-6 sm:pb-6 text-sm sm:text-base text-neutral-700 leading-relaxed border-t border-neutral-200">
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
