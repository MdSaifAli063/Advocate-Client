"use client";

import React from "react";
import { siteConfig, PracticeArea } from "@/src/data/siteConfig";
import {
  ShieldAlert,
  Scale,
  HeartHandshake,
  Building2,
  Briefcase,
  UserCheck,
  FileCheck,
  FileText,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ElementType> = {
  ShieldAlert,
  Scale,
  HeartHandshake,
  Building2,
  Briefcase,
  UserCheck,
  FileCheck,
  FileText,
};

export const PracticeAreas: React.FC = () => {
  return (
    <section id="practice-areas" className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold">
            Areas of Practice
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] mt-3 mb-4">
            Focused Legal Services Across Key Domains
          </h2>
          <p className="text-base text-[#555555] font-sans">
            Comprehensive legal counsel tailored to constitutional statutes, state enactments, and procedural court jurisprudence.
          </p>
          <div className="w-16 h-0.5 bg-[#B08D57] mx-auto mt-6" />
        </div>

        {/* 8 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.practiceAreas.map((area: PracticeArea, index: number) => {
            const IconComponent = iconMap[area.iconName] || Scale;

            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative bg-[#FAF8F5] p-7 rounded-sm border border-[#E8E2D9] hover:border-[#B08D57] transition-all duration-300 flex flex-col justify-between hover:shadow-elevated"
              >
                <div>
                  {/* Icon & Index badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-sm bg-white border border-[#E8E2D9] flex items-center justify-center text-[#B08D57] group-hover:bg-[#111111] group-hover:text-white group-hover:border-[#111111] transition-colors duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-serif font-bold text-[#B08D57]/60 group-hover:text-[#B08D57] transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif-heading text-xl font-bold text-[#111111] group-hover:text-[#B08D57] transition-colors duration-200 mb-3">
                    {area.title}
                  </h3>

                  {/* 2-line Description */}
                  <p className="text-sm text-[#555555] leading-relaxed mb-6">
                    {area.description}
                  </p>
                </div>

                {/* Card Action Link */}
                <div className="pt-4 border-t border-[#E8E2D9]/70 flex items-center justify-between">
                  <a
                    href="#contact-form"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#111111] group-hover:text-[#B08D57] transition-colors"
                  >
                    <span>Consult on this</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
