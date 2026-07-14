import React, { useState } from "react";
import { GraduationCap, Briefcase, Award, Sparkles, CheckCircle, Shield, ArrowUpRight, MessageSquare } from "lucide-react";
import { PROGRAMS_DATA } from "../data";

interface ProgramsSectionProps {
  onSelectProgram: (programName: string) => void;
}

export default function ProgramsSection({ onSelectProgram }: ProgramsSectionProps) {
  const [activeTab, setActiveTab] = useState(0);

  const icons = [
    <GraduationCap className="w-5 h-5" />,
    <Briefcase className="w-5 h-5" />,
    <Award className="w-5 h-5" />,
    <Sparkles className="w-5 h-5" />
  ];

  const handleInquireNow = (programTitle: string) => {
    onSelectProgram(programTitle);
    const formSection = document.getElementById("inquiry-form-section");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleWhatsAppInquiry = (programTitle: string) => {
    const message = encodeURIComponent(
      `Hi, I saw your ad and want to join the "${programTitle}" at Narayana Mentovia Grooming Academy. Please provide admission details and course duration options.`
    );
    window.open(`https://api.whatsapp.com/send?phone=917000401020&text=${message}`, "_blank");
  };

  return (
    <section id="programs" className="py-20 bg-[#FFF8F2] border-t border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-orange-100 border border-orange-200 px-3 py-1 rounded-full text-[#FF5C00] text-xs font-black tracking-wider uppercase mb-3">
            <span>Specialized Pathways</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A] font-display">
            Custom-Tailored Transformation Programs
          </h2>
          <p className="mt-3 text-gray-600 text-base sm:text-lg font-bold">
            No matter your age or career stage, we have a specialized personality and communication masterclass structured just for you.
          </p>
        </div>

        {/* Responsive Tab Buttons Container */}
        <div className="flex flex-col md:flex-row justify-center items-stretch md:items-center gap-2 p-1.5 bg-white rounded-2xl border border-orange-100 mb-12 max-w-5xl mx-auto">
          {PROGRAMS_DATA.map((prog, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center space-x-3 px-5 py-3.5 rounded-xl text-sm font-black tracking-wide transition-all duration-200 cursor-pointer text-left md:text-center justify-center flex-1 ${
                activeTab === idx
                  ? "bg-[#FF5C00] text-white shadow-md scale-[1.02]"
                  : "text-gray-700 hover:text-[#FF5C00] hover:bg-orange-50/50"
              }`}
            >
              {icons[idx]}
              <span>{prog.title}</span>
            </button>
          ))}
        </div>

        {/* Selected Program Details Board */}
        <div className="bg-white rounded-3xl border border-orange-100 shadow-2xl p-6 sm:p-10 lg:p-12 max-w-5xl mx-auto transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left board: Overview & Quick facts */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-md text-xs font-black tracking-wider uppercase bg-orange-100 text-[#FF5C00] border border-orange-200 mb-2">
                  {PROGRAMS_DATA[activeTab].badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] font-display">
                  {PROGRAMS_DATA[activeTab].title}
                </h3>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-gray-400">Target Audience</h4>
                  <p className="text-sm text-gray-800 font-extrabold mt-1">{PROGRAMS_DATA[activeTab].audience}</p>
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-gray-400">Program Focus</h4>
                  <p className="text-sm text-gray-600 mt-1 leading-relaxed italic font-semibold">
                    "{PROGRAMS_DATA[activeTab].vibe}"
                  </p>
                </div>
              </div>

              {/* Learning values panel */}
              <div className="p-4 bg-orange-50/50 rounded-2xl border border-orange-100 space-y-3">
                <div className="flex items-center space-x-2 text-[#FF5C00]">
                  <Shield className="w-4 h-4" />
                  <span className="text-xs font-black tracking-wider uppercase">Mentovia Quality Shield</span>
                </div>
                <ul className="text-xs text-gray-600 space-y-2 font-bold">
                  <li>✔ Practical speech practice & public speaking exercises</li>
                  <li>✔ Detailed group discussions with real-time video reviews</li>
                  <li>✔ Professional confidence score reports</li>
                </ul>
              </div>

              {/* High-conversion CTAs linked back to this program selection */}
              <div className="space-y-3 pt-4">
                <button
                  onClick={() => handleInquireNow(PROGRAMS_DATA[activeTab].title)}
                  className="w-full bg-[#FF5C00] hover:bg-[#e05100] text-white font-black py-3.5 px-6 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center space-x-2 text-sm tracking-wider uppercase cursor-pointer"
                >
                  <span>Select & Register Interest</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => handleWhatsAppInquiry(PROGRAMS_DATA[activeTab].title)}
                  className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-black py-3.5 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2 text-sm cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-white text-[#25D366]" />
                  <span>Inquire via WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Right board: Detailed checklists */}
            <div className="lg:col-span-7 bg-orange-50/20 p-6 rounded-2xl border border-orange-100">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#FF5C00] mb-4">
                Core Modules Covered ({PROGRAMS_DATA[activeTab].highlights.length})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROGRAMS_DATA[activeTab].highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start space-x-2.5">
                    <CheckCircle className="w-4 h-4 text-[#FF5C00] flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-gray-700 font-bold leading-tight">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
