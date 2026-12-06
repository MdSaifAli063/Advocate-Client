"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/src/data/siteConfig";
import { BrandCrest } from "@/src/components/BrandCrest";
import { ArrowUp, MapPin, Phone, Mail, Clock } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "Home", href: "/#home" },
    { label: "About Counsel", href: "/#about" },
    { label: "Practice Areas", href: "/#practice-areas" },
    { label: "Digital Platform", href: "/#digital-practice" },
    { label: "Experience", href: "/#experience" },
    { label: "Legal Articles", href: "/articles" },
    { label: "Track Enquiry", href: "/track-enquiry" },
    { label: "FAQ", href: "/#faq" },
    { label: "Book Consultation", href: "/#contact-form" },
    { label: "Legal & Privacy", href: "/legal" },
  ];

  const domainHighlights = [
    "Civil & Criminal Law",
    "Cheque Cases (NI Act)",
    "Consumer & Commercial",
    "Administrative Law & KAT",
    "Labour & MVC Cases",
    "Family & Matrimonial",
    "Cyber Crime Cases",
    "GST & Income Tax Matters",
    "Banking & DRT Matters",
    "Legal Opinion & Verification",
    "All Trial Courts & Tribunals",
    "High Court Litigation",
  ];

  const socialLinks = [
    {
      name: "YouTube",
      href: siteConfig.socials.youtube,
      label: "YouTube Channel",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: "Twitter",
      href: siteConfig.socials.twitter,
      label: "Twitter / X Profile",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: siteConfig.socials.instagram,
      label: "Instagram Profile",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: siteConfig.socials.facebook,
      label: "Facebook Page",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: siteConfig.socials.linkedin,
      label: "LinkedIn Profile",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.62 1.62 0 1 0 0-3.24 1.62 1.62 0 0 0 0 3.24m1.4 9.74v-8.37H5.06v8.37z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-black text-white relative overflow-hidden border-t-2 border-[#B08D57]/70">
      {/* Main Footer Grid aligned cleanly with Header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-10 pb-12 border-b border-neutral-800">
          {/* Col 1: Chambers Identity & Social Media (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <Link href="/" className="inline-flex items-center gap-3.5 group">
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-black shadow-md shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <BrandCrest className="w-full h-full" />
                </div>
                <div>
                  <h3 className="font-serif-heading text-xl font-bold text-white tracking-wide group-hover:text-neutral-200 transition-colors">
                    {siteConfig.name}
                  </h3>
                  <p className="text-[11px] text-[#B08D57] tracking-[0.14em] uppercase font-semibold mt-0.5">
                    {siteConfig.firmName} &bull; {siteConfig.firmSubtitle}
                  </p>
                </div>
              </Link>

              <p className="text-sm text-neutral-400 leading-relaxed max-w-sm pt-1">
                Practicing before all Trial Courts, all Tribunals, KAT, and the High Court ({siteConfig.experienceYears} years experience). Dedicated counsel grounded in thorough preparation and client privilege.
              </p>

              <div className="inline-flex items-center gap-2 text-xs text-neutral-300 bg-neutral-950 px-3 py-1.5 rounded border border-neutral-800">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B08D57]" />
                <span>
                  <strong className="text-white">{siteConfig.qualification}</strong> &bull; Advocate High Court
                </span>
              </div>
            </div>

            {/* Social Media Channels */}
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#B08D57] block mb-3">
                Connect &amp; Follow
              </span>
              <div className="flex flex-wrap items-center gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    aria-label={social.label}
                    className="w-9 h-9 rounded bg-neutral-900 hover:bg-[#B08D57] text-neutral-300 hover:text-black flex items-center justify-center transition-all duration-200 border border-[#B08D57]/35 hover:border-[#B08D57] hover:scale-105"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B08D57]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Practice Domains & Forums (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B08D57]">
              Practice Domains &amp; Forums
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-neutral-400">
              {domainHighlights.map((item) => (
                <Link
                  key={item}
                  href="/#practice-areas"
                  className="hover:text-white transition-colors flex items-start gap-1.5"
                >
                  <span className="text-[#B08D57] shrink-0">&bull;</span>
                  <span>{item}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Col 4: Chamber Contact Details (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B08D57]">
              Chamber Contact
            </h4>
            <div className="bg-neutral-950/90 border border-neutral-800 rounded-md p-5 space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B08D57] shrink-0 mt-0.5" />
                <p className="text-neutral-300 leading-relaxed">
                  {siteConfig.contact.address}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#B08D57] shrink-0" />
                <a
                  href={`tel:${siteConfig.contact.phoneRaw}`}
                  className="text-white hover:text-[#C5A880] font-semibold transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#B08D57] shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-neutral-300 hover:text-white transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-neutral-800/80">
                <Clock className="w-4 h-4 text-[#B08D57] shrink-0" />
                <span className="text-neutral-400">{siteConfig.contact.hours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Single Clean Bar Council Compliance Disclaimer */}
        <div className="py-7 border-b border-neutral-800 text-[11px] text-neutral-400 leading-relaxed space-y-2">
          <p className="font-semibold text-[#C5A880] uppercase tracking-wider">
            Bar Council of India Rule Compliance &amp; Legal Disclaimer:
          </p>
          <p>{siteConfig.disclaimer}</p>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-7 pb-14 sm:pb-0 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4 pr-0 sm:pr-16">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} {siteConfig.firmName} ({siteConfig.name}). All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <Link
              href="/legal#privacy-policy"
              className="text-neutral-400 hover:text-[#C5A880] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal#terms-of-use"
              className="text-neutral-400 hover:text-[#C5A880] transition-colors"
            >
              Terms of Use
            </Link>
            <Link
              href="/legal#bci-disclaimer"
              className="text-neutral-400 hover:text-[#C5A880] transition-colors"
            >
              Legal &amp; BCI Disclaimer
            </Link>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 hover:border-[#B08D57]/60 transition-all cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#B08D57]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
