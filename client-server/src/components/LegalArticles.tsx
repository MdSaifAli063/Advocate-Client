"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteConfig, LegalArticle } from "@/src/data/siteConfig";
import { Clock, Calendar, ArrowRight, X, CheckCircle2, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const LegalArticles: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeArticle, setActiveArticle] = useState<LegalArticle | null>(null);

  const categories = [
    "All",
    ...Array.from(new Set(siteConfig.articles.map((a) => a.category))),
  ];

  const filteredArticles =
    selectedCategory === "All"
      ? siteConfig.articles
      : siteConfig.articles.filter((a) => a.category === selectedCategory);

  return (
    <section id="articles" className="py-20 lg:py-28 bg-[#F9FAFB] border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">
            Legal Articles &amp; Blog Section
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mt-2 mb-4">
            Legal Insights & Procedural Guides
          </h2>
          <p className="text-base text-neutral-600">
            Authoritative analysis on landmark judgments, procedural timelines, and statutory rights written by counsel for public legal literacy.
          </p>
          <div className="w-16 h-0.5 bg-[#B08D57] mx-auto mt-6" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                selectedCategory === cat
                  ? "bg-black text-white border border-[#B08D57] shadow-sm"
                  : "bg-white text-neutral-700 border border-neutral-300 hover:border-[#B08D57] hover:text-black"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredArticles.map((article, idx) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white rounded-md border border-neutral-200 p-5 sm:p-8 flex flex-col justify-between hover:border-[#B08D57] hover:shadow-lg transition-all duration-300 group"
            >
              <div>
                {/* Meta details row */}
                <div className="flex flex-wrap items-center justify-between text-xs text-neutral-500 mb-4 gap-2">
                  <span className="px-2.5 py-1 rounded bg-neutral-100 text-neutral-800 font-medium border border-neutral-200">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-neutral-400" />
                      {article.readTime}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                      {article.date}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-serif-heading text-xl sm:text-2xl font-bold text-neutral-900 group-hover:text-neutral-700 transition-colors mb-3 leading-snug">
                  {article.title}
                </h3>

                {/* Summary */}
                <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                  {article.summary}
                </p>

                {/* Key Points Preview */}
                <div className="space-y-2 mb-6 pt-4 border-t border-neutral-100">
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-900 block mb-2">
                    Key Legal Principles:
                  </span>
                  {article.keyPoints.slice(0, 3).map((pt, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-neutral-900 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-black group-hover:underline underline-offset-4"
                >
                  <span>Read Full Briefing</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
                <span className="text-[11px] text-neutral-400">{siteConfig.firmName}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dedicated Articles Page Link */}
        <div className="mt-12 text-center">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-black hover:bg-neutral-900 text-white rounded font-semibold text-xs uppercase tracking-wider border border-[#B08D57] transition-all hover:scale-105 shadow-sm"
          >
            <span>Explore Complete Legal Articles Library ({siteConfig.articles.length} Briefings)</span>
            <ArrowRight className="w-4 h-4 text-[#B08D57]" />
          </Link>
        </div>
      </div>

      {/* Article Detail Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-md border border-neutral-300 max-w-2xl w-full max-h-[85vh] overflow-y-auto p-4 sm:p-8 shadow-2xl relative"
            >
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-neutral-500 hover:text-black hover:bg-neutral-100 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="inline-block px-2.5 py-1 rounded bg-neutral-100 text-neutral-800 text-xs font-medium border border-neutral-200 mb-3">
                {activeArticle.category}
              </div>

              <h3 className="font-serif-heading text-2xl sm:text-3xl font-bold text-neutral-900 mb-4 pr-8">
                {activeArticle.title}
              </h3>

              <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs text-neutral-500 pb-6 mb-6 border-b border-neutral-200">
                <span>By {siteConfig.name} &bull; {siteConfig.firmName}</span>
                <span>•</span>
                <span>{activeArticle.date}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
                <p className="font-medium text-neutral-900 text-base">
                  {activeArticle.summary}
                </p>
                <div className="bg-neutral-50 p-5 rounded-md border border-neutral-200 my-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-3 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-neutral-900" />
                    Essential Legal Checklist & Practice Points:
                  </h4>
                  <ul className="space-y-2.5">
                    {activeArticle.keyPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-neutral-700">
                        <CheckCircle2 className="w-4 h-4 text-black shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-neutral-500 italic pt-4 border-t border-neutral-200">
                  Disclaimer: This publication provides general informational guidance under Bar Council of India guidelines and does not constitute formal legal counsel. For specific case evaluation, consult counsel directly.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-neutral-200 flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  onClick={() => setActiveArticle(null)}
                  className="px-5 py-2.5 rounded text-xs font-semibold uppercase tracking-wider bg-neutral-100 text-neutral-800 hover:bg-neutral-200 transition-colors"
                >
                  Close
                </button>
                <Link
                  href="/contact"
                  onClick={() => setActiveArticle(null)}
                  className="px-5 py-2.5 rounded text-xs font-semibold uppercase tracking-wider bg-black text-white hover:bg-neutral-800 transition-colors text-center"
                >
                  Consult on this Matter
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
