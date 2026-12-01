"use client";

import React from "react";
import { siteConfig } from "@/src/data/siteConfig";
import { GraduationCap, Landmark, Languages, BookOpen, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-14 sm:py-20 lg:py-28 bg-[#F9FAFB] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">
            About Counsel
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mt-2 mb-4">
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
            className="lg:col-span-7 bg-white p-6 sm:p-10 rounded border border-neutral-200 border-t-2 border-t-[#B08D57] shadow-sm"
          >
            <h3 className="font-serif-heading text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded bg-neutral-100 border border-[#B08D57]/40 flex items-center justify-center text-[#B08D57]">
                <BookOpen className="w-4 h-4" />
              </span>
              Professional Profile
            </h3>

            <p className="text-base sm:text-lg text-neutral-800 leading-relaxed mb-6 font-sans">
              {siteConfig.shortBio}
            </p>

            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-8">
              With 6–7 years of intensive courtroom advocacy, statutory research, and thorough drafting at <strong>{siteConfig.firmName}</strong>, {siteConfig.name} handles all types of cases—including Civil, Criminal, Cheque (138 NI Act), Consumer, Commercial, Administrative, Labour, Family &amp; Matrimonial, Cyber Crime, MVC, Banking, GST &amp; Income Tax matters, as well as comprehensive Legal Opinions and Document Verification before Trial Courts, all Tribunals, KAT, and the High Court.
            </p>

            {/* Key Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-neutral-200">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-neutral-900">Careful Case Preparation</h4>
                  <p className="text-xs text-neutral-500 mt-0.5">Every fact and precedent vetted prior to hearings.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-neutral-900">Transparent Strategy</h4>
                  <p className="text-xs text-neutral-500 mt-0.5">Honest probabilities shared with no false assurances.</p>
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
              className="bg-white p-6 rounded border border-neutral-200 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded bg-neutral-100 border border-[#B08D57]/40 flex items-center justify-center text-[#B08D57]">
                  <Landmark className="w-4 h-4" />
                </div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-neutral-900">
                  Courts of Practice & Enrollment
                </h4>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-neutral-100 text-sm gap-2">
                  <span className="text-neutral-500 shrink-0">Law Firm</span>
                  <span className="font-semibold text-neutral-900 text-right">{siteConfig.firmName}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-neutral-100 text-sm gap-2">
                  <span className="text-neutral-500 shrink-0">Qualification</span>
                  <span className="font-semibold text-neutral-900 text-right">{siteConfig.qualification} &bull; Advocate High Court</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-neutral-100 text-sm gap-2">
                  <span className="text-neutral-500 shrink-0">Experience</span>
                  <span className="font-semibold text-neutral-900 text-right">{siteConfig.experienceYears} Years</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-neutral-100 text-sm gap-2">
                  <span className="text-neutral-500 shrink-0">Bar Council</span>
                  <span className="font-semibold text-neutral-900 text-right">{siteConfig.enrollmentNo}</span>
                </div>
                <div className="flex justify-between items-start py-2 text-sm gap-2">
                  <span className="text-neutral-500 shrink-0">Courts &amp; Forums</span>
                  <span className="font-semibold text-neutral-900 text-right">
                    All Trial Courts, All Tribunals, KAT &amp; High Court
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
              className="bg-white p-6 rounded border border-neutral-200 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded bg-neutral-100 border border-[#B08D57]/40 flex items-center justify-center text-[#B08D57]">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-neutral-900">
                  Education & Qualifications
                </h4>
              </div>

              <div className="space-y-3">
                {siteConfig.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="py-2 border-b last:border-b-0 border-neutral-100 text-sm flex justify-between items-baseline gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-neutral-900">{edu.degree}</p>
                      <p className="text-xs text-neutral-500">{edu.institution}</p>
                    </div>
                    <span className="text-xs font-mono font-medium text-neutral-800 bg-neutral-100 px-2 py-0.5 rounded border border-neutral-200 shrink-0 whitespace-nowrap">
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
              className="bg-white p-6 rounded border border-neutral-200 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded bg-neutral-100 border border-[#B08D57]/40 flex items-center justify-center text-[#B08D57]">
                  <Languages className="w-4 h-4" />
                </div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-neutral-900">
                  Languages Spoken
                </h4>
              </div>
              <p className="text-xs text-neutral-500 mb-3">
                Comfortable consulting and drafting in:
              </p>
              <div className="flex flex-wrap gap-2">
                {siteConfig.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1 bg-neutral-100 border border-neutral-300 text-neutral-900 text-xs font-semibold rounded tracking-wide"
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
