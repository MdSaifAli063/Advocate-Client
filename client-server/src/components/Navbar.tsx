"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { siteConfig } from "@/src/data/siteConfig";
import { Menu, X } from "lucide-react";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Practice Areas", href: "#practice-areas" },
    { label: "Experience", href: "#experience" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF8F5]/95 backdrop-blur-md shadow-sm border-b border-[#E8E2D9] py-3"
          : "bg-[#FAF8F5] border-b border-[#E8E2D9]/60 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Circular Advocate Brand Logo */}
          <a href="#home" className="flex items-center gap-3.5 group">
            <div className="relative w-11 h-11 rounded-full border-2 border-[#B08D57] bg-black p-0.5 shadow-sm transition-all duration-300 group-hover:scale-105 shrink-0">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-black">
                <Image
                  src="/logo.png"
                  alt={`${siteConfig.name} - Advocate Logo`}
                  fill
                  sizes="44px"
                  priority
                  className="object-contain"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center translate-y-[2px]">
              <span className="font-serif-heading text-lg sm:text-xl font-bold tracking-tight text-[#111111] leading-tight group-hover:text-[#B08D57] transition-colors duration-200">
                {siteConfig.name}
              </span>
              <span className="text-[11px] uppercase tracking-widest text-[#B08D57] font-medium mt-0.5">
                Advocate • High Court
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#4A4A4A] hover:text-[#B08D57] transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contact-form"
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#111111] bg-transparent border border-[#B08D57] hover:bg-[#B08D57] hover:text-white transition-all duration-200 rounded-sm shadow-sm"
            >
              Book Consultation
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#111111] hover:text-[#B08D57] focus:outline-none focus:ring-2 focus:ring-[#B08D57] rounded-sm"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-b border-[#E8E2D9] px-6 py-6 shadow-xl transition-all">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#111111] hover:text-[#B08D57] py-1 border-b border-[#E8E2D9]/40"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex flex-col gap-3">
              <a
                href="#contact-form"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#111111] hover:bg-[#B08D57] transition-colors rounded-sm"
              >
                Book Consultation
              </a>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsApp}?text=${encodeURIComponent(siteConfig.contact.whatsAppMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-xs font-semibold uppercase tracking-wider text-[#111111] border border-[#B08D57] hover:bg-[#B08D57] hover:text-white transition-colors rounded-sm"
              >
                WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
