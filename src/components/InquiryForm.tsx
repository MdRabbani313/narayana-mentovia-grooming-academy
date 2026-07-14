import React, { useState, useEffect } from "react";
import { Send, CheckCircle, MessageSquare, ShieldCheck, HelpCircle, Users, Trash2 } from "lucide-react";
import { PROGRAMS_DATA, COURSE_DURATIONS, CLASS_SLOTS } from "../data";
import { InquiryFormData } from "../types";

interface InquiryFormProps {
  selectedProgram: string;
  selectedSlot: string;
  selectedDuration: string;
}

export default function InquiryForm({ selectedProgram, selectedSlot, selectedDuration }: InquiryFormProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: "",
    phone: "",
    program: "",
    mode: "Offline",
    duration: "",
    preferredSlot: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [submissionsList, setSubmissionsList] = useState<InquiryFormData[]>([]);

  // Pre-populate fields when they are selected in other parts of the page
  useEffect(() => {
    if (selectedProgram) {
      setFormData((prev) => ({ ...prev, program: selectedProgram }));
    }
  }, [selectedProgram]);

  useEffect(() => {
    if (selectedSlot) {
      setFormData((prev) => ({ ...prev, preferredSlot: selectedSlot }));
    }
  }, [selectedSlot]);

  useEffect(() => {
    if (selectedDuration) {
      setFormData((prev) => ({ ...prev, duration: selectedDuration }));
    }
  }, [selectedDuration]);

  // Load existing inquiries from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("mentovia_inquiries");
    if (saved) {
      try {
        setSubmissionsList(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleModeChange = (mode: "Online" | "Offline") => {
    setFormData((prev) => ({ ...prev, mode }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      alert("Please provide your Name and Contact Phone number.");
      return;
    }

    // Save submission locally
    const newList = [formData, ...submissionsList];
    setSubmissionsList(newList);
    localStorage.setItem("mentovia_inquiries", JSON.stringify(newList));
    setSubmitted(true);
  };

  const triggerWhatsAppRedirect = () => {
    const textMessage = `Hi Narayana Mentovia Academy!
I want to register my interest through your landing page:

👤 Name: ${formData.fullName}
📞 Phone: ${formData.phone}
🎓 Program: ${formData.program || "Not Specified"}
📚 Learning Mode: ${formData.mode}
⏳ Duration: ${formData.duration || "Not Specified"}
🕒 Class Slot: ${formData.preferredSlot || "Not Specified"}
💬 Message: ${formData.message || "None"}

Please confirm availability!`;

    const encoded = encodeURIComponent(textMessage);
    window.open(`https://api.whatsapp.com/send?phone=917000401020&text=${encoded}`, "_blank");
  };

  const handleResetForm = () => {
    setFormData({
      fullName: "",
      phone: "",
      program: "",
      mode: "Offline",
      duration: "",
      preferredSlot: "",
      message: ""
    });
    setSubmitted(false);
  };

  const handleDeleteSubmission = (idx: number) => {
    const newList = submissionsList.filter((_, i) => i !== idx);
    setSubmissionsList(newList);
    localStorage.setItem("mentovia_inquiries", JSON.stringify(newList));
  };

  return (
    <section id="inquiry-form-section" className="py-20 bg-white border-t border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* LEFT: Vibrant Call to Action Pitch */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full text-emerald-600 text-xs font-black uppercase font-mono">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping mr-1"></span>
                <span>Inquiries Open Now</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-black text-[#1A1A1A] font-display leading-tight">
                Secure Your Slot & Transform Your Presence Today!
              </h2>
              
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-bold">
                Our seats fill up fast because we provide personalized, small-group attention with comprehensive video recording feedback. Submit this quick inquiry to check eligibility and secure your slot today.
              </p>

              {/* Instant benefits inside list */}
              <ul className="space-y-3.5 text-gray-600">
                <li className="flex items-center space-x-3 text-xs sm:text-sm font-bold">
                  <span className="w-5 h-5 rounded bg-orange-100 flex items-center justify-center text-[#FF5C00] font-black">★</span>
                  <span><strong className="text-[#1A1A1A] font-black">FREE</strong> 1-on-1 Confidence & Speech diagnostic audit</span>
                </li>
                <li className="flex items-center space-x-3 text-xs sm:text-sm font-bold">
                  <span className="w-5 h-5 rounded bg-orange-100 flex items-center justify-center text-[#FF5C00] font-black">★</span>
                  <span>Instant callback from Nidhi Agrawal or Manoj Verma</span>
                </li>
                <li className="flex items-center space-x-3 text-xs sm:text-sm font-bold">
                  <span className="w-5 h-5 rounded bg-orange-100 flex items-center justify-center text-[#FF5C00] font-black">★</span>
                  <span>Full access to weekend labs & personality audit logs</span>
                </li>
              </ul>
            </div>

            {/* Local submissions list showcase */}
            {submissionsList.length > 0 && (
              <div className="mt-8 p-4 bg-[#FFF8F2] border border-orange-100 rounded-2xl shadow-sm">
                <h3 className="text-xs font-black text-[#1A1A1A] uppercase tracking-widest flex items-center justify-between">
                  <span>Recent Offline Leads Saved ({submissionsList.length})</span>
                  <span className="text-[10px] bg-white border border-orange-100 px-2 py-0.5 rounded font-mono text-[#FF5C00] lowercase font-bold">local session storage</span>
                </h3>
                <div className="mt-3 space-y-2 max-h-40 overflow-y-auto">
                  {submissionsList.map((lead, idx) => (
                    <div key={idx} className="p-2.5 bg-white rounded-lg border border-orange-100 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-black text-[#1A1A1A]">{lead.fullName}</p>
                        <p className="text-[10px] text-gray-500 font-bold">Prog: {lead.program || "Not set"} | {lead.mode}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => {
                            setFormData(lead);
                            setSubmitted(false);
                          }}
                          className="text-[10px] text-[#FF5C00] hover:underline cursor-pointer font-black"
                        >
                          Load
                        </button>
                        <button
                          onClick={() => handleDeleteSubmission(idx)}
                          className="text-gray-400 hover:text-red-500 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Beautiful Vibrant Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-orange-200 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FF5C00]"></div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-black text-gray-700 uppercase tracking-wider mb-1">
                        Full Name <span className="text-[#FF5C00]">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full bg-[#FFF8F2] border border-orange-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#1A1A1A] placeholder-gray-400 focus:outline-none focus:border-[#FF5C00] font-semibold"
                        required
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-black text-gray-700 uppercase tracking-wider mb-1">
                        Contact Phone Number <span className="text-[#FF5C00]">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. +91 70004 01020"
                        className="w-full bg-[#FFF8F2] border border-orange-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#1A1A1A] placeholder-gray-400 focus:outline-none focus:border-[#FF5C00] font-semibold"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Program Selection */}
                    <div>
                      <label className="block text-xs font-black text-gray-700 uppercase tracking-wider mb-1">
                        Select Academy Program
                      </label>
                      <select
                        name="program"
                        value={formData.program}
                        onChange={handleChange}
                        className="w-full bg-[#FFF8F2] border border-orange-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#1A1A1A] focus:outline-none focus:border-[#FF5C00] cursor-pointer font-semibold"
                      >
                        <option value="">-- Choose Program --</option>
                        {PROGRAMS_DATA.map((prog, idx) => (
                          <option key={idx} value={prog.title}>
                            {prog.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Duration Selection */}
                    <div>
                      <label className="block text-xs font-black text-gray-700 uppercase tracking-wider mb-1">
                        Preferred Course Duration
                      </label>
                      <select
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        className="w-full bg-[#FFF8F2] border border-orange-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#1A1A1A] focus:outline-none focus:border-[#FF5C00] cursor-pointer font-semibold"
                      >
                        <option value="">-- Choose Duration --</option>
                        {COURSE_DURATIONS.map((dur, idx) => (
                          <option key={idx} value={dur}>
                            {dur}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Mode Selector (Online/Offline) */}
                  <div>
                    <label className="block text-xs font-black text-gray-700 uppercase tracking-wider mb-1.5">
                      Training Delivery Mode
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleModeChange("Offline")}
                        className={`py-2.5 rounded-xl text-xs sm:text-sm font-black tracking-wide border cursor-pointer transition ${
                          formData.mode === "Offline"
                            ? "bg-[#FF5C00] border-[#FF5C00] text-white shadow-lg shadow-[#FF5C00]/15"
                            : "bg-[#FFF8F2] border-orange-200 text-gray-600 hover:text-gray-800"
                        }`}
                      >
                        🏢 Offline (Raipur Campus)
                      </button>
                      
                      <button
                        type="button"
                        onClick={() => handleModeChange("Online")}
                        className={`py-2.5 rounded-xl text-xs sm:text-sm font-black tracking-wide border cursor-pointer transition ${
                          formData.mode === "Online"
                            ? "bg-[#FF5C00] border-[#FF5C00] text-white shadow-lg shadow-[#FF5C00]/15"
                            : "bg-[#FFF8F2] border-orange-200 text-gray-600 hover:text-gray-800"
                        }`}
                      >
                        🌐 Online Live Class
                      </button>
                    </div>
                  </div>

                  {/* Slot Selection */}
                  <div>
                    <label className="block text-xs font-black text-gray-700 uppercase tracking-wider mb-1">
                      Preferred Daily Timing Slot
                    </label>
                    <select
                      name="preferredSlot"
                      value={formData.preferredSlot}
                      onChange={handleChange}
                      className="w-full bg-[#FFF8F2] border border-orange-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#1A1A1A] focus:outline-none focus:border-[#FF5C00] cursor-pointer font-semibold"
                    >
                      <option value="">-- Select Preferred Slot --</option>
                      {CLASS_SLOTS.map((slot) => (
                        <option key={slot.id} value={`${slot.id} (${slot.time})`}>
                          {slot.id}: {slot.time} ({slot.period})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message/Comments */}
                  <div>
                    <label className="block text-xs font-black text-gray-700 uppercase tracking-wider mb-1">
                      Your Inquiries or Specific Goals (Optional)
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="e.g. I want to build confidence and prepare for job placements..."
                      className="w-full bg-[#FFF8F2] border border-orange-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#1A1A1A] placeholder-gray-400 focus:outline-none focus:border-[#FF5C00] resize-none font-semibold"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#FF5C00] hover:bg-[#e05100] text-white font-black py-4 px-6 rounded-xl shadow-lg transition-all duration-300 text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-white" />
                    <span>Secure My Consultation Slot</span>
                  </button>

                  <div className="flex items-center justify-center space-x-2 text-[10px] sm:text-xs text-gray-500 pt-2 text-center font-semibold">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Your privacy is 100% guarded. No spam calls.</span>
                  </div>
                </form>
              ) : (
                /* Post Submission Card - High Conversion Hook */
                <div className="text-center py-8 space-y-6 animate-scale-in">
                  <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-black text-[#1A1A1A] font-display">Inquiry Registered Locally!</h3>
                    <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto font-bold">
                      Thank you, <strong className="text-[#FF5C00] font-black">{formData.fullName}</strong>. To guarantee an immediate slot assignment, forward your prefilled selection directly to our team via WhatsApp:
                    </p>
                  </div>

                  <div className="p-4 bg-[#FFF8F2] rounded-2xl border border-orange-100 space-y-2.5 text-left text-xs max-w-sm mx-auto">
                    <p className="text-gray-500 font-bold"><strong>Summary of Selection:</strong></p>
                    <p className="text-gray-800 font-black">🎓 Program: {formData.program || "Not set"}</p>
                    <p className="text-gray-800 font-black">🕒 Class Slot: {formData.preferredSlot || "Not set"}</p>
                    <p className="text-gray-800 font-black">🏢 Mode: {formData.mode}</p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <button
                      onClick={triggerWhatsAppRedirect}
                      className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-black py-4 px-6 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center space-x-3 cursor-pointer"
                    >
                      <MessageSquare className="w-5 h-5 fill-white text-[#25D366]" />
                      <span className="text-xs sm:text-sm uppercase tracking-wide">FORWARD TO WHATSAPP DIRECTLY</span>
                    </button>

                    <button
                      onClick={handleResetForm}
                      className="text-xs text-[#FF5C00] hover:underline cursor-pointer font-black"
                    >
                      Fill another inquiry
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
