"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/src/data/siteConfig";
import { BrandCrest } from "@/src/components/BrandCrest";
import { Menu, X, SearchCheck } from "lucide-react";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: isHome ? "#home" : "/#home", isPage: false },
    { label: "About", href: isHome ? "#about" : "/#about", isPage: false },
    { label: "Practice Areas", href: isHome ? "#practice-areas" : "/#practice-areas", isPage: false },
    { label: "Platform", href: isHome ? "#digital-practice" : "/#digital-practice", isPage: false },
    { label: "Articles", href: "/articles", isPage: true },
    { label: "Experience", href: isHome ? "#experience" : "/#experience", isPage: false },
    { label: "FAQ", href: isHome ? "#faq" : "/#faq", isPage: false },
    { label: "Contact", href: isHome ? "#contact" : "/#contact", isPage: false },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-neutral-200/90 py-3 sm:py-3.5"
          : "bg-white border-b border-neutral-200/80 py-3.5 sm:py-4"
      }`}
    >
      {/* Expanded Container Width to prevent cramping on all screens */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-6 xl:px-12">
        <div className="flex items-center justify-between gap-3 lg:gap-4 xl:gap-8">
          {/* Circular Advocate Brand Logo & Title */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3.5 group min-w-0 flex-1 lg:flex-initial">
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-black shadow-sm transition-transform duration-300 group-hover:scale-105 shrink-0">
              <BrandCrest className="w-full h-full" />
            </div>
            <div className="flex flex-col justify-center min-w-0">
              <span className="font-serif-heading text-[14.5px] sm:text-xl lg:text-[14px] xl:text-xl font-bold tracking-tight text-neutral-950 leading-tight group-hover:text-black transition-colors duration-200 truncate">
                {siteConfig.name}
              </span>
              <span className="text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#B08D57] font-semibold mt-0.5 truncate">
                {siteConfig.firmName}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links - with whitespace-nowrap so multi-word items never wrap */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-5 2xl:gap-7 shrink-0">
            {navLinks.map((link) => {
              const isActive = link.isPage && pathname === link.href;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-xs xl:text-[13.5px] font-medium transition-colors duration-200 tracking-wide whitespace-nowrap relative py-1 shrink-0 ${
                    isActive
                      ? "text-[#B08D57] font-semibold"
                      : "text-neutral-600 hover:text-black"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B08D57] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA Section */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-4 shrink-0">
            {/* Subtle Vertical Divider */}
            <div className="h-5 w-px bg-neutral-200 hidden xl:block" />

            {/* Sleek Track Enquiry Pill - accessible across all desktop/laptop screens */}
            <Link
              href="/track-enquiry"
              className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3.5 py-2 text-[11px] xl:text-xs font-medium rounded-full transition-all duration-200 shadow-2xs whitespace-nowrap shrink-0 ${
                pathname === "/track-enquiry"
                  ? "bg-neutral-100 text-[#B08D57] font-semibold border border-[#B08D57]"
                  : "text-neutral-700 hover:text-black bg-neutral-50 hover:bg-neutral-100 border border-neutral-300"
              }`}
            >
              <SearchCheck className="w-3.5 h-3.5 text-[#B08D57]" />
              <span>Track Enquiry</span>
            </Link>

            {/* Primary Book Consultation Pill */}
            <Link
              href={isHome ? "#contact-form" : "/#contact-form"}
              className="inline-flex items-center justify-center px-3.5 xl:px-5 py-2 xl:py-2.5 text-[11px] xl:text-xs font-semibold uppercase tracking-wider text-white bg-black hover:bg-neutral-900 border border-[#B08D57] hover:border-[#C5A880] transition-all duration-200 rounded-full shadow-sm hover:shadow hover:scale-[1.02] whitespace-nowrap shrink-0"
            >
              Book Consultation
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-900 hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] rounded-md"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-md border-b border-neutral-200 px-6 py-6 shadow-xl transition-all max-h-[calc(100vh-76px)] overflow-y-auto">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const isActive = link.isPage && pathname === link.href;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium py-2 border-b border-neutral-100 flex items-center justify-between ${
                    isActive ? "text-[#B08D57] font-bold" : "text-neutral-900 hover:text-black"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="text-xs text-[#B08D57]">● Active</span>}
                </Link>
              );
            })}
            <div className="pt-3 flex flex-col gap-2.5">
              <Link
                href="/track-enquiry"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-xs font-semibold tracking-wider text-neutral-800 bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 transition-colors rounded-full flex items-center justify-center gap-1.5"
              >
                <SearchCheck className="w-3.5 h-3.5 text-[#B08D57]" />
                <span>Track Enquiry Status</span>
              </Link>
              <Link
                href={isHome ? "#contact-form" : "/#contact-form"}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 text-xs font-semibold uppercase tracking-wider text-white bg-black hover:bg-neutral-900 border border-[#B08D57] transition-colors rounded-full shadow-sm"
              >
                Book Consultation
              </Link>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsApp}?text=${encodeURIComponent(siteConfig.contact.whatsAppMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-xs font-semibold uppercase tracking-wider text-neutral-900 border border-neutral-300 hover:bg-neutral-100 transition-colors rounded-full"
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
