import React from "react";
import { Mail, Globe, Phone, MapPin, Award, CheckCircle } from "lucide-react";
import { MOTTO } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-gray-400 pt-16 pb-8 border-t border-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Column 1: Brand Pitch */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-[#FF5C00] flex items-center justify-center font-black text-white text-sm">
                ॐ M
              </div>
              <div>
                <span className="text-base font-black tracking-tight text-white font-display">
                  NARAYANA MENTOVIA
                </span>
                <p className="text-[10px] text-gray-400 tracking-wider uppercase font-sans font-bold">
                  Grooming Academy
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed font-sans max-w-sm font-bold">
              Empowering Communication, Enriching Personality. A legacy of over 25 years of excellence transforming fresh graduates, job seekers, working professionals, and elite families into charismatic leaders.
            </p>

            <div className="flex items-center space-x-2 text-xs text-[#FF5C00] font-black">
              <Award className="w-4 h-4 text-[#FF5C00]" />
              <span>Transforming Students into Charismatic Professionals</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white text-xs font-black uppercase tracking-widest border-l-2 border-[#FF5C00] pl-2">
              Academy Links
            </h4>
            <ul className="space-y-2 text-xs font-bold text-gray-300 font-sans">
              <li>
                <a href="#why-join" className="hover:text-[#FF5C00] transition">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-[#FF5C00] transition">
                  Transformation Programs
                </a>
              </li>
              <li>
                <a href="#curriculum-7d" className="hover:text-[#FF5C00] transition">
                  7-Dimensional Curriculum
                </a>
              </li>
              <li>
                <a href="#expert-sessions" className="hover:text-[#FF5C00] transition">
                  Domain Advice Labs
                </a>
              </li>
              <li>
                <a href="#locations" className="hover:text-[#FF5C00] transition">
                  Centers & Timing Slots
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-xs font-black uppercase tracking-widest border-l-2 border-[#FF5C00] pl-2">
              Instant Contact Numbers
            </h4>
            <ul className="space-y-2.5 text-xs font-bold text-gray-300 font-sans">
              <li className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#FF5C00]" />
                <a href="tel:+917000401020" className="hover:text-white transition font-black text-gray-200">
                  +91 70004 01020 (Primary Inquiry)
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-gray-500" />
                <a href="tel:9340207086" className="hover:text-white transition">
                  9340207086 (Raipur Support)
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-gray-500" />
                <a href="tel:9981783505" className="hover:text-white transition">
                  9981783505 (Admissions)
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-gray-500" />
                <a href="tel:9589293939" className="hover:text-white transition">
                  9589293939 (Corporate desk)
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Digital info */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white text-xs font-black uppercase tracking-widest border-l-2 border-[#FF5C00] pl-2">
              Digital Handles
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start space-x-2">
                <Mail className="w-4 h-4 text-[#FF5C00] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Academic Support Email</p>
                  <a href="mailto:mentoviaacademy@gmail.com" className="hover:text-white transition font-black text-gray-300">
                    mentoviaacademy@gmail.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <Globe className="w-4 h-4 text-[#FF5C00] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Official Website</p>
                  <a
                    href="https://www.mentoviaacademy.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition font-black text-gray-300 underline"
                  >
                    www.mentoviaacademy.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-[#FF5C00] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Social Media Username</p>
                  <span className="text-gray-300 font-bold">Narayana Mentovia Grooming Academy</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Raipur Centers List Banner */}
        <div className="border-t border-b border-gray-800 py-6 my-8 text-center bg-black/20 p-4 rounded-xl">
          <p className="text-xs font-black text-gray-200 uppercase tracking-wider mb-2 flex items-center justify-center">
            <MapPin className="w-3.5 h-3.5 mr-1.5 text-[#FF5C00]" />
            Raipur Campus Network
          </p>
          <p className="text-[11px] text-gray-400 max-w-3xl mx-auto leading-relaxed font-bold">
            Devendra Nagar (Kidzee Campus) • Katora Talab (Nanhe Dream Campus) • Sunder Nagar (Gajanan Education Academy) • Shankar Nagar (Gomti Tower) • Samta Colony (GE Road)
          </p>
        </div>

        {/* Final Copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 space-y-3 sm:space-y-0 font-bold">
          <p>© {currentYear} Narayana Mentovia Grooming Academy. All rights reserved.</p>
          <p className="flex items-center text-[10px] uppercase font-mono">
            <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
            Optimized for Social Media Conversion ads
          </p>
        </div>

      </div>
    </footer>
  );
}
