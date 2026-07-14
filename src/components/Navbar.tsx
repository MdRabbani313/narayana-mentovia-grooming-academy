import React, { useState, useEffect } from "react";
import { MessageSquare, Phone } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCTA = () => {
    const message = encodeURIComponent(
      "Hi Narayana Mentovia Academy! I saw your social media ad and want to book a free personal consultation and personality audit session. Please let me know the upcoming slots."
    );
    window.open(`https://api.whatsapp.com/send?phone=917000401020&text=${message}`, "_blank");
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white border-b-4 border-[#FF5C00] shadow-lg py-3"
          : "bg-white/95 backdrop-blur-sm border-b border-orange-100 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Brand with Om Symbol and Prestigious styling */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-12 h-12 rounded-lg bg-[#FF5C00] flex items-center justify-center shadow-md border border-[#FF5C00]">
              <span className="text-xl font-black text-white">ॐ M</span>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-base sm:text-lg font-black tracking-tight text-[#1A1A1A] font-display">
                  NARAYANA MENTOVIA
                </span>
                <span className="text-[10px] bg-orange-100 text-[#FF5C00] px-1.5 py-0.5 rounded font-mono font-bold border border-orange-200">
                  ESTD 25Y+
                </span>
              </div>
              <p className="text-[10px] text-[#FF5C00] tracking-widest font-sans uppercase font-extrabold">
                Grooming Academy
              </p>
            </div>
          </div>

          {/* Call to Action Button */}
          <div className="flex items-center space-x-3 sm:space-x-6">
            <a
              href="tel:+917000401020"
              className="flex flex-col text-right leading-none"
            >
              <span className="text-[9px] uppercase font-bold text-gray-400">Talk to an Expert</span>
              <span className="text-sm sm:text-base font-black text-[#FF5C00] hover:opacity-80 transition">+91 70004 01020</span>
            </a>
            <button
              id="nav-cta-whatsapp"
              onClick={handleCTA}
              className="relative group overflow-hidden bg-[#25D366] hover:bg-[#128C7E] text-white px-3 sm:px-5 py-2 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all duration-300 hover:-translate-y-0.5 flex items-center space-x-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white text-[#25D366]" />
              <span>Chat Now</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
