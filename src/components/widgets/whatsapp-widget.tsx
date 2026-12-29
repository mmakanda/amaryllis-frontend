"use client";

import { MessageCircle } from "lucide-react";
import { BRAND, WA_MESSAGE } from "@/lib/constants";
import { waLink } from "@/lib/utils";

export function WhatsAppWidget() {
  return (
    <a
      href={waLink(BRAND.whatsapp, decodeURIComponent(WA_MESSAGE))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Amaryllis Success on WhatsApp"
      title="WhatsApp our team"
      className="fixed bottom-4 right-3 z-50 flex h-14 w-14 items-center justify-center gap-2 rounded-full border border-[#347d50] bg-[#166534] text-white shadow-lg focus-ring sm:bottom-5 sm:right-6 sm:w-auto sm:px-5 motion-safe:transition-transform motion-safe:hover:-translate-y-1"
    >
      <MessageCircle size={23} aria-hidden="true" />
      <span className="hidden text-sm font-semibold sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
