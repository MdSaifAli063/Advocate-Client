"use client";

import React from "react";
import { siteConfig, TimelineItem } from "@/src/data/siteConfig";
import { Calendar, Milestone, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold">
            Track Record & Progression
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] mt-3 mb-4">
            Experience & Career Milestones
          </h2>
          <p className="text-base text-[#555555]">
            A deliberate progression of legal practice, from trial court advocacy to state appellate representation.
          </p>
          <div className="w-16 h-0.5 bg-[#B08D57] mx-auto mt-6" />
        </div>

        {/* Vertical Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical central bar */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-[#E8E2D9] -translate-x-1/2" />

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
                  className={`flex flex-col sm:flex-row items-start sm:items-center ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Left / Right Card Content */}
                  <div className="w-full sm:w-[calc(50%-2rem)] pl-12 sm:pl-0">
                    <div
                      className={`bg-[#FAF8F5] p-6 rounded-sm border border-[#E8E2D9] shadow-soft hover:shadow-elevated transition-all ${
                        isEven ? "sm:text-right" : "sm:text-left"
                      }`}
                    >
                      <span className="inline-block px-3 py-1 bg-[#111111] text-white text-xs font-semibold rounded-sm tracking-wider uppercase mb-2">
                        {item.year}
                      </span>
                      <h3 className="font-serif-heading text-xl font-bold text-[#111111] mb-2">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="text-sm text-[#555555] leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Central Node Badge */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-[#B08D57] flex items-center justify-center text-[#B08D57] shadow-sm z-10">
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
