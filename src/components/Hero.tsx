import React from "react";
import { Sparkles, ArrowRight, MessageSquare, BadgeCheck, Play, Award, Zap, ShieldCheck } from "lucide-react";
import { CORE_BENEFITS } from "../data";

export default function Hero() {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hi Narayana Mentovia Academy! I'm interested in unlocking my potential. I want to inquire about the personality development and communication programs. Please share fee structure and class details."
    );
    window.open(`https://api.whatsapp.com/send?phone=917000401020&text=${message}`, "_blank");
  };

  const handleScrollToForm = () => {
    const el = document.getElementById("inquiry-form-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-[#FFF8F2] overflow-hidden">
      {/* Background Graphic Accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF5C00]/5 rounded-full blur-3xl -translate-y-1/2"></div>
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-[#FF5C00]/5 rounded-full blur-3xl"></div>

      {/* Grid lines pattern for a professional look */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#FF5C0008_1px,transparent_1px),linear-gradient(to_bottom,#FF5C0008_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Main High-Converting Pitch */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Top Micro-badge */}
            <div className="inline-flex items-center space-x-2 bg-orange-100 border border-orange-200 px-3.5 py-1.5 rounded-full text-[#FF5C00] text-xs sm:text-sm font-extrabold tracking-wide uppercase shadow-sm mx-auto lg:mx-0 animate-float">
              <Sparkles className="w-4 h-4 text-[#FF5C00] fill-[#FF5C00]" />
              <span>Premium Transformation Institute</span>
            </div>

            {/* Giant Bold Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#1A1A1A] font-display leading-[1.1]">
              Unlock Your <br />
              <span className="text-[#FF5C00] drop-shadow-sm font-black">
                True Potential!
              </span>
            </h1>

            {/* Sub-headline */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-[#1A1A1A]">
                A Motivational Tutorial & Premium Grooming for All Ages
              </h2>
              <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
                Develop confident communication, refined personality, executive presence, and modern leadership. Our legacy of <strong className="text-[#FF5C00] font-extrabold">25+ years in excellence</strong> empowers students, professionals, elite women, and businesses.
              </p>
            </div>

            {/* CTA Buttons - High Conversion */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={handleScrollToForm}
                className="w-full sm:w-auto bg-[#FF5C00] hover:bg-[#e05100] text-white font-black px-8 py-4 rounded-xl shadow-xl shadow-orange-500/20 hover:shadow-orange-500/30 transition-all duration-300 text-base tracking-wide flex items-center justify-center space-x-2 cursor-pointer group"
              >
                <span>BOOK A PERSONALITY AUDIT</span>
                <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition" />
              </button>

              <button
                onClick={handleWhatsApp}
                className="w-full sm:w-auto bg-[#25D366] hover:bg-[#128C7E] text-white font-black px-8 py-4 rounded-xl shadow-xl transition-all duration-300 text-base tracking-wide flex items-center justify-center space-x-2 cursor-pointer"
              >
                <MessageSquare className="w-5 h-5 fill-white text-[#25D366]" />
                <span>CHAT VIA WHATSAPP</span>
              </button>
            </div>

            {/* Value Indicators / Bottom Banner Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-orange-100">
              <div className="p-3 bg-white rounded-xl border border-orange-100 shadow-sm">
                <span className="block text-2xl font-black text-[#FF5C00] font-display">100+</span>
                <span className="text-xs text-gray-500 font-bold">Interactive Activities</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-orange-100 shadow-sm">
                <span className="block text-2xl font-black text-[#FF5C00] font-display">100+</span>
                <span className="text-xs text-gray-500 font-bold">Grammar Exercises</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-orange-100 shadow-sm">
                <span className="block text-2xl font-black text-[#FF5C00] font-display">Extempore</span>
                <span className="text-xs text-gray-500 font-bold">Speech Drills</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-orange-100 shadow-sm">
                <span className="block text-2xl font-black text-[#FF5C00] font-display">GDPI</span>
                <span className="text-xs text-gray-500 font-bold">Placement Training</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive Feature Panel */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-white border border-orange-100 rounded-3xl p-6 sm:p-8 shadow-2xl">
              
              {/* Premium Header inside card */}
              <div className="flex items-center justify-between pb-4 border-b border-orange-100 mb-6">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-red-400"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                  <span className="w-3 h-3 rounded-full bg-green-400"></span>
                </div>
                <div className="text-[10px] sm:text-xs font-mono text-[#FF5C00] uppercase tracking-widest bg-orange-50 px-2.5 py-1 rounded border border-orange-100 flex items-center space-x-1 font-bold">
                  <Zap className="w-3 h-3 text-[#FF5C00]" />
                  <span>Interactive Highlights</span>
                </div>
              </div>

              <h3 className="text-xl font-black text-[#1A1A1A] mb-2 font-display">Why Choose Mentovia Academy?</h3>
              <p className="text-xs text-gray-500 mb-6 font-bold">Overcome fear and upgrade your mindset with standard systems:</p>

              {/* Core Benefits list with beautiful custom checks */}
              <div className="space-y-4">
                {CORE_BENEFITS.slice(0, 5).map((benefit, idx) => (
                  <div key={idx} className="flex items-start space-x-3 group">
                    <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-md bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF5C00] group-hover:bg-[#FF5C00] group-hover:text-white transition-colors duration-200">
                      <BadgeCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-[#1A1A1A] group-hover:text-[#FF5C00] transition-colors duration-200">{benefit.title}</h4>
                      <p className="text-xs text-gray-600 font-semibold">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Special Trust badge inside Card */}
              <div className="mt-8 pt-6 border-t border-orange-100 flex items-center space-x-4 bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                <div className="w-12 h-12 rounded-full bg-white border border-orange-100 flex items-center justify-center text-[#FF5C00] flex-shrink-0 shadow-sm">
                  <Award className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs font-mono font-bold text-[#FF5C00] uppercase">Legacy Excellence</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#FF5C00]" />
                  </div>
                  <p className="text-xs text-gray-700 font-bold">25+ Years. Direct training by Nidhi Agrawal & Manoj Verma.</p>
                </div>
              </div>

            </div>

            {/* Interactive floating pill to increase credibility */}
            <div className="absolute -bottom-6 -left-6 sm:bottom-6 sm:-left-10 bg-gradient-to-r from-[#FF5C00] to-orange-600 border border-[#FF5C00] text-white rounded-2xl p-4 shadow-xl max-w-xs hidden sm:block animate-float">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold">
                  ★
                </div>
                <div>
                  <p className="text-xs font-black font-display">Class Formats</p>
                  <p className="text-[10px] text-orange-100 font-bold">Flexible Online / Offline Training Available</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
