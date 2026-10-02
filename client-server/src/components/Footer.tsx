"use client";

import React from "react";
import Image from "next/image";
import { siteConfig } from "@/src/data/siteConfig";
import { ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About Counsel", href: "#about" },
    { label: "Practice Areas", href: "#practice-areas" },
    { label: "Career Milestones", href: "#experience" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Chamber Location", href: "#contact" },
  ];

  return (
    <footer className="bg-[#111111] text-[#FAF8F5] relative overflow-hidden border-t border-[#B08D57]/30">
      {/* Demo Ribbon at top of footer */}
      <div className="bg-[#B08D57] text-[#111111] py-1.5 px-4 text-center text-xs font-semibold uppercase tracking-widest">
        Demo Portfolio Website &bull; Built for Prospective Client Review
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-12">
          {/* Col 1: Identity & Crest */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="relative w-11 h-11 rounded-full border-2 border-[#B08D57] bg-black p-0.5 shadow-md shrink-0">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-black">
                  <Image
                    src="/logo.png"
                    alt={`${siteConfig.name} - Advocate Logo`}
                    fill
                    sizes="44px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-serif-heading text-xl font-bold text-white tracking-wide">
                  {siteConfig.name}
                </h3>
                <p className="text-xs text-[#B08D57] tracking-wider uppercase font-medium">
                  {siteConfig.title}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#A0A0A0] leading-relaxed max-w-md pt-2">
              Practicing before the High Court of Karnataka and Bengaluru District Courts. Committed to rigorous factual analysis, strategic preparation, and principled legal advocacy.
            </p>

            <div className="text-xs text-[#A0A0A0] space-y-1 pt-2">
              <p>
                <strong className="text-white">Enrollment No:</strong> {siteConfig.enrollmentNo}
              </p>
              <p>
                <strong className="text-white">Chamber:</strong> {siteConfig.contact.address}
              </p>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B08D57]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#CCCCCC] hover:text-[#B08D57] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Practice Areas */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B08D57]">
              Key Practice Domains
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-[#CCCCCC]">
              {siteConfig.practiceAreas.map((area) => (
                <a
                  key={area.id}
                  href="#practice-areas"
                  className="hover:text-[#B08D57] transition-colors"
                >
                  &bull; {area.title}
                </a>
              ))}
            </div>

            {/* Socials & Back to Top */}
            <div className="pt-4 flex items-center justify-between border-t border-[#333333]">
              <div className="flex items-center space-x-3">
                {/* LinkedIn SVG */}
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-sm bg-[#222222] hover:bg-[#B08D57] text-white flex items-center justify-center transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.62 1.62 0 1 0 0-3.24 1.62 1.62 0 0 0 0 3.24m1.4 9.74v-8.37H5.06v8.37z" />
                  </svg>
                </a>

                {/* Instagram SVG */}
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-sm bg-[#222222] hover:bg-[#B08D57] text-white flex items-center justify-center transition-colors"
                  aria-label="Instagram Profile"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                  </svg>
                </a>
              </div>

              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-xs text-[#A0A0A0] hover:text-[#B08D57] transition-colors cursor-pointer"
                aria-label="Scroll back to top"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Disclaimer & Bar Council Compliance */}
        <div className="pt-8 border-t border-[#262626] text-[11px] text-[#888888] leading-relaxed space-y-3">
          <p className="font-semibold text-[#A0A0A0] uppercase tracking-wider">
            Bar Council of India Rule Compliance & Legal Disclaimer:
          </p>
          <p>{siteConfig.disclaimer}</p>
          <p>
            Under the rules of the Bar Council of India, advocates are prohibited from soliciting work or advertising in any manner. This website is intended solely for informational purposes to provide personal professional background to existing clients or persons seeking legal representation on their own accord.
          </p>
        </div>

        {/* Copyright notice */}
        <div className="mt-8 pt-6 border-t border-[#222222] flex flex-col sm:flex-row items-center justify-between text-xs text-[#777777] gap-4">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-[#999999]">
            Chambers of {siteConfig.name} &bull; Bengaluru, India
          </p>
        </div>
      </div>
    </footer>
  );
};
