"use client";

import React from "react";
import { siteConfig } from "@/src/data/siteConfig";
import { GraduationCap, Landmark, Languages, Award, BookOpen, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FAF8F5] border-b border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold">
            About Counsel
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111111] mt-3 mb-4">
            Committed to Legal Integrity & Diligent Advocacy
          </h2>
          <div className="w-16 h-0.5 bg-[#B08D57] mx-auto" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-sm border border-[#E8E2D9] shadow-soft"
          >
            <h3 className="font-serif-heading text-2xl font-bold text-[#111111] mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#F6F2EA] flex items-center justify-center text-[#B08D57]">
                <BookOpen className="w-4 h-4" />
              </span>
              Professional Profile
            </h3>

            <p className="text-base sm:text-lg text-[#333333] leading-relaxed mb-6 font-sans">
              {siteConfig.shortBio}
            </p>

            <p className="text-sm sm:text-base text-[#555555] leading-relaxed mb-8">
              With a practice founded on rigorous statutory research, thorough factual cross-examination, and meticulous courtroom drafting, Adv. Sharma advocates for individuals, families, and businesses before trial tribunals and the constitutional appellate bench.
            </p>

            {/* Key Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#E8E2D9]">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#B08D57] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">Careful Case Preparation</h4>
                  <p className="text-xs text-[#6B7280] mt-0.5">Every fact and precedent vetted prior to hearings.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#B08D57] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-[#111111]">Transparent Strategy</h4>
                  <p className="text-xs text-[#6B7280] mt-0.5">Honest probabilities shared with no false assurances.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Credentials & Specifications */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {/* Enrollment & Jurisdiction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-6 rounded-sm border border-[#E8E2D9] shadow-soft"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-[#F6F2EA] flex items-center justify-center text-[#B08D57]">
                  <Landmark className="w-4 h-4" />
                </div>
                <h4 className="text-sm uppercase tracking-wider font-semibold text-[#111111]">
                  Courts of Practice & Enrollment
                </h4>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-[#E8E2D9]/60 text-sm">
                  <span className="text-[#6B7280]">Bar Enrollment</span>
                  <span className="font-semibold text-[#111111]">{siteConfig.enrollmentNo}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[#E8E2D9]/60 text-sm">
                  <span className="text-[#6B7280]">State Bar Council</span>
                  <span className="font-semibold text-[#111111]">Karnataka Bar Council</span>
                </div>
                <div className="flex justify-between items-center py-2 text-sm">
                  <span className="text-[#6B7280]">Primary Jurisdiction</span>
                  <span className="font-semibold text-[#111111] text-right">
                    High Court of Karnataka & Bengaluru District Courts
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Academic Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-6 rounded-sm border border-[#E8E2D9] shadow-soft"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-[#F6F2EA] flex items-center justify-center text-[#B08D57]">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h4 className="text-sm uppercase tracking-wider font-semibold text-[#111111]">
                  Education & Qualifications
                </h4>
              </div>

              <div className="space-y-3">
                {siteConfig.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="py-2 border-b last:border-b-0 border-[#E8E2D9]/60 text-sm flex justify-between items-baseline"
                  >
                    <div>
                      <p className="font-semibold text-[#111111]">{edu.degree}</p>
                      <p className="text-xs text-[#6B7280]">{edu.institution}</p>
                    </div>
                    <span className="text-xs font-medium text-[#B08D57] bg-[#F6F2EA] px-2 py-0.5 rounded-sm">
                      {edu.year}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages Spoken */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white p-6 rounded-sm border border-[#E8E2D9] shadow-soft"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-[#F6F2EA] flex items-center justify-center text-[#B08D57]">
                  <Languages className="w-4 h-4" />
                </div>
                <h4 className="text-sm uppercase tracking-wider font-semibold text-[#111111]">
                  Languages Spoken
                </h4>
              </div>
              <p className="text-xs text-[#6B7280] mb-3">
                Comfortable consulting and drafting in:
              </p>
              <div className="flex flex-wrap gap-2">
                {siteConfig.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 bg-[#FAF8F5] border border-[#E8E2D9] text-[#111111] text-xs font-semibold rounded-sm tracking-wide"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
