import React from "react";
import { MapPin, Clock, Calendar, ArrowRight, Building, HelpCircle } from "lucide-react";
import { RAIPUR_CENTERS, CLASS_SLOTS, COURSE_DURATIONS } from "../data";

interface ScheduleAndLocationsProps {
  onSelectSlot: (slotName: string) => void;
  onSelectDuration: (duration: string) => void;
}

export default function ScheduleAndLocations({ onSelectSlot, onSelectDuration }: ScheduleAndLocationsProps) {
  
  const handleSelectSlot = (slotTime: string, slotId: string) => {
    onSelectSlot(`${slotId} (${slotTime})`);
    const el = document.getElementById("inquiry-form-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectDuration = (duration: string) => {
    onSelectDuration(duration);
    const el = document.getElementById("inquiry-form-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="locations" className="py-20 bg-[#FFF8F2] text-[#1A1A1A] relative">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-200/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-orange-100 border border-orange-200 px-3 py-1 rounded-full text-[#FF5C00] text-xs font-black tracking-wider uppercase mb-3">
            <span>Locations & Schedules</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-display">
            Convenient Centers & Flexible Slots
          </h2>
          <p className="mt-3 text-gray-600 text-sm sm:text-base font-bold">
            Attend offline at our state-of-the-art classrooms or join live online from anywhere. Choose a timing slot that fits your lifestyle.
          </p>
        </div>

        {/* 2 Column Layout: Left (Locations/Addresses), Right (Schedules/Durations) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT: Locations & Campus details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Admin Office */}
            <div className="bg-white border border-orange-200 rounded-2xl p-6 relative shadow-sm">
              <div className="absolute top-4 right-4 bg-[#FF5C00] text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded">
                Admin Office
              </div>
              <div className="flex items-start space-x-3.5">
                <Building className="w-5 h-5 text-[#FF5C00] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-base font-black text-[#1A1A1A]">Maharaja Apartment Campus</h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed font-semibold">
                    2nd floor, Maharaja Apartment, Chowk, beside Haldiram Restaurant, Sector 1, Shankar Nagar, Raipur, Chhattisgarh 492004
                  </p>
                  <p className="text-[10px] text-gray-400 mt-2 font-mono font-bold">Visiting Hours: 8:00 AM to 8:00 PM</p>
                </div>
              </div>
            </div>

            {/* Raipur Centers (Devendra, Katora Talab, Sunder, Shankar, Samta) */}
            <div className="bg-white border border-orange-100 rounded-2xl p-6 space-y-4 shadow-sm">
              <h3 className="text-sm font-black uppercase tracking-wider text-[#1A1A1A] border-b border-orange-100 pb-2">
                Our Raipur Neighborhood Centers
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {RAIPUR_CENTERS.map((center, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-orange-50/30 rounded-xl border border-orange-100 hover:border-[#FF5C00]/30 transition-all"
                  >
                    <p className="text-xs font-black text-[#FF5C00] flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-[#FF5C00]" />
                      {center.name}
                    </p>
                    <p className="text-[10px] text-gray-600 mt-0.5 ml-4.5 font-bold">
                      {center.campus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Corporate Offices (Delhi, Pune) */}
            <div className="bg-white border border-orange-100 rounded-2xl p-6 space-y-4 shadow-sm">
              <h3 className="text-sm font-black uppercase tracking-wider text-[#1A1A1A] border-b border-orange-100 pb-2">
                Our Corporate Offices
              </h3>
              <div className="space-y-3.5">
                <div>
                  <h4 className="text-xs font-black text-gray-800">Pune Corporate Address:</h4>
                  <p className="text-xs text-gray-600 leading-relaxed mt-0.5 font-bold">
                    B-12, 2nd Floor, Sulaxmi Society, Pratik Nagar, Vishrantwadi, Pune - 411006
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-800">Delhi Corporate Address:</h4>
                  <p className="text-xs text-gray-600 leading-relaxed mt-0.5 font-bold">
                    Tower: B-12, Flat No: 707, Eco Village-1, Supertech, Noida Extension (Greater Noida West), Landmark: Near Panchmukhi Hanuman Mandir
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT: Course Durations & Class slots */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Durations list */}
            <div className="bg-white border border-orange-100 rounded-2xl p-6 shadow-sm">
              <h3 className="text-sm font-black uppercase tracking-wider text-[#1A1A1A] border-b border-orange-100 pb-3 mb-4 flex items-center justify-between">
                <span>Available Course Durations</span>
                <Calendar className="w-4 h-4 text-[#FF5C00]" />
              </h3>
              <div className="flex flex-wrap gap-2">
                {COURSE_DURATIONS.map((dur, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectDuration(dur)}
                    className="px-3 py-2 bg-orange-50 hover:bg-[#FF5C00] hover:text-white text-xs font-black rounded-lg border border-orange-100 transition cursor-pointer flex items-center space-x-1.5 text-[#FF5C00]"
                  >
                    <span>{dur}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-gray-400 mt-3 font-bold italic">
                *Click on any program duration to select it directly for your reservation form.
              </p>
            </div>

            {/* Class Slots Grid */}
            <div className="bg-white border border-orange-100 rounded-2xl p-6 shadow-sm">
              <h3 className="text-sm font-black uppercase tracking-wider text-[#1A1A1A] border-b border-orange-100 pb-3 mb-4 flex items-center justify-between">
                <span>Daily Training Schedule Slots</span>
                <Clock className="w-4 h-4 text-[#FF5C00]" />
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CLASS_SLOTS.map((slot) => (
                  <div
                    key={slot.id}
                    className="p-3 bg-orange-50/30 border border-orange-100 rounded-xl hover:border-[#FF5C00]/30 transition-all group flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="text-xs font-black text-[#FF5C00]">{slot.id}</span>
                        <span className="text-[9px] bg-white text-gray-500 border border-orange-100 px-1 py-0.2 rounded font-bold">
                          {slot.period}
                        </span>
                      </div>
                      <p className="text-xs font-black text-[#1A1A1A] mt-1">{slot.time}</p>
                    </div>
                    
                    <button
                      onClick={() => handleSelectSlot(slot.time, slot.id)}
                      className="px-2.5 py-1.5 bg-white group-hover:bg-[#FF5C00] group-hover:text-white text-[10px] font-black text-[#FF5C00] rounded-lg border border-orange-200 transition cursor-pointer"
                    >
                      Select
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-orange-100 flex items-center justify-between text-[11px] text-gray-500 font-bold">
                <span>📚 <strong>Offline & Online</strong> modes run concurrently</span>
                <span className="text-[#FF5C00] font-black">1.5 Hr Slots</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
