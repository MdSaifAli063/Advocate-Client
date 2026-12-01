"use client";

import React from "react";
import { siteConfig, Testimonial } from "@/src/data/siteConfig";
import { Quote } from "lucide-react";
import { motion } from "framer-motion";

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-14 sm:py-20 lg:py-28 bg-[#F9FAFB] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">
            Client Perspectives
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mt-2 mb-4">
            Trusted by Individuals & Businesses
          </h2>
          <p className="text-sm text-neutral-500">
            *Representative feedback shared with client permission. Names abbreviated for privacy. Past performance does not guarantee future legal outcomes.
          </p>
          <div className="w-16 h-0.5 bg-[#B08D57] mx-auto mt-6" />
        </div>

        {/* 3 Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteConfig.testimonials.map((t: Testimonial, index: number) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 sm:p-8 rounded border border-neutral-200 shadow-sm hover:border-[#B08D57] hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <Quote className="w-8 h-8 text-neutral-300 mb-4" />
                <p className="text-base text-neutral-700 italic leading-relaxed mb-6 font-serif">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h4 className="font-serif-heading text-base font-bold text-neutral-900">
                    {t.name}
                  </h4>
                  <span className="text-xs text-neutral-500 font-medium tracking-wide block">
                    {t.category}
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-neutral-700 bg-neutral-100 px-2.5 py-1 rounded border border-neutral-200 font-medium shrink-0 whitespace-nowrap">
                  Verified Client
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
