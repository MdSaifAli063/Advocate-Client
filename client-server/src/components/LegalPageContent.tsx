"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/src/data/siteConfig";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";
import { WhatsAppButton } from "@/src/components/WhatsAppButton";
import {
  Scale,
  ShieldCheck,
  Lock,
  FileText,
  ArrowRight,
  Phone,
  Mail,
} from "lucide-react";

export const LegalPageContent: React.FC = () => {
  const sections = [
    { id: "bci-disclaimer", label: "BCI Rule Compliance" },
    { id: "privacy-policy", label: "Privacy Policy" },
    { id: "terms-of-use", label: "Terms of Use" },
    { id: "confidentiality", label: "Privilege & Confidentiality" },
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-white overflow-x-hidden">
      <Navbar />

      <main className="flex-1 pt-20 pb-20">
        {/* Header */}
        <section className="relative py-12 sm:py-16 bg-white border-b border-neutral-200">
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <span className="text-xs uppercase tracking-[0.2em] text-[#B08D57] font-semibold block mb-3">
              Statutory &amp; Regulatory Governance
            </span>
            <h1 className="font-serif-heading text-3xl sm:text-5xl font-bold text-neutral-950 tracking-tight mb-4">
              Legal Disclaimer, Privacy Policy &amp; Terms of Use
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto leading-relaxed">
              Governing policies for the digital platform of{" "}
              <strong className="text-neutral-900">{siteConfig.firmName}</strong>{" "}
              ({siteConfig.name}, Advocate High Court), Bengaluru.
            </p>
            <div className="w-20 h-0.5 bg-[#B08D57] mx-auto mt-7 mb-8" />

            {/* Quick Section Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="px-3.5 py-2 rounded-full text-xs font-semibold border border-neutral-300 bg-neutral-50 hover:bg-black hover:text-white hover:border-[#B08D57] text-neutral-800 transition-colors"
                >
                  {sec.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Policy Body */}
        <section className="py-12 sm:py-16 bg-[#F9FAFB] border-b border-neutral-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {/* 1. Bar Council of India Compliance */}
            <article
              id="bci-disclaimer"
              className="scroll-mt-24 bg-white rounded-lg border border-neutral-200 border-t-4 border-t-[#B08D57] p-6 sm:p-8 shadow-2xs"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded bg-neutral-950 text-[#B08D57] flex items-center justify-center shrink-0">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#B08D57] font-semibold block">
                    Section 01
                  </span>
                  <h2 className="font-serif-heading text-2xl font-bold text-neutral-950">
                    Bar Council of India (BCI) Rule Compliance &amp; Disclaimer
                  </h2>
                </div>
              </div>

              <div className="space-y-3 text-sm text-neutral-700 leading-relaxed">
                <p>{siteConfig.disclaimer}</p>
                <p>
                  By accessing this website, the user acknowledges and confirms that:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-neutral-700">
                  <li>
                    There has been no advertisement, personal communication, solicitation,
                    invitation, or inducement of any sort whatsoever from{" "}
                    <strong>{siteConfig.firmName}</strong> or{" "}
                    <strong>{siteConfig.name}</strong> to solicit any work or advertise
                    through this website.
                  </li>
                  <li>
                    The user wishes to gain more information about {siteConfig.firmName},
                    its practice areas, and legal articles for their own informational use.
                  </li>
                  <li>
                    Any material or legal briefing downloaded or read from this website does
                    not constitute formal legal advice, nor does it establish an
                    advocate-client relationship.
                  </li>
                </ul>
              </div>
            </article>

            {/* 2. Privacy Policy */}
            <article
              id="privacy-policy"
              className="scroll-mt-24 bg-white rounded-lg border border-neutral-200 border-t-4 border-t-[#B08D57] p-6 sm:p-8 shadow-2xs"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded bg-neutral-950 text-[#B08D57] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#B08D57] font-semibold block">
                    Section 02
                  </span>
                  <h2 className="font-serif-heading text-2xl font-bold text-neutral-950">
                    Privacy Policy &amp; Data Protection
                  </h2>
                </div>
              </div>

              <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
                <p>
                  {siteConfig.firmName} respects your privacy and handles all personal and
                  case-related information in accordance with applicable Indian data
                  protection standards (including the Digital Personal Data Protection Act,
                  2023) and professional legal ethics.
                </p>

                <div>
                  <h3 className="font-semibold text-neutral-950 mb-1.5">
                    1. Information We Collect
                  </h3>
                  <p>
                    When you submit a consultation request or use our Case Enquiry
                    Tracking portal, we collect only the information voluntarily provided by
                    you, such as your full legal name, mobile number, email address,
                    category of legal matter, preferred consultation mode/schedule, and
                    matter summary.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-neutral-950 mb-1.5">
                    2. Purpose &amp; Strict Confidentiality
                  </h3>
                  <p>
                    Your details are used solely to evaluate conflict-of-interest checks,
                    schedule your requested consultation, communicate case progress, and
                    provide requested legal representation. We never sell, rent, or trade
                    client contact details to third parties or marketing platforms.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-neutral-950 mb-1.5">
                    3. Data Retention &amp; Correction Requests
                  </h3>
                  <p>
                    Consultation records and case dockets are retained only as long as
                    necessary for chambers administration, statutory compliance, and active
                    representation. You may request access, correction, or deletion of
                    your consultation record by writing to{" "}
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-[#B08D57] font-semibold underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </article>

            {/* 3. Terms of Use */}
            <article
              id="terms-of-use"
              className="scroll-mt-24 bg-white rounded-lg border border-neutral-200 border-t-4 border-t-[#B08D57] p-6 sm:p-8 shadow-2xs"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded bg-neutral-950 text-[#B08D57] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#B08D57] font-semibold block">
                    Section 03
                  </span>
                  <h2 className="font-serif-heading text-2xl font-bold text-neutral-950">
                    Terms of Use
                  </h2>
                </div>
              </div>

              <div className="space-y-3 text-sm text-neutral-700 leading-relaxed">
                <p>
                  <strong>No Automatic Retainer:</strong> Submitting an online
                  consultation request or receiving a tracking reference ID does not create
                  an advocate-client relationship. Formal representation begins only after a
                  conflict check, mutual consultation, fee agreement, and execution of a
                  formal Vakalatnama or engagement letter.
                </p>
                <p>
                  <strong>Informational Content:</strong> Legal articles and case
                  briefings published on this platform reflect general statutory principles
                  and procedural overviews as of their publication date. Statutes, court
                  rules, and judicial precedents evolve; always obtain tailored legal advice
                  before acting on any specific legal issue.
                </p>
                <p>
                  <strong>Intellectual Property:</strong> All original legal articles,
                  chamber branding, layout, and text on this platform are the intellectual
                  property of {siteConfig.firmName} and may not be republished commercially
                  without written consent.
                </p>
                <p>
                  <strong>Governing Law &amp; Jurisdiction:</strong> These Terms of Use are
                  governed by the laws of India, with exclusive jurisdiction vested in the
                  competent courts at Bengaluru, Karnataka.
                </p>
              </div>
            </article>

            {/* 4. Confidentiality & Security */}
            <article
              id="confidentiality"
              className="scroll-mt-24 bg-white rounded-lg border border-neutral-200 border-t-4 border-t-[#B08D57] p-6 sm:p-8 shadow-2xs"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded bg-neutral-950 text-[#B08D57] flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#B08D57] font-semibold block">
                    Section 04
                  </span>
                  <h2 className="font-serif-heading text-2xl font-bold text-neutral-950">
                    Client Privilege &amp; Security Controls
                  </h2>
                </div>
              </div>

              <div className="space-y-3 text-sm text-neutral-700 leading-relaxed">
                <p>
                  All communications on this platform are transmitted over encrypted HTTPS
                  channels. Access to Case Enquiry Tracking dockets is restricted by
                  confidential Chamber Reference IDs, and administrative records are
                  protected by role-restricted, authenticated access controls.
                </p>
                <p>
                  Please avoid sharing sensitive original passwords, banking PINs, or OTPs
                  in any online inquiry form. Confidential case documents should be
                  presented during scheduled chamber or encrypted video consultations.
                </p>
              </div>
            </article>

            {/* Grievance / Chambers Contact */}
            <div className="bg-neutral-950 text-white rounded-lg border border-[#B08D57]/50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#B08D57] font-semibold block mb-1">
                  Chambers Grievance &amp; Compliance Desk
                </span>
                <h3 className="font-serif-heading text-2xl font-bold">
                  {siteConfig.firmName}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 mt-1">
                  {siteConfig.contact.address}
                </p>
                <div className="flex flex-wrap gap-4 mt-3 text-xs text-neutral-300">
                  <a
                    href={`tel:${siteConfig.contact.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#C5A880]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#B08D57]" />
                    {siteConfig.contact.phone}
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#C5A880]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#B08D57]" />
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <Link
                href="/#contact-form"
                className="px-6 py-3 rounded-full bg-black hover:bg-neutral-900 text-white border border-[#B08D57] text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 shrink-0"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4 text-[#B08D57]" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};
