"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { getWhatsAppBookingUrl, getCallUrl } from "@/lib/contact";

export default function FloatingActions() {
  const handleCall = () => {
    window.location.href = getCallUrl();
  };

  const handleWhatsApp = () => {
    window.open(getWhatsAppBookingUrl(), "_blank");
  };

  return (
    <aside aria-label="Quick Actions" className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 items-end pointer-events-auto">
      {/* Call Button: 9353857575 */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05, x: -3 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleCall}
        className="group flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#111114]/90 backdrop-blur-md border border-white/10 hover:border-[#FF7A00] shadow-2xl shadow-black/80 transition-all duration-300 cursor-pointer"
      >
        <span className="w-6 h-6 rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FF5500] flex items-center justify-center text-black font-bold shadow-md shadow-[#FF7A00]/40">
          <Phone className="w-3.5 h-3.5 fill-current" />
        </span>
        <span className="text-xs sm:text-sm font-semibold text-white tracking-wide group-hover:text-white transition-colors">
          Call: 9353857575
        </span>
      </motion.button>

      {/* Book Your Shoot on WhatsApp: 9353722645 */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05, x: -3 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleWhatsApp}
        className="group flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#111114]/90 backdrop-blur-md border border-white/10 hover:border-[#25D366] shadow-2xl shadow-black/80 transition-all duration-300 cursor-pointer"
      >
        <span className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-md shadow-[#25D366]/40">
          <MessageCircle className="w-3.5 h-3.5 fill-current" />
        </span>
        <span className="text-xs sm:text-sm font-medium text-white tracking-wide group-hover:text-white transition-colors">
          Book on WhatsApp
        </span>
      </motion.button>
    </aside>
  );
}
