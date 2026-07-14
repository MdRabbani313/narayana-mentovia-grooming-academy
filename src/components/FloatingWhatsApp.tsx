import React, { useState, useEffect } from "react";
import { MessageSquare, X } from "lucide-react";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show the small helpful bubble after 3 seconds to prompt conversion
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppRedirect = () => {
    const message = encodeURIComponent(
      "Hi Narayana Mentovia Academy! I saw your ad on social media and would love to ask about your communication and grooming courses. Please guide me."
    );
    window.open(`https://api.whatsapp.com/send?phone=917000401020&text=${message}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
      {/* Dynamic Conversions Tooltip */}
      {showTooltip && (
        <div className="mb-2 max-w-xs bg-white border border-orange-100 p-3 rounded-2xl shadow-2xl relative animate-float mr-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="absolute top-1.5 right-1.5 text-gray-400 hover:text-gray-600 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="pr-3 flex items-start space-x-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping mt-1.5 flex-shrink-0"></div>
            <div>
              <p className="text-xs font-black text-[#1A1A1A]">Direct Academic Inquiry</p>
              <p className="text-[10px] text-gray-500 font-bold mt-0.5">Click to chat with Nidhi Agrawal & Manoj Verma instantly.</p>
            </div>
          </div>
          {/* Tooltip triangle indicator */}
          <div className="absolute right-6 bottom-0 translate-y-1/2 w-3 h-3 bg-white border-r border-b border-orange-100 rotate-45"></div>
        </div>
      )}

      {/* Floating Pinging Button */}
      <button
        onClick={handleWhatsAppRedirect}
        className="w-14 h-14 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer hover:scale-110 active:scale-95 transition-all duration-200 relative group"
        aria-label="Direct message on WhatsApp"
      >
        {/* Heartbeat pulse rings */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping opacity-75"></span>
        <span className="absolute -inset-1 rounded-full border border-emerald-500/20 animate-pulse-slow"></span>
        
        <MessageSquare className="w-7 h-7 fill-white text-emerald-500 relative z-10" />
      </button>
    </div>
  );
}
