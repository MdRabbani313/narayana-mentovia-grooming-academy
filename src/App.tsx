import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProgramsSection from "./components/ProgramsSection";
import Curriculum7D from "./components/Curriculum7D";
import PillarsAndDirectors from "./components/PillarsAndDirectors";
import ScheduleAndLocations from "./components/ScheduleAndLocations";
import InquiryForm from "./components/InquiryForm";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";
import { MessageSquare, Calendar, Award, Compass, Zap } from "lucide-react";
import { MOTTO } from "./data";

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [selectedDuration, setSelectedDuration] = useState("");

  const handleSelectProgram = (programName: string) => {
    setSelectedProgram(programName);
  };

  const handleSelectSlot = (slotName: string) => {
    setSelectedSlot(slotName);
  };

  const handleSelectDuration = (durationName: string) => {
    setSelectedDuration(durationName);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F2] text-[#1A1A1A] font-sans antialiased selection:bg-[#FF5C00] selection:text-white">
      
      {/* 1. Header Navigation */}
      <Navbar />

      {/* 2. Top Banner / Notification Ribbon to drive immediate urgency */}
      <div className="bg-[#FF5C00] text-white py-2 px-4 text-center text-xs font-black uppercase tracking-widest mt-16 sm:mt-18 z-40 relative">
        <div className="max-w-7xl mx-auto flex items-center justify-center space-x-2">
          <span className="bg-white text-[#FF5C00] text-[9px] px-1.5 py-0.5 rounded font-mono font-extrabold">ADMISSION BONUS</span>
          <span>Register Today & Get a Free 1-on-1 Personality Diagnostic Audit!</span>
        </div>
      </div>

      {/* 3. Hero Section (Catchy Title & Instant CTAs) */}
      <Hero />

      {/* 4. Quick Highlights Section */}
      <section className="bg-white border-t border-b border-orange-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[10px] sm:text-xs font-black text-[#FF5C00] uppercase tracking-widest mb-4">
            A Premium Transformation Model Trusted Across Raipur
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 text-gray-700">
            <div className="flex items-center space-x-2">
              <span className="text-[#FF5C00] font-extrabold text-lg">★</span>
              <span className="text-xs sm:text-sm font-bold text-[#1A1A1A]">100+ Interactive Activities</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[#FF5C00] font-extrabold text-lg">★</span>
              <span className="text-xs sm:text-sm font-bold text-[#1A1A1A]">100+ Practical Grammar Labs</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[#FF5C00] font-extrabold text-lg">★</span>
              <span className="text-xs sm:text-sm font-bold text-[#1A1A1A]">Extempore & Public Speaking Drills</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[#FF5C00] font-extrabold text-lg">★</span>
              <span className="text-xs sm:text-sm font-bold text-[#1A1A1A]">Dedicated GDPI Mock Arenas</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Founders & Core Pillars */}
      <PillarsAndDirectors />

      {/* 6. Customized Programs Section (Tabs with selection triggers) */}
      <ProgramsSection onSelectProgram={handleSelectProgram} />

      {/* 7. 7 Dimensions and Special Advice Sessions */}
      <Curriculum7D />

      {/* 8. Locations, Raipur Campuses, slots & durations selection */}
      <ScheduleAndLocations
        onSelectSlot={handleSelectSlot}
        onSelectDuration={handleSelectDuration}
      />

      {/* 9. Interactive Conversion Form (prefilled using selections) */}
      <InquiryForm
        selectedProgram={selectedProgram}
        selectedSlot={selectedSlot}
        selectedDuration={selectedDuration}
      />

      {/* 10. Sticky / Floating WhatsApp assistant */}
      <FloatingWhatsApp />

      {/* 11. Footer with full corporate & local info */}
      <Footer />

    </div>
  );
}
