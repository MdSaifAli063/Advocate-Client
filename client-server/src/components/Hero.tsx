"use client";

import React from "react";
import Image from "next/image";
import { siteConfig } from "@/src/data/siteConfig";
import { ShieldCheck, Calendar, ArrowRight, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export const Hero: React.FC = () => {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsApp}?text=${encodeURIComponent(
    siteConfig.contact.whatsAppMessage
  )}`;

  return (
    <section id="home" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden border-b border-[#E8E2D9]">
      {/* Subtle architectural hairline accents */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#111111_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Bio & Core Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Enrollment & Court Badge */}
            <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-sm bg-white border border-[#E8E2D9] shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-[#B08D57]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#4A4A4A]">
                Bar Council Enrollment: {siteConfig.enrollmentNo}
              </span>
            </div>

            {/* Advocate Name */}
            <h1 className="font-serif-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111111] tracking-tight leading-[1.1] mb-4">
              {siteConfig.name}
            </h1>

            {/* Jurisdiction & Title */}
            <p className="text-base sm:text-lg font-medium text-[#B08D57] tracking-wide mb-6">
              {siteConfig.title}
            </p>

            {/* Tagline */}
            <blockquote className="border-l-2 border-[#B08D57] pl-4 italic text-lg sm:text-xl text-[#333333] mb-8 font-serif leading-relaxed">
              &ldquo;{siteConfig.tagline}&rdquo;
            </blockquote>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-white bg-[#111111] hover:bg-[#B08D57] transition-all duration-300 rounded-sm shadow-md group"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#111111] bg-white border border-[#B08D57] hover:bg-[#F6F2EA] transition-all duration-300 rounded-sm shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* 4 Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-[#E8E2D9]">
              {siteConfig.stats.map((stat, index) => (
                <div key={index} className="flex flex-col">
                  <span className="font-serif-heading text-2xl sm:text-3xl font-bold text-[#111111]">
                    {stat.value}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-[#6B7280] font-medium mt-1">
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
              <div className="relative bg-white p-3 rounded-sm shadow-elevated border border-[#E8E2D9]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-[#EDE8E0]">
                  <Image
                    src={siteConfig.heroImage}
                    alt={siteConfig.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-cover object-top hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                  {/* Subtle lower gradient overlay for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Caption badge inside photo */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-serif-heading text-lg font-semibold tracking-wide">
                      Chambers of Adv. Rajesh Sharma
                    </p>
                    <p className="text-xs text-white/80 tracking-wider uppercase">
                      High Court of Karnataka
                    </p>
                  </div>
                </div>

                {/* Seal / Emblem badge */}
                <div className="mt-3 py-2 px-3 bg-[#FAF8F5] border border-[#E8E2D9] rounded-sm flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#B08D57]" />
                    <span className="text-xs font-semibold text-[#111111] uppercase tracking-wider">
                      Verified Legal Practice
                    </span>
                  </div>
                  <span className="text-xs text-[#6B7280]">Est. 2009</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
