import React from "react";
import { Sparkles, ArrowRight, BookOpen, Star, HelpCircle, Check, Users, ShieldAlert } from "lucide-react";
import { DIMENSIONS_DATA, EXPERT_SESSIONS } from "../data";

export default function Curriculum7D() {
  return (
    <section id="curriculum-7d" className="py-20 bg-white text-[#1A1A1A] relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#FF5C00]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-orange-200/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-orange-100 border border-orange-200 px-3 py-1 rounded-full text-[#FF5C00] text-xs font-black tracking-wider uppercase mb-3">
            <span>Our Core Framework</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-display text-[#1A1A1A]">
            Signature Curriculum: 7 Dimensions. <br />
            <span className="text-[#FF5C00] font-black">
              Limitless Impact.
            </span>
          </h2>
          <p className="mt-3 text-gray-600 text-base sm:text-lg font-bold">
            A holistic personality and presence transformation journey designed to mold learners into competent leaders.
          </p>
        </div>

        {/* 7 Dimensions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {DIMENSIONS_DATA.map((dim) => (
            <div
              key={dim.num}
              className="group bg-[#FFF8F2] border border-orange-100 rounded-2xl p-6 shadow-md transition-all duration-300 hover:border-[#FF5C00]/40 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Header of card */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-black text-[#FF5C00]/20 group-hover:text-[#FF5C00]/40 transition-colors font-display">
                    0{dim.num}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-white border border-orange-200 flex items-center justify-center text-[#FF5C00] group-hover:bg-[#FF5C00] group-hover:text-white transition-all">
                    <Star className="w-4 h-4 fill-current" />
                  </div>
                </div>

                {/* Dimension core description */}
                <h3 className="text-lg font-black text-[#1A1A1A] group-hover:text-[#FF5C00] transition">
                  {dim.title}
                </h3>
                
                {/* Arrow indicator */}
                <div className="flex items-center space-x-2 my-2 text-[#FF5C00] text-xs font-black">
                  <span>Transformation Outcome</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                </div>

                {/* Outcome block */}
                <div className="mt-3 bg-white rounded-xl p-3 border border-orange-100">
                  <h4 className="text-sm font-black text-gray-900">
                    {dim.outcomeTitle}
                  </h4>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed font-bold">
                    {dim.outcomeDesc}
                  </p>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="mt-4 pt-3 border-t border-orange-100 flex items-center text-[10px] text-gray-400 uppercase tracking-widest font-mono font-bold">
                <span className="inline-block w-1.5 h-1.5 bg-[#FF5C00] rounded-full mr-2"></span>
                Active Learning Module
              </div>
            </div>
          ))}

          {/* Call to action card to balance the odd numbered grid (7 modules) */}
          <div className="group bg-[#FFF8F2] border border-orange-200 rounded-2xl p-6 shadow-md flex flex-col justify-between items-center text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#FF5C00] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-bl-xl font-mono">
              Online/Offline
            </div>
            
            <div className="my-auto space-y-4">
              <div className="w-12 h-12 rounded-full bg-orange-100 border border-orange-200 flex items-center justify-center mx-auto text-[#FF5C00]">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-black text-[#1A1A1A]">Be More. Do More. Inspire More.</h3>
                <p className="text-xs text-gray-600 mt-2 font-bold">
                  Transform Your Tomorrow. Learn in personalized slots or specialized group workshops.
                </p>
              </div>
              <button
                onClick={() => {
                  const el = document.getElementById("inquiry-form-section");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center bg-[#FF5C00] hover:bg-[#e05100] text-white font-black px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider cursor-pointer"
              >
                <span>Enroll in 7D Program</span>
              </button>
            </div>
          </div>
        </div>

        {/* Expert Advice Sessions segment */}
        <div id="expert-sessions" className="bg-[#FFF8F2] border border-orange-100 rounded-3xl p-6 sm:p-10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Title Block */}
            <div className="lg:col-span-4 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-orange-100 border border-orange-200 flex items-center justify-center text-[#FF5C00]">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] font-display">
                Elite Expert <br />
                <span className="text-[#FF5C00]">Advice Labs</span>
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-bold">
                To supplement our signature curriculum, we invite domain experts for hands-on, practical laboratories. These masterclasses provide specialized etequette skills required in luxury or formal social settings.
              </p>
            </div>

            {/* List Block */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {EXPERT_SESSIONS.map((session, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white border border-orange-100 hover:border-[#FF5C00]/20 transition-all flex items-start space-x-3"
                  >
                    <div className="w-5 h-5 rounded-md bg-orange-100 flex items-center justify-center text-[#FF5C00] flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-[#1A1A1A]">{session.name}</h4>
                      <p className="text-xs text-gray-600 mt-0.5 leading-relaxed font-semibold">{session.detail}</p>
                    </div>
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
