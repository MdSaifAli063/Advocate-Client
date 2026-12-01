"use client";

import React from "react";
import { siteConfig, TimelineItem } from "@/src/data/siteConfig";
import { motion } from "framer-motion";

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-14 sm:py-20 lg:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">
            Track Record & Progression
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mt-2 mb-4">
            Experience & Career Milestones
          </h2>
          <p className="text-base text-neutral-600">
            6–7 years of dedicated advocacy across Trial Courts, specialized Tribunals, KAT, and the High Court.
          </p>
          <div className="w-16 h-0.5 bg-[#B08D57] mx-auto mt-6" />
        </div>

        {/* Vertical Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical central bar */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-neutral-200 -translate-x-1/2" />

          <div className="space-y-12 relative">
            {siteConfig.timeline.map((item: TimelineItem, index: number) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex flex-col sm:flex-row items-start sm:items-center ${isEven ? "sm:flex-row-reverse" : ""
                    }`}
                >
                  {/* Left / Right Card Content */}
                  <div className="w-full sm:w-[calc(50%-2rem)] pl-10 sm:pl-0">
                    <div
                      className={`bg-neutral-50 p-5 sm:p-6 rounded border border-neutral-200 shadow-sm hover:border-[#B08D57] hover:bg-white hover:shadow-md transition-all ${isEven ? "sm:text-right" : "sm:text-left"
                        }`}
                    >
                      <span className="inline-block px-3 py-1 bg-black border border-[#B08D57]/50 text-white text-xs font-mono font-semibold rounded tracking-wider uppercase mb-2">
                        {item.year}
                      </span>
                      <h3 className="font-serif-heading text-xl font-bold text-neutral-900 mb-2">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="text-sm text-neutral-600 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Central Node Badge */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-[#B08D57] flex items-center justify-center text-black shadow-sm z-10">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#B08D57]" />
                  </div>

                  {/* Spacer for symmetrical layout on desktop */}
                  <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
