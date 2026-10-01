"use client";

import React from "react";
import { siteConfig, WhyChooseItem } from "@/src/data/siteConfig";
import { Lock, Award, Clock, Gavel, Check } from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ElementType> = {
  Lock,
  Award,
  Clock,
  Gavel,
};

export const WhyChooseMe: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF8F5] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold">
            The Chambers Standard
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] mt-3 mb-4">
            Why Choose Adv. Rajesh Kumar Sharma
          </h2>
          <p className="text-base text-[#555555]">
            Providing principled counsel with uncompromising dedication to client interests and courtroom precision.
          </p>
          <div className="w-16 h-0.5 bg-[#B08D57] mx-auto mt-6" />
        </div>

        {/* 4 Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteConfig.whyChooseMe.map((item: WhyChooseItem, index: number) => {
            const Icon = iconMap[item.iconName] || Award;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-sm border border-[#E8E2D9] shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-sm bg-[#FAF8F5] border border-[#E8E2D9] flex items-center justify-center text-[#B08D57] mb-6">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-serif-heading text-xl font-bold text-[#111111] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#555555] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8E2D9]/60 flex items-center gap-2 text-xs font-semibold text-[#B08D57] uppercase tracking-wider">
                  <Check className="w-3.5 h-3.5" />
                  <span>Chambers Guarantee</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
