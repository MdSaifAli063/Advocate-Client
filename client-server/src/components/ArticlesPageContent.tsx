"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { siteConfig, LegalArticle } from "@/src/data/siteConfig";
import { subscribeToPublishedArticles } from "@/src/lib/chambersData";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";
import {
  BookOpen,
  Clock,
  Calendar,
  ArrowRight,
  X,
  CheckCircle2,
  FileText,
  Search,
  MessageSquare,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const ArticlesPageContent: React.FC = () => {
  const [articles, setArticles] = useState<LegalArticle[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeArticle, setActiveArticle] = useState<LegalArticle | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToPublishedArticles(
      (loaded) => {
        setArticles(loaded);
        setIsLoading(false);
      },
      () => {
        setIsLoading(false);
      }
    );
    return () => {
      unsubscribe();
    };
  }, []);

  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.summary.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.keyPoints.some((pt) => pt.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [articles, selectedCategory, searchQuery]);

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsApp}?text=${encodeURIComponent(
    `Hello ${siteConfig.name} (${siteConfig.firmName}), I read your legal articles and would like to request a consultation.`
  )}`;

  return (
    <div className="relative min-h-screen flex flex-col bg-white overflow-x-hidden">
      {/* 1. Global Navigation Bar */}
      <Navbar />

      <main className="flex-1 pt-20 pb-20">
        {/* 2. Hero Header for Articles */}
        <section className="relative py-10 sm:py-14 lg:py-16 bg-white border-b border-neutral-200 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:24px_24px]" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h1 className="font-serif-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-neutral-950 tracking-tight leading-[1.15] mb-6 break-words">
              Legal Articles, Case Briefings & Practice Insights
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-3xl mx-auto mb-8 font-sans">
              Authoritative statutory analysis, court procedural walkthroughs, and practical legal guides authored by {siteConfig.name} of {siteConfig.firmName} covering Trial Courts, Tribunals, KAT, and High Court practice.
            </p>

            <div className="w-20 h-0.5 bg-[#B08D57] mx-auto mb-10" />

            {/* Search Input Bar */}
            <div className="max-w-2xl mx-auto relative mb-8">
              <div className="relative flex items-center">
                <Search className="w-5 h-5 text-neutral-400 absolute left-4 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles (e.g. 138 NI Act, GST, Cyber Crime, KAT, Document Verification)..."
                  className="w-full pl-12 pr-10 py-3.5 bg-neutral-50 border border-neutral-300 rounded-md text-sm text-neutral-900 placeholder-neutral-500 focus:outline-none focus:border-black focus:bg-white transition-colors shadow-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3.5 p-1 text-neutral-400 hover:text-black rounded"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                const count =
                  cat === "All"
                    ? articles.length
                    : articles.filter((a) => a.category === cat).length;

                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 sm:gap-2 ${
                      isSelected
                        ? "bg-black text-white border border-[#B08D57] shadow-sm"
                        : "bg-white text-neutral-700 border border-neutral-300 hover:border-[#B08D57] hover:text-black"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                        isSelected
                          ? "bg-[#B08D57] text-black font-bold"
                          : "bg-neutral-100 text-neutral-600"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Main Articles Grid Section */}
        <section className="py-16 lg:py-20 bg-[#F9FAFB] border-b border-neutral-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Results Counter */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-6 mb-8 border-b border-neutral-200">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Showing {filteredArticles.length} of {articles.length} Publications
              </span>
              {(selectedCategory !== "All" || searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="text-xs text-[#B08D57] hover:underline font-semibold"
                >
                  Reset Filters
                </button>
              )}
            </div>

            {isLoading ? (
              <div className="bg-white rounded-md border border-neutral-200 p-10 text-center max-w-xl mx-auto">
                <div className="w-8 h-8 border-2 border-[#B08D57] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-sm text-neutral-600">Loading published legal briefings...</p>
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="bg-white rounded-md border border-neutral-200 p-6 sm:p-12 text-center max-w-xl mx-auto">
                <BookOpen className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                <h3 className="font-serif-heading text-2xl font-bold text-neutral-900 mb-2">
                  {articles.length === 0 ? "No Legal Articles Published Yet" : "No Articles Found"}
                </h3>
                <p className="text-sm text-neutral-600 mb-6">
                  {articles.length === 0
                    ? "New legal briefings and statutory analyses published by RCM LAW CHAMBERS will appear here in real time."
                    : `We could not find any legal publications matching "${searchQuery}" in ${selectedCategory}.`}
                </p>
                {articles.length > 0 && (
                  <button
                    onClick={() => {
                      setSelectedCategory("All");
                      setSearchQuery("");
                    }}
                    className="px-5 py-2.5 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded border border-[#B08D57] hover:bg-neutral-900 transition-colors"
                  >
                    View All Publications
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredArticles.map((article, idx) => (
                  <motion.article
                    key={article.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="bg-white rounded-md border border-neutral-200 p-5 sm:p-7 flex flex-col justify-between hover:border-[#B08D57] hover:shadow-xl transition-all duration-300 group border-t-2 border-t-[#B08D57]"
                  >
                    <div>
                      {article.imageUrl && (
                        <div className="w-full h-44 sm:h-48 rounded overflow-hidden border border-neutral-200 mb-5 bg-neutral-100">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={article.imageUrl}
                            alt={article.title}
                            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                          />
                        </div>
                      )}
                      {/* Meta details row */}
                      <div className="flex flex-wrap items-center justify-between text-xs text-neutral-500 mb-4 gap-2">
                        <span className="px-2.5 py-1 rounded bg-neutral-100 text-neutral-800 font-semibold border border-[#B08D57]/30 text-[11px]">
                          {article.category}
                        </span>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-neutral-400" />
                            {article.readTime}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                            {article.date}
                          </span>
                        </div>
                      </div>

                      {/* Title */}
                      <h2 className="font-serif-heading text-xl font-bold text-neutral-950 group-hover:text-black transition-colors mb-3 leading-snug">
                        {article.title}
                      </h2>

                      {/* Summary */}
                      <p className="text-sm text-neutral-600 leading-relaxed mb-6">
                        {article.summary}
                      </p>

                      {/* Key Principles Checklist */}
                      <div className="space-y-2 mb-6 pt-4 border-t border-neutral-100">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-900 block mb-2">
                          Key Legal Highlights:
                        </span>
                        {article.keyPoints.slice(0, 3).map((pt, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-neutral-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#B08D57] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-2">
                      <button
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-black group-hover:text-[#B08D57] transition-colors"
                      >
                        <span>Read Full Briefing</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </button>
                      <span className="text-[11px] text-neutral-400 font-medium">{siteConfig.shortName}</span>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 4. Consultation Call to Action Banner */}
        <section className="py-16 bg-neutral-950 text-white border-b border-neutral-800 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold block mb-3">
              Confidential Advocate Representation
            </span>

            <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold text-white mb-4">
              Need Specific Legal Evaluation for Your Matter?
            </h2>

            <p className="text-base text-neutral-300 max-w-2xl mx-auto mb-8 leading-relaxed">
              Legal publications provide educational guidance under Bar Council of India norms. For tailored strategic litigation or tribunal advocacy, schedule a consultation with our chambers.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-black hover:bg-neutral-900 border border-[#B08D57] transition-all rounded shadow-md"
              >
                Book Chamber Appointment
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-neutral-200 bg-neutral-900 border border-neutral-700 hover:border-white transition-all rounded shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>WhatsApp Chambers</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 5. Article Detail Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-md border border-[#B08D57]/50 max-w-2xl w-full max-h-[85vh] overflow-y-auto p-4 sm:p-8 shadow-2xl relative"
            >
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full text-neutral-500 hover:text-black hover:bg-neutral-100 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {activeArticle.imageUrl && (
                <div className="w-full max-h-72 rounded-md overflow-hidden border border-neutral-200 mb-5 bg-neutral-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeArticle.imageUrl}
                    alt={activeArticle.title}
                    className="w-full h-full max-h-72 object-cover"
                  />
                </div>
              )}

              <div className="inline-block px-2.5 py-1 rounded bg-neutral-100 text-neutral-800 text-xs font-semibold border border-[#B08D57]/40 mb-3">
                {activeArticle.category}
              </div>

              <h3 className="font-serif-heading text-2xl sm:text-3xl font-bold text-neutral-950 mb-4 pr-8 leading-snug">
                {activeArticle.title}
              </h3>

              <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500 pb-4 mb-6 border-b border-neutral-200">
                <span className="font-semibold text-neutral-900">{siteConfig.name}</span>
                <span>•</span>
                <span>{siteConfig.firmName}</span>
                <span>•</span>
                <span>{activeArticle.date}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
                <p className="font-medium text-neutral-900 text-base leading-relaxed">
                  {activeArticle.summary}
                </p>

                <div className="bg-neutral-50 p-5 rounded-md border border-neutral-200 my-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-3.5 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#B08D57]" />
                    Essential Legal Checklist & Practice Points:
                  </h4>
                  <ul className="space-y-2.5">
                    {activeArticle.keyPoints.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-neutral-800 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#B08D57] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-neutral-100 rounded border border-neutral-200 text-xs text-neutral-600 space-y-1">
                  <p className="font-semibold text-neutral-800">Bar Council Compliance Notice:</p>
                  <p>
                    This briefing is published purely for informational, research, and educational purposes under the guidelines of the Bar Council of India. It does not constitute legal solicitation or formal attorney-client counsel.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-neutral-200 flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  onClick={() => setActiveArticle(null)}
                  className="px-5 py-2.5 rounded text-xs font-semibold uppercase tracking-wider bg-neutral-100 text-neutral-800 hover:bg-neutral-200 transition-colors"
                >
                  Close Briefing
                </button>
                <Link
                  href="/contact"
                  onClick={() => setActiveArticle(null)}
                  className="px-5 py-2.5 rounded text-xs font-semibold uppercase tracking-wider bg-black text-white hover:bg-neutral-900 border border-[#B08D57] transition-colors text-center shadow-sm"
                >
                  Consult on this Matter
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. Global Footer */}
      <Footer />

      {/* 7. Persistent WhatsApp Contact Action */}
      <WhatsAppButton />
    </div>
  );
};
