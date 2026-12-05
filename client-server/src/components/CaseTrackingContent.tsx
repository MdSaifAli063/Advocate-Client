"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { siteConfig, SampleEnquiry } from "@/src/data/siteConfig";
import {
  findEnquiryWithFallback,
  subscribeToEnquiry,
} from "@/src/lib/chambersData";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";
import { toast } from "sonner";
import {
  Search,
  SearchCheck,
  CheckCircle2,
  Clock,
  Calendar,
  Building2,
  User,
  FileText,
  Copy,
  ShieldCheck,
  Printer,
  MessageSquare,
  ArrowRight,
  Scale,
  X,
  AlertCircle,
} from "lucide-react";

function CaseTrackingView() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get("ref") || "";

  const [searchRef, setSearchRef] = useState<string>(initialRef);
  const [trackedResult, setTrackedResult] = useState<SampleEnquiry | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);

  // Sync deep-linked ?ref= against live Firestore dockets on load
  useEffect(() => {
    const paramRef = searchParams.get("ref");
    if (!paramRef) return;
    let active = true;
    findEnquiryWithFallback(paramRef)
      .then((match) => {
        if (!active) return;
        if (match) {
          setSearchRef(match.refId);
          setTrackedResult(match);
          setSearchError(null);
        } else {
          setSearchRef(paramRef.trim().toUpperCase());
          setTrackedResult(null);
          setSearchError(
            `No active case docket found for "${paramRef}". Please verify your Chamber File Reference ID or contact RCM LAW CHAMBERS.`
          );
        }
      })
      .catch(() => {
        if (!active) return;
        setSearchError(
          `Unable to verify reference "${paramRef}" right now. Please try again shortly.`
        );
      });
    return () => {
      active = false;
    };
  }, [searchParams]);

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

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError(null);

    const query = searchRef.trim().toUpperCase();
    if (!query) {
      setSearchError("Please enter a valid Chamber File Reference ID (e.g. RCM-2026-001).");
      return;
    }

    setIsSearching(true);
    try {
      const match = await findEnquiryWithFallback(query);

      if (match) {
        setTrackedResult(match);
        toast.success("Case Docket Retrieved", {
          description: `Loaded file record for ${match.refId}`,
        });
      } else {
        setSearchError(
          `No active case docket found for "${searchRef}". Please verify your Chamber File Reference ID or contact RCM LAW CHAMBERS.`
        );
        setTrackedResult(null);
      }
    } finally {
      setIsSearching(false);
    }
  };

  const copyRefId = (id: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(id);
      setHasCopied(true);
      toast.success("Reference ID Copied", {
        description: `${id} copied to clipboard`,
      });
      setTimeout(() => setHasCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const whatsappInquiryUrl = trackedResult
    ? `https://wa.me/${siteConfig.contact.whatsApp}?text=${encodeURIComponent(
        `Hello ${siteConfig.name} (${siteConfig.firmName}), I am inquiring regarding Case Reference ${trackedResult.refId} (${trackedResult.clientName} - ${trackedResult.matter}). Please share procedural advice.`
      )}`
    : `https://wa.me/${siteConfig.contact.whatsApp}?text=${encodeURIComponent(
        `Hello ${siteConfig.name} (${siteConfig.firmName}), I would like to inquire about my case tracking reference.`
      )}`;

  const pipelineStages = [
    { num: 1, label: "Intake & Scrutiny" },
    { num: 2, label: "Document Verification" },
    { num: 3, label: "Notice / Pleadings" },
    { num: 4, label: "Court Listing & Process" },
    { num: 5, label: "Arguments & Order" },
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-white overflow-x-hidden">
      {/* 1. Global Navigation Bar */}
      <Navbar />

      <main className="flex-1 pt-20 pb-20">
        {/* 2. Hero Header for Tracking Portal */}
        <section className="relative py-10 sm:py-14 lg:py-16 bg-white border-b border-neutral-200 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:24px_24px]" />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h1 className="font-serif-heading text-3xl sm:text-5xl font-bold text-neutral-950 tracking-tight leading-[1.15] mb-4 break-words">
              Case Enquiry Tracking & Procedural Status
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto mb-8 font-sans">
              Enter your Chamber File Reference Number to inspect real-time procedural milestones, court listing dates, verified records, and statutory notice delivery status.
            </p>

            <div className="w-20 h-0.5 bg-[#B08D57] mx-auto mb-8" />

            {/* Prominent Search Form */}
            <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-6">
              <div className="flex flex-col sm:flex-row gap-2.5 p-1.5 bg-neutral-100 border border-neutral-300 rounded-lg shadow-sm focus-within:border-black transition-all">
                <div className="relative flex-1 flex items-center">
                  <Search className="w-5 h-5 text-neutral-400 absolute left-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={searchRef}
                    onChange={(e) => setSearchRef(e.target.value.toUpperCase())}
                    placeholder="Enter your Chamber File Reference ID (e.g. RCM-2026-001)"
                    className="w-full pl-11 pr-8 py-3 bg-white border border-neutral-200 rounded-md text-sm font-mono font-bold text-neutral-900 placeholder:font-sans placeholder:font-normal placeholder:text-neutral-500 focus:outline-none focus:border-black transition-colors"
                  />
                  {searchRef && (
                    <button
                      type="button"
                      onClick={() => setSearchRef("")}
                      className="absolute right-2.5 p-1 text-neutral-400 hover:text-black rounded"
                      aria-label="Clear input"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={isSearching}
                  className="px-6 py-3 bg-black hover:bg-neutral-900 disabled:bg-neutral-700 text-white font-semibold text-xs uppercase tracking-wider rounded-md border border-[#B08D57] transition-all flex items-center justify-center gap-2 shrink-0 shadow-sm"
                >
                  <SearchCheck className="w-4 h-4 text-[#B08D57]" />
                  <span>{isSearching ? "Searching..." : "Track Status"}</span>
                </button>
              </div>
            </form>

            {/* Error Message */}
            {searchError && (
              <div className="max-w-xl mx-auto mb-6 p-3.5 bg-red-50 border border-red-200 rounded-md text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{searchError}</span>
              </div>
            )}

            {!trackedResult && !searchError && (
              <p className="text-xs text-neutral-500 max-w-lg mx-auto">
                Case dockets are confidential and retrieved securely using the exact Reference ID issued by RCM LAW CHAMBERS.
              </p>
            )}
          </div>
        </section>

        {/* 3. Detailed Case File Inspection Section */}
        {trackedResult && (
          <section className="py-14 bg-[#F9FAFB] border-b border-neutral-200">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Outer Case Card with Gold Accent Top Border */}
              <div className="bg-white rounded-lg border border-neutral-200 border-t-4 border-t-[#B08D57] shadow-lg overflow-hidden">
                {/* Header Banner */}
                <div className="p-4 sm:p-8 bg-neutral-950 text-white flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1">
                      <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold">
                        Chamber Docket File
                      </span>
                      <span className="text-xs text-neutral-500">•</span>
                      <span className="text-xs text-neutral-400 font-medium">
                        Filed: {trackedResult.filingDate}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-mono text-xl sm:text-3xl font-bold tracking-tight text-white break-all">
                        {trackedResult.refId}
                      </h2>
                      <button
                        onClick={() => copyRefId(trackedResult.refId)}
                        className="p-1.5 rounded bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700 transition-colors"
                        title="Copy Reference ID"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      {hasCopied && (
                        <span className="text-[11px] text-[#B08D57] font-medium animate-fadeIn">
                          Copied!
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border ${
                        trackedResult.statusBadge === "Active"
                          ? "bg-emerald-950/80 text-emerald-300 border-emerald-700/60"
                          : trackedResult.statusBadge === "Completed"
                          ? "bg-neutral-800 text-white border-[#B08D57]"
                          : trackedResult.statusBadge === "Scheduled"
                          ? "bg-amber-950/80 text-amber-300 border-amber-700/60"
                          : "bg-blue-950/80 text-blue-300 border-blue-700/60"
                      }`}
                    >
                      ● {trackedResult.statusBadge} Status
                    </span>
                  </div>
                </div>

                {/* Case Particulars Grid */}
                <div className="p-4 sm:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 border-b border-neutral-200 bg-white">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-500 font-medium block mb-1 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-neutral-400" />
                      Applicant / Client Name
                    </span>
                    <p className="text-base font-bold text-neutral-900">
                      {trackedResult.clientName}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-500 font-medium block mb-1 flex items-center gap-1.5">
                      <Scale className="w-3.5 h-3.5 text-neutral-400" />
                      Category of Matter
                    </span>
                    <p className="text-base font-semibold text-neutral-900">
                      {trackedResult.category}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-500 font-medium block mb-1 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-neutral-400" />
                      Jurisdiction / Bench
                    </span>
                    <p className="text-sm font-semibold text-neutral-800">
                      {trackedResult.forum}
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <span className="text-xs uppercase tracking-wider text-neutral-500 font-medium block mb-1">
                      Legal Subject Matter / Relief Sought
                    </span>
                    <p className="text-sm font-medium text-neutral-700 leading-relaxed">
                      {trackedResult.matter}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#B08D57] font-semibold block mb-1 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#B08D57]" />
                      Next Hearing / Action Window
                    </span>
                    <p className="text-sm font-bold text-neutral-900 bg-neutral-100 p-2 rounded border border-neutral-200 inline-block">
                      {trackedResult.nextHearingDate || "Awaiting Registry Listing"}
                    </p>
                  </div>
                </div>

                {/* Multi-Stage Visual Pipeline Stepper */}
                <div className="p-4 sm:p-8 bg-neutral-50 border-b border-neutral-200">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-6 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#B08D57]" />
                    Procedural Progress Pipeline ({trackedResult.stageNumber} of{" "}
                    {trackedResult.totalStages} Stages Cleared)
                  </h3>

                  {/* Horizontal Stage Indicators */}
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                    {pipelineStages.map((stage) => {
                      const isPast = stage.num < trackedResult.stageNumber;
                      const isCurrent = stage.num === trackedResult.stageNumber;

                      return (
                        <div
                          key={stage.num}
                          className={`p-3 rounded border transition-all ${
                            isCurrent
                              ? "bg-black text-white border-[#B08D57] shadow-md"
                              : isPast
                              ? "bg-white text-neutral-900 border-neutral-300"
                              : "bg-neutral-100 text-neutral-400 border-neutral-200 opacity-60"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span
                              className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${
                                isCurrent
                                  ? "bg-[#B08D57] text-black"
                                  : isPast
                                  ? "bg-neutral-200 text-neutral-800"
                                  : "bg-neutral-200 text-neutral-500"
                              }`}
                            >
                              0{stage.num}
                            </span>
                            {isPast && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-black" />
                            )}
                            {isCurrent && (
                              <span className="w-2 h-2 rounded-full bg-[#B08D57] animate-pulse" />
                            )}
                          </div>
                          <p className="text-xs font-semibold leading-snug">
                            {stage.label}
                          </p>
                          <span className="text-[10px] block mt-1 opacity-70">
                            {isCurrent
                              ? "Current Stage"
                              : isPast
                              ? "Completed"
                              : "Pending"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Detailed Procedural Milestones Timeline */}
                <div className="p-4 sm:p-8 bg-white border-b border-neutral-200">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 mb-6 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#B08D57]" />
                    Chamber Procedural Log & Case Milestone Updates
                  </h3>

                  <div className="space-y-6 relative pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-neutral-200">
                    {trackedResult.milestones.map((m, i) => (
                      <div key={i} className="relative">
                        {/* Node circle */}
                        <div
                          className={`absolute -left-6 top-0.5 w-4 h-4 rounded-full border-2 ${
                            m.completed
                              ? "border-[#B08D57] bg-black"
                              : "border-neutral-300 bg-white"
                          }`}
                        />
                        <div className="bg-neutral-50 p-3.5 sm:p-4 rounded border border-neutral-200 break-words">
                          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                            <h4 className="text-sm font-bold text-neutral-900">
                              {m.title}
                            </h4>
                            <span className="text-xs font-mono text-neutral-500 bg-white px-2 py-0.5 rounded border border-neutral-200">
                              {m.date}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                            {m.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Verified Documents on Record */}
                <div className="p-4 sm:p-8 bg-neutral-50 border-b border-neutral-200">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-600 mb-3 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#B08D57]" />
                    Confidential Documents Verified on Chamber File:
                  </h3>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {trackedResult.documentsVerified.map((doc, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white border border-neutral-200 text-xs text-neutral-800 font-medium shadow-2xs"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B08D57]" />
                        <span>{doc}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Footer for this File */}
                <div className="p-4 sm:p-8 bg-white flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div className="flex items-center">
                    <button
                      onClick={handlePrint}
                      className="w-full sm:w-auto px-4 py-2.5 rounded text-xs font-semibold uppercase tracking-wider bg-neutral-100 hover:bg-neutral-200 text-neutral-800 border border-neutral-300 transition-colors flex items-center justify-center gap-2"
                    >
                      <Printer className="w-4 h-4 text-neutral-700" />
                      <span>Print Docket Summary</span>
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <a
                      href={whatsappInquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-5 py-2.5 rounded text-xs font-semibold uppercase tracking-wider bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-300 transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4 text-[#B08D57]" />
                      <span>Inquire via WhatsApp</span>
                    </a>

                    <Link
                      href="/#contact-form"
                      className="w-full sm:w-auto px-5 py-2.5 rounded text-xs font-semibold uppercase tracking-wider bg-black hover:bg-neutral-900 text-white border border-[#B08D57] transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <span>Schedule Chamber Discussion</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 4. Tracking FAQ & Help Section */}
        <section className="py-16 bg-white border-b border-neutral-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-widest text-neutral-500 font-semibold block mb-2">
                Frequently Asked Questions
              </span>
              <h2 className="font-serif-heading text-3xl font-bold text-neutral-900 mb-3">
                Understanding Your Case Tracking Reference
              </h2>
              <div className="w-16 h-0.5 bg-[#B08D57] mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="bg-neutral-50 p-6 rounded border border-neutral-200">
                <h3 className="font-serif-heading text-base font-bold text-neutral-900 mb-2">
                  How are Reference IDs issued?
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  A unique alphanumeric Reference ID (e.g. <code>RCM-2026-XXX</code>) is automatically generated whenever a formal intake request or chamber brief is submitted to {siteConfig.firmName}.
                </p>
              </div>

              <div className="bg-neutral-50 p-6 rounded border border-neutral-200">
                <h3 className="font-serif-heading text-base font-bold text-neutral-900 mb-2">
                  How often is court listing updated?
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  Our chamber clerks synchronize listing statuses daily against High Court, KAT, Tribunal, and Trial Court eCourts cause lists.
                </p>
              </div>

              <div className="bg-neutral-50 p-6 rounded border border-neutral-200">
                <h3 className="font-serif-heading text-base font-bold text-neutral-900 mb-2">
                  Is client confidentiality protected?
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  Yes. All substantive documents remain strictly confidential within {siteConfig.firmName}. The public tracking tool reflects procedural milestone updates only.
                </p>
              </div>

              <div className="bg-neutral-50 p-6 rounded border border-neutral-200">
                <h3 className="font-serif-heading text-base font-bold text-neutral-900 mb-2">
                  Need to discuss your case directly?
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  Active clients can call {siteConfig.firmName} directly at {siteConfig.contact.phone} or message via WhatsApp with their Reference ID.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Consultation Intake Banner */}
        <section className="py-14 bg-neutral-950 text-white relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B08D57] block mb-3">
              Prospective Clients & Inquiries
            </span>
            <h2 className="font-serif-heading text-3xl sm:text-4xl font-bold mb-4">
              Don&apos;t Have a Case Tracking Reference Yet?
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 max-w-xl mx-auto mb-8 leading-relaxed">
              Submit your matter details through our consultation portal to receive an evaluation and an active chamber docket tracking reference.
            </p>
            <Link
              href="/#contact-form"
              className="inline-flex items-center justify-center px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-black hover:bg-neutral-900 border border-[#B08D57] rounded-full shadow-md transition-all hover:scale-105"
            >
              Book an Initial Consultation
            </Link>
          </div>
        </section>
      </main>

      {/* 6. Global Footer */}
      <Footer />

      {/* 7. Persistent WhatsApp Action Button */}
      <WhatsAppButton />
    </div>
  );
}

export const CaseTrackingContent: React.FC = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black" />
        </div>
      }
    >
      <CaseTrackingView />
    </Suspense>
  );
};
