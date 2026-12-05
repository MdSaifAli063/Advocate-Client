"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig, SampleEnquiry } from "@/src/data/siteConfig";
import {
  findEnquiryWithFallback,
  subscribeToEnquiry,
} from "@/src/lib/chambersData";
import {
  Globe,
  UserCheck,
  Briefcase,
  Send,
  CalendarClock,
  SearchCheck,
  BookOpen,
  HelpCircle,
  MessageSquare,
  Check,
  Search,
  Clock,
} from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ElementType> = {
  Globe,
  UserCheck,
  Briefcase,
  Send,
  CalendarClock,
  SearchCheck,
  BookOpen,
  HelpCircle,
  MessageSquare,
};

export const DigitalPracticeShowcase: React.FC = () => {
  const [searchRef, setSearchRef] = useState<string>("");
  const [trackedResult, setTrackedResult] = useState<SampleEnquiry | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  const trackedRefId = trackedResult?.refId || null;
  useEffect(() => {
    if (!trackedRefId) return;
    const unsubscribe = subscribeToEnquiry(trackedRefId, (liveMatch) => {
      if (liveMatch) {
        setTrackedResult(liveMatch);
      }
    });
    return () => {
      unsubscribe();
    };
  }, [trackedRefId]);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError(null);

    const query = searchRef.trim().toUpperCase();
    if (!query) {
      setSearchError("Please enter a valid Reference ID.");
      return;
    }

    setIsSearching(true);
    try {
      const found = await findEnquiryWithFallback(query);

      if (found) {
        setTrackedResult(found);
      } else {
        setSearchError(
          `No active record found for "${searchRef}". Please verify your Reference ID or contact RCM LAW CHAMBERS.`
        );
        setTrackedResult(null);
      }
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <section id="digital-practice" className="py-14 sm:py-20 lg:py-28 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Banner / Headline from the specifications */}
        <div className="bg-neutral-950 text-white rounded-lg p-5 sm:p-10 lg:p-16 border border-[#B08D57]/40 shadow-xl mb-16 relative overflow-hidden">
          {/* Subtle geometric grid background */}
          <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

          <div className="max-w-4xl relative z-10">
            <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold block mb-4">
              Digital Law Practice Platform
            </span>

            <h2 className="font-serif-heading text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-tight break-words">
              Clients are searching online. Is your legal practice ready to be found?
            </h2>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl mb-8">
              We build professional digital platforms for independent lawyers, attorneys, and law firms who want to establish credibility, showcase their expertise, and make it easier for potential clients to connect with them.
            </p>

            <div className="flex flex-wrap gap-4 pt-4 border-t border-neutral-800 text-xs sm:text-sm text-neutral-400">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-white" />
                <span>Statutory BCI Rule Compliance</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-white" />
                <span>End-to-End Client Confidentiality</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-white" />
                <span>Real-Time Case Progress Tracking</span>
              </div>
            </div>
          </div>
        </div>

        {/* 9 Pillars Checklist Grid */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-widest text-neutral-500 font-semibold">
              Complete Capabilities
            </span>
            <h3 className="font-serif-heading text-3xl sm:text-4xl font-bold text-neutral-900 mt-2 mb-3">
              Your Digital Law Practice Includes:
            </h3>
            <p className="text-sm sm:text-base text-neutral-600">
              Nine integrated capabilities engineered specifically for professional legal advocacy and client management.
            </p>
            <div className="w-16 h-0.5 bg-[#B08D57] mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.platformPillars.map((pillar, idx) => {
              const IconComp = iconMap[pillar.iconName] || Globe;

              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="bg-neutral-50 border border-neutral-200 rounded-md p-6 hover:border-[#B08D57] hover:bg-white hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded bg-black border border-[#B08D57]/40 text-white flex items-center justify-center group-hover:scale-105 group-hover:border-[#B08D57] transition-all">
                        <IconComp className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600 bg-neutral-200 px-2.5 py-0.5 rounded">
                        {pillar.badge}
                      </span>
                    </div>

                    <div className="flex items-start gap-2 mb-2">
                      <span className="font-bold text-[#B08D57] text-base shrink-0">✓</span>
                      <h4 className="font-serif-heading text-lg font-bold text-neutral-900 group-hover:text-black transition-colors">
                        {pillar.title}
                      </h4>
                    </div>

                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed pl-5">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pl-5 pt-4 mt-4 border-t border-neutral-200 flex items-center justify-between text-[11px] font-semibold text-neutral-700 uppercase tracking-wider">
                    {pillar.id === "articles" ? (
                      <Link
                        href="/articles"
                        className="inline-flex items-center gap-1 text-[#B08D57] hover:underline normal-case font-bold"
                      >
                        Browse All Articles & Guides →
                      </Link>
                    ) : pillar.id === "tracking" ? (
                      <Link
                        href="/track-enquiry"
                        className="inline-flex items-center gap-1 text-[#B08D57] hover:underline normal-case font-bold"
                      >
                        Launch Tracking Portal →
                      </Link>
                    ) : (
                      <span>{siteConfig.firmName}</span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Live Interactive Enquiry Tracking & Follow-ups Tool */}
        <div id="track-enquiry" className="scroll-mt-24">
          <div id="enquiry-tracking" className="bg-neutral-900 text-white rounded-lg p-5 sm:p-8 lg:p-12 border border-[#B08D57]/40 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left info */}
            <div className="lg:col-span-5">
              <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold block mb-2">
                Live Tool
              </span>
              <h3 className="font-serif-heading text-2xl sm:text-3xl font-bold text-white mb-3">
                Enquiry Tracking & Follow-ups
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                Existing clients and prospective consultation applicants can track their case review status, listing dates, and document vetting in real time.
              </p>

              <div className="text-xs text-neutral-400 space-y-2 mb-6 bg-neutral-950/70 p-4 rounded border border-neutral-800">
                <span className="text-neutral-200 font-semibold block">
                  Confidential Chamber Docket Lookup
                </span>
                <p className="leading-relaxed">
                  Use the exact Reference ID issued by RCM LAW CHAMBERS after your consultation or filing.
                </p>
                <Link
                  href="/track-enquiry"
                  className="inline-flex items-center gap-1.5 text-[#B08D57] hover:underline font-semibold pt-1"
                >
                  <span>Open Dedicated Tracking Portal →</span>
                </Link>
              </div>
            </div>

            {/* Right Search & Live Status */}
            <div className="lg:col-span-7">
              <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={searchRef}
                    onChange={(e) => setSearchRef(e.target.value)}
                    placeholder="Enter your Reference ID"
                    className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSearching}
                  className="px-6 py-3 bg-white text-black font-semibold text-xs uppercase tracking-wider rounded hover:bg-neutral-200 disabled:bg-neutral-400 transition-colors shrink-0 flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  <span>{isSearching ? "Checking..." : "Check Status"}</span>
                </button>
              </form>

              {searchError && (
                <div className="p-3 bg-red-950/40 border border-red-800/60 rounded text-xs text-red-300 mb-6">
                  {searchError}
                </div>
              )}

              {/* Status Display Card */}
              {trackedResult && (
                <div className="bg-neutral-950 border border-neutral-700 rounded-md p-4 sm:p-6 animate-fadeIn">
                  <div className="flex flex-wrap items-center justify-between pb-4 mb-4 border-b border-neutral-800 gap-2">
                    <div>
                      <span className="text-xs text-neutral-500 uppercase tracking-wider block">
                        Reference File
                      </span>
                      <span className="font-mono text-base font-bold text-white">
                        {trackedResult.refId}
                      </span>
                    </div>

                    <span className="px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider bg-white text-black">
                      {trackedResult.statusBadge}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mb-4">
                    <div>
                      <span className="text-neutral-500 block mb-0.5">Applicant / Party:</span>
                      <span className="font-medium text-neutral-200 text-sm">
                        {trackedResult.clientName}
                      </span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block mb-0.5">Subject Matter:</span>
                      <span className="font-medium text-neutral-200 text-sm">
                        {trackedResult.matter}
                      </span>
                    </div>
                  </div>

                  <div className="bg-neutral-900 p-3.5 rounded border border-neutral-800 mb-4">
                    <span className="text-[11px] uppercase tracking-wider text-neutral-400 block mb-1">
                      Current Procedural Stage:
                    </span>
                    <p className="text-sm font-semibold text-white">
                      {trackedResult.stage}
                    </p>
                  </div>

                  <div className="flex items-start gap-2 text-xs text-neutral-400">
                    <Clock className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                    <span><strong>Latest Update ({trackedResult.date}):</strong> {trackedResult.lastUpdate}</span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-neutral-800 flex justify-end">
                    <Link
                      href={`/track-enquiry?ref=${trackedResult.refId}`}
                      className="inline-flex items-center gap-1.5 text-xs text-[#B08D57] hover:underline font-semibold"
                    >
                      <span>Open Complete Case Docket & Procedural Pipeline →</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};
