import { useState, FormEvent } from "react";
import { Sparkles, Calendar, Heart, Shield, CheckCircle2 } from "lucide-react";
import { BRAND_ASSETS } from "../data";

export default function BridalDesk() {
  const [bridalName, setBridalName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("Just Me");
  const [bridalPreferences, setBridalPreferences] = useState("");

  const handleBridalSubmit = (e: FormEvent) => {
    e.preventDefault();

    const text = `Hello Karachi Salon, I am planning my wedding and would love to reserve your Elite Bridal Makeup Package.

*Bride Name:* ${bridalName || "Unspecified"}
*Wedding Date:* ${eventDate || "TBD"}
*Guest Count (Bridal Party):* ${guestCount}
*Custom Aesthetic / Notes:* ${bridalPreferences || "Traditional & Dewy"}

Please let me know if Madame Amara is available for this date. Thank you!`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/923000000000?text=${encodedText}`, "_blank");
  };

  const steps = [
    {
      num: "01",
      title: "Private Haute Trial",
      desc: "A full premium trial with Madame Amara inside our secure Clifton suite to customize and perfect your base tone, lashes, and draping structure.",
    },
    {
      num: "02",
      title: "Dermal Prep Program",
      desc: "Custom medical-grade hydrating oxygen facials scheduled 72 hours prior to ensure flawless, high-definition makeup adherence.",
    },
    {
      num: "03",
      title: "Wedding Day Concierge",
      desc: "Exclusive private wing access with complete gourmet refreshment service, jewelry locking support, and professional dressing assistants.",
    },
  ];

  return (
    <section id="bridal-desk" className="py-24 bg-black text-white relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/[0.01] rounded-full blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner container */}
        <div className="bg-zinc-950 border border-amber-500/10 rounded-sm overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Image side (Col 5) */}
            <div className="lg:col-span-5 relative min-h-[350px] lg:min-h-auto">
              <img
                src={BRAND_ASSETS.bridal}
                alt="Elite South Asian Bride Karachi"
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-zinc-950" />
              
              <div className="absolute bottom-8 left-8 right-8 lg:hidden">
                <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-amber-400">
                  Haute Bridal Mastery
                </span>
                <h3 className="font-serif text-2xl text-white font-medium mt-1">
                  Karachi's Royal Weddings
                </h3>
              </div>
            </div>

            {/* Details & Form side (Col 7) */}
            <div className="lg:col-span-7 p-8 sm:p-12 md:p-16 space-y-10">
              
              {/* Header */}
              <div className="space-y-3">
                <span className="hidden lg:inline-block font-mono text-xs text-amber-400 tracking-[0.3em] uppercase">
                  Haute Bridal Mastery
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-wide leading-tight">
                  The Elite <span className="italic text-amber-300">Bridal Sanctuary</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed tracking-wide">
                  Designed for the discerning bride who demands absolute perfection. Secure Madame Amara's personal scheduling for high-definition contouring, royal jewelry placement, and premium draping.
                </p>
                <div className="w-16 h-[1px] bg-amber-400/30 mt-4" />
              </div>

              {/* Progress Steps */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {steps.map((step) => (
                  <div key={step.num} className="space-y-2 border-t border-white/5 pt-4">
                    <span className="block font-mono text-xs text-amber-400 font-medium">
                      {step.num}
                    </span>
                    <h4 className="font-serif text-xs uppercase tracking-widest text-white">
                      {step.title}
                    </h4>
                    <p className="text-[10px] text-gray-500 font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quick Inquiry Form */}
              <div className="bg-black/60 border border-white/5 p-6 rounded-sm space-y-6">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase flex items-center space-x-2">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span>Check Date Availability</span>
                  </span>
                  <span className="text-[9px] bg-amber-500/10 border border-amber-400/20 text-amber-400 font-mono px-2 py-0.5 rounded-sm">
                    Premium VIP Desk
                  </span>
                </div>

                <form onSubmit={handleBridalSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Bride name */}
                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-mono tracking-wider text-gray-500 uppercase">
                      Bride's Name
                    </label>
                    <input
                      type="text"
                      value={bridalName}
                      onChange={(e) => setBridalName(e.target.value)}
                      placeholder="e.g. Mahira Sheikh"
                      required
                      className="w-full bg-zinc-900 border border-white/5 focus:border-amber-400/40 rounded-sm py-2 px-3 text-xs text-white focus:outline-none placeholder-gray-700"
                    />
                  </div>

                  {/* Wedding date */}
                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-mono tracking-wider text-gray-500 uppercase">
                      Expected Wedding Date
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      required
                      className="w-full bg-zinc-900 border border-white/5 focus:border-amber-400/40 rounded-sm py-2 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>

                  {/* Bridal party size */}
                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-mono tracking-wider text-gray-500 uppercase">
                      Bridal Party Size
                    </label>
                    <select
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/5 focus:border-amber-400/40 rounded-sm py-2 px-3 text-xs text-white focus:outline-none"
                    >
                      <option value="Just Me">Just Me (The Bride)</option>
                      <option value="Bride + 2 Bridesmaids">Bride + 2 Bridesmaids</option>
                      <option value="Bride + 5 Guests">Bride + 5 Guests</option>
                      <option value="Complete Royal Entourage (6+)">Complete Royal Entourage (6+)</option>
                    </select>
                  </div>

                  {/* Aesthetic style */}
                  <div className="space-y-1.5">
                    <label className="block text-[9px] font-mono tracking-wider text-gray-500 uppercase">
                      Aesthetic Theme
                    </label>
                    <input
                      type="text"
                      value={bridalPreferences}
                      onChange={(e) => setBridalPreferences(e.target.value)}
                      placeholder="e.g. Royal Traditional, Mughal Matte, Luminous Dewy"
                      className="w-full bg-zinc-900 border border-white/5 focus:border-amber-400/40 rounded-sm py-2 px-3 text-xs text-white focus:outline-none placeholder-gray-700"
                    />
                  </div>

                  {/* Full width button */}
                  <div className="sm:col-span-2 pt-2">
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-black font-semibold text-xs py-3.5 rounded-sm uppercase tracking-[0.2em] hover:brightness-110 transition-all cursor-pointer flex items-center justify-center space-x-2"
                      id="bridal-form-submit-btn"
                    >
                      <Sparkles className="w-4 h-4 animate-pulse" />
                      <span>Inquire Availability on WhatsApp</span>
                    </button>
                    <div className="flex justify-center space-x-4 mt-3 text-[9px] text-gray-500 font-light">
                      <span className="flex items-center"><Shield className="w-3 h-3 text-amber-500/50 mr-1" /> Completely Confidential</span>
                      <span className="flex items-center"><CheckCircle2 className="w-3 h-3 text-amber-500/50 mr-1" /> Priority Trial Booking</span>
                    </div>
                  </div>
                </form>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
