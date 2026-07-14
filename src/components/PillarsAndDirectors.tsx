import React from "react";
import { Award, Briefcase, GraduationCap, Compass, ShieldCheck, Heart } from "lucide-react";
import { DIRECTORS_DATA, VALUE_PILLARS } from "../data";

export default function PillarsAndDirectors() {
  return (
    <section id="why-join" className="py-20 bg-white border-t border-b border-orange-100 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_50%_-10%,rgba(255,92,0,0.06),transparent)]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Core Vision & Legacy Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#FF5C00] text-xs font-black uppercase tracking-widest font-mono block mb-2">
            A Legacy of 25+ Years in Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A] font-display">
            Dream. Learn. Grow. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5C00] to-orange-600 font-black">
              Transform Your Tomorrow
            </span>
          </h2>
          <p className="mt-4 text-gray-700 text-sm sm:text-base leading-relaxed italic max-w-2xl mx-auto font-medium">
            "Our program helps learners transform into confident, polished, socially intelligent and professionally present individuals who can communicate effectively, lead confidently and create better impressions in every area of life."
          </p>
        </div>

        {/* Directors & Advisors Grid */}
        <div className="mb-20">
          <h3 className="text-xs font-extrabold tracking-widest text-gray-500 uppercase text-center mb-8">
            MEET OUR FOUNDERS & DIRECTORS
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DIRECTORS_DATA.map((director, idx) => (
              <div
                key={idx}
                className="bg-[#FFF8F2] border border-orange-100 rounded-2xl p-6 shadow-md relative overflow-hidden flex flex-col justify-between"
              >
                {/* Decorative background circle */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#FF5C00]/5 rounded-full blur-xl"></div>

                <div className="space-y-4">
                  {/* Avatar Initials Placeholder */}
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#FF5C00] to-orange-500 flex items-center justify-center font-extrabold text-white text-lg shadow-md">
                      {director.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-[#1A1A1A] font-display">
                        {director.name}
                      </h4>
                      <p className="text-xs text-[#FF5C00] font-bold">
                        {director.role}
                      </p>
                    </div>
                  </div>

                  {/* Qualifications badge */}
                  <div className="p-2.5 bg-white rounded-lg border border-orange-100">
                    <p className="text-xs text-gray-700 font-bold flex items-center">
                      <GraduationCap className="w-3.5 h-3.5 mr-1.5 text-[#FF5C00] flex-shrink-0" />
                      {director.credential}
                    </p>
                    <p className="text-[10px] text-gray-500 mt-0.5 flex items-center font-mono font-bold">
                      <Award className="w-3 h-3 mr-1.5 text-[#FF5C00] flex-shrink-0" />
                      {director.experience}
                    </p>
                  </div>

                  {/* Biography */}
                  <p className="text-xs text-gray-600 leading-relaxed font-semibold">
                    {director.bio}
                  </p>
                </div>

                {/* Verification badge */}
                <div className="mt-6 pt-4 border-t border-orange-100 flex items-center justify-between text-[10px] text-gray-500 font-mono font-bold">
                  <span>FACULTY ADVISOR</span>
                  <span className="text-emerald-600 flex items-center font-black">
                    <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-500" /> Verified
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Value Pillars Show */}
        <div className="bg-[#FFF8F2] rounded-3xl border border-orange-100 p-8 sm:p-12">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h3 className="text-xl sm:text-2xl font-black text-[#1A1A1A] font-display">Our Learning Value Pillars</h3>
            <p className="text-xs text-gray-600 mt-2 font-bold">
              Our pedagogical system is structured upon six pillars of learning quality for proven career impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VALUE_PILLARS.map((pillar, idx) => (
              <div
                key={idx}
                className="p-5 bg-white rounded-xl border border-orange-100 hover:border-[#FF5C00]/30 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-[#FF5C00] font-mono text-xs font-black border border-orange-100">
                    0{idx + 1}
                  </div>
                  <h4 className="text-sm font-black text-[#1A1A1A]">{pillar.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed font-semibold">{pillar.desc}</p>
                </div>
                
                <div className="mt-4 pt-2 border-t border-orange-100 text-[10px] text-gray-400 font-mono flex justify-between items-center font-bold">
                  <span>PILLAR APPROVED</span>
                  <Heart className="w-3.5 h-3.5 text-[#FF5C00] fill-[#FF5C00]" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
