"use client";

import React from "react";
import Link from "next/link";
import { siteConfig, PracticeArea, CourtForum } from "@/src/data/siteConfig";
import {
  ShieldAlert,
  Scale,
  HeartHandshake,
  Building2,
  Briefcase,
  UserCheck,
  FileCheck,
  FileText,
  Landmark,
  Users,
  Laptop,
  Car,
  BookOpen,
  SearchCheck,
  Receipt,
  Gavel,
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
  Landmark,
  Users,
  Laptop,
  Car,
  BookOpen,
  SearchCheck,
  Receipt,
  Gavel,
};

export const PracticeAreas: React.FC = () => {
  return (
    <section id="practice-areas" className="py-14 sm:py-20 lg:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold">
            {siteConfig.firmName} &bull; Areas of Practice
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mt-2 mb-4">
            Specialist Legal Services Across All Domains
          </h2>
          <p className="text-base text-neutral-600 font-sans">
            Comprehensive litigation, tribunal advocacy, GST &amp; Income Tax matters, Legal Opinions, and Document Verification across Trial Courts, all Tribunals, KAT, and the High Court.
          </p>
          <div className="w-16 h-0.5 bg-[#B08D57] mx-auto mt-6" />
        </div>

        {/* 16 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {siteConfig.practiceAreas.map((area: PracticeArea, index: number) => {
            const IconComponent = iconMap[area.iconName] || Scale;
            const numPrefix = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;

            return (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
                className="group relative bg-neutral-50 p-5 sm:p-6 rounded border border-neutral-200 hover:border-[#B08D57] hover:bg-white transition-all duration-300 flex flex-col justify-between hover:shadow-lg"
              >
                <div>
                  {/* Icon & Index badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded bg-white border border-neutral-300 flex items-center justify-center text-black group-hover:bg-black group-hover:text-white group-hover:border-[#B08D57] transition-colors duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-neutral-400 group-hover:text-[#B08D57] transition-colors">
                      {numPrefix}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif-heading text-xl font-bold text-neutral-900 group-hover:text-black transition-colors duration-200 mb-2.5">
                    {area.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                    {area.description}
                  </p>
                </div>

                {/* Card Action Link */}
                <div className="pt-4 border-t border-neutral-200 flex items-center justify-between">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-black hover:text-[#B08D57] transition-colors"
                  >
                    <span>Consult on this</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Courts & Forums of Appearance Banner */}
        <div className="mt-12 sm:mt-16 bg-neutral-950 text-white rounded-lg p-5 sm:p-10 border border-[#B08D57]/40 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-6 sm:mb-8 border-b border-neutral-800">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold block mb-2">
                Forums &amp; Jurisdictions Covered
              </span>
              <h3 className="font-serif-heading text-xl sm:text-3xl font-bold text-white">
                All Types of Cases Across Trial Courts, Tribunals, KAT &amp; High Court
              </h3>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C5A880] hover:text-white transition-colors shrink-0"
            >
              <span>Schedule Appearance Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {siteConfig.courtsOfPractice.map((forum: CourtForum) => (
              <div
                key={forum.title}
                className="bg-neutral-900/90 border border-neutral-800 hover:border-[#B08D57]/60 rounded p-5 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Landmark className="w-4 h-4 text-[#B08D57] shrink-0" />
                  <h4 className="font-serif-heading text-lg font-bold text-white">
                    {forum.title}
                  </h4>
                </div>
                <p className="text-[11px] uppercase tracking-wider text-[#C5A880] font-semibold mb-2">
                  {forum.subtitle}
                </p>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {forum.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
