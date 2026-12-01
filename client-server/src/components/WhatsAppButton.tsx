"use client";

import React from "react";
import { siteConfig } from "@/src/data/siteConfig";
import { MessageCircle, Phone } from "lucide-react";

export const WhatsAppButton: React.FC = () => {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsApp}?text=${encodeURIComponent(
    siteConfig.contact.whatsAppMessage
  )}`;

  return (
    <aside aria-label="Direct contact with advocate" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center group">
      {/* Floating Black, White & Gold Tooltip on Hover */}
      <div className="hidden sm:flex flex-col mr-3 px-3.5 py-2 bg-black text-white rounded border border-[#B08D57] shadow-[0_8px_24px_rgba(0,0,0,0.35)] opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#B08D57] shrink-0" />
          <span className="text-xs font-semibold tracking-wide text-white">
            Direct Contact with Advocate
          </span>
        </div>
        <span className="text-[10px] text-[#C5A880] tracking-wider uppercase font-medium pl-4 mt-0.5">
          {siteConfig.shortName} &bull; WhatsApp
        </span>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Direct Contact with Advocate"
        aria-label={`Direct contact with ${siteConfig.name} on WhatsApp`}
        className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-black hover:bg-neutral-900 text-white rounded-full border-2 border-[#B08D57] hover:border-[#C5A880] shadow-[0_4px_20px_rgba(176,141,87,0.35)] transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#B08D57]/40"
      >
        {/* Subtle Gold Pulse Ring */}
        <span className="absolute inset-0 rounded-full border border-[#B08D57]/70 animate-ping opacity-40 pointer-events-none" />

        {/* White Speech Bubble + Gold Receiver Motif */}
        <span className="relative flex items-center justify-center z-10 transition-transform duration-300 group-hover:scale-105">
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-white stroke-[1.8]" />
          <Phone className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#C5A880] fill-[#C5A880] absolute" />
        </span>
      </a>
    </aside>
  );
};
