import React, { useState, useEffect } from "react";
import { MessageSquare, Menu, X, Phone, Calendar, Award } from "lucide-react";
import { MOTTO } from "../data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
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
                <span className="text-lg font-black tracking-tight text-[#1A1A1A] font-display">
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

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#why-join" className="text-sm font-bold text-gray-700 hover:text-[#FF5C00] transition">
              Why Join
            </a>
            <a href="#programs" className="text-sm font-bold text-gray-700 hover:text-[#FF5C00] transition">
              Programs
            </a>
            <a href="#curriculum-7d" className="text-sm font-bold text-gray-700 hover:text-[#FF5C00] transition">
              7 Dimensions
            </a>
            <a href="#expert-sessions" className="text-sm font-bold text-gray-700 hover:text-[#FF5C00] transition">
              Specialized Labs
            </a>
            <a href="#locations" className="text-sm font-bold text-gray-700 hover:text-[#FF5C00] transition">
              Centers & Slots
            </a>
          </nav>

          {/* Call to Action Button */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href="tel:+917000401020"
              className="flex flex-col text-right leading-none"
            >
              <span className="text-[10px] uppercase font-bold text-gray-400">Talk to an Expert</span>
              <span className="text-base font-black text-[#FF5C00] hover:opacity-80 transition">+91 70004 01020</span>
            </a>
            <button
              id="nav-cta-whatsapp"
              onClick={handleCTA}
              className="relative group overflow-hidden bg-[#25D366] hover:bg-[#128C7E] text-white px-5 py-2.5 rounded-full font-bold text-sm tracking-wide shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all duration-300 hover:-translate-y-0.5 flex items-center space-x-2"
            >
              <MessageSquare className="w-4 h-4 fill-white text-[#25D366]" />
              <span>Chat Now</span>
              <span className="absolute right-0 top-0 h-full w-4 bg-white/20 transform skew-x-12 translate-x-16 group-hover:animate-ping opacity-30"></span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-2">
            <a
              href="tel:+917000401020"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-50 text-[#FF5C00] border border-orange-200"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-600 hover:text-[#1A1A1A] hover:bg-orange-50 transition"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b-4 border-[#FF5C00] px-4 pt-4 pb-6 space-y-4 shadow-2xl animate-fade-in">
          <div className="space-y-2">
            <a
              href="#why-join"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-bold text-gray-700 hover:bg-orange-50 hover:text-[#FF5C00]"
            >
              Why Join
            </a>
            <a
              href="#programs"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-bold text-gray-700 hover:bg-orange-50 hover:text-[#FF5C00]"
            >
              Programs
            </a>
            <a
              href="#curriculum-7d"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-bold text-gray-700 hover:bg-orange-50 hover:text-[#FF5C00]"
            >
              7 Dimensions
            </a>
            <a
              href="#expert-sessions"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-bold text-gray-700 hover:bg-orange-50 hover:text-[#FF5C00]"
            >
              Specialized Labs
            </a>
            <a
              href="#locations"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-bold text-gray-700 hover:bg-orange-50 hover:text-[#FF5C00]"
            >
              Centers & Slots
            </a>
          </div>

          <div className="pt-4 border-t border-gray-100 space-y-3">
            <div className="text-center text-xs text-gray-500 mb-2">
              🏆 {MOTTO}
            </div>
            <a
              href="tel:+917000401020"
              className="flex items-center justify-center w-full py-3 rounded-xl bg-orange-50 text-[#FF5C00] font-bold border border-orange-200"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call +91 70004 01020
            </a>
            <button
              onClick={() => {
                setIsOpen(false);
                handleCTA();
              }}
              className="flex items-center justify-center w-full bg-[#25D366] text-white py-3.5 rounded-xl font-bold shadow-lg"
            >
              <MessageSquare className="w-5 h-5 fill-white text-[#25D366] mr-2" />
              <span>Chat Now</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
