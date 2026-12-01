"use client";

import React from "react";
import Image from "next/image";
import { siteConfig } from "@/src/data/siteConfig";
import { ShieldCheck, ArrowRight, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export const Hero: React.FC = () => {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsApp}?text=${encodeURIComponent(
    siteConfig.contact.whatsAppMessage
  )}`;

  return (
    <section id="home" className="relative pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-white border-b border-neutral-200">
      {/* Subtle architectural hairline accents */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Bio & Core Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Advocate Name */}
            <h1 className="font-serif-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-neutral-950 tracking-tight leading-[1.1] mb-4">
              {siteConfig.name}
            </h1>

            {/* Jurisdiction & Title */}
            <p className="text-sm sm:text-base font-semibold uppercase tracking-wider text-neutral-600 mb-6">
              {siteConfig.title}
            </p>

            {/* Tagline */}
            <blockquote className="border-l-2 border-[#B08D57] pl-4 italic text-base sm:text-xl text-neutral-800 mb-8 font-serif leading-relaxed">
              &ldquo;{siteConfig.tagline}&rdquo;
            </blockquote>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 mb-10 sm:mb-12">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white bg-black hover:bg-neutral-900 border border-[#B08D57] transition-all duration-300 rounded-full shadow-md group"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-neutral-900 bg-white border border-neutral-300 hover:border-black hover:bg-neutral-50 transition-all duration-300 rounded-full shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-neutral-900" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* 4 Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-neutral-200">
              {siteConfig.stats.map((stat, index) => (
                <div key={index} className="flex flex-col">
                  <span className="font-serif-heading text-2xl sm:text-3xl font-bold text-neutral-950">
                    {stat.value}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-neutral-500 font-medium mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Advocate Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md">
              {/* Outer decorative border & shadow */}
              <div className="relative bg-white p-3 rounded border border-[#B08D57]/40 shadow-xl">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded bg-neutral-200">
                  <Image
                    src={siteConfig.heroImage}
                    alt={siteConfig.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-cover object-top hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                  {/* Subtle lower gradient overlay for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

                  {/* Caption badge inside photo */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-serif-heading text-lg font-semibold tracking-wide">
                      {siteConfig.firmName}
                    </p>
                    <p className="text-[11px] text-[#C5A880] tracking-wider uppercase font-semibold mb-0.5">
                      {siteConfig.firmSubtitle}
                    </p>
                    <p className="text-xs text-neutral-200 tracking-wider uppercase font-medium">
                      {siteConfig.name} ({siteConfig.qualification})
                    </p>
                  </div>
                </div>

                {/* Seal / Emblem badge */}
                <div className="mt-3 py-2.5 px-3.5 bg-neutral-50 border border-[#B08D57]/30 rounded flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-[#B08D57] shrink-0" />
                    <span className="text-[11px] sm:text-xs font-semibold text-neutral-900 uppercase tracking-wider truncate">
                      Specialist in All Case Domains
                    </span>
                  </div>
                  <span className="text-xs text-[#B08D57] font-semibold shrink-0">{siteConfig.experienceYears} Yrs Exp.</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
