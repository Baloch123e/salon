import { useState } from "react";
import { Calculator, Sparkles, User, Coffee, ArrowRight } from "lucide-react";
import { LUXURY_SERVICES, SERVICE_ARTISTS } from "../data";

interface PricingCalculatorProps {
  selectedServices: string[];
  toggleService: (serviceId: string) => void;
}

export default function PricingCalculator({ selectedServices, toggleService }: PricingCalculatorProps) {
  const [selectedArtistId, setSelectedArtistId] = useState(SERVICE_ARTISTS[2].id); // Default to Salon Artist Sarah
  const [vipSuite, setVipSuite] = useState(false);

  const selectedArtist = SERVICE_ARTISTS.find((a) => a.id === selectedArtistId) || SERVICE_ARTISTS[2];

  // Calculate prices
  const baseMin = LUXURY_SERVICES.filter((s) => selectedServices.includes(s.id)).reduce(
    (acc, curr) => acc + curr.priceMin,
    0
  );
  const baseMax = LUXURY_SERVICES.filter((s) => selectedServices.includes(s.id)).reduce(
    (acc, curr) => acc + curr.priceMax,
    0
  );

  const finalMin = Math.round(baseMin * selectedArtist.priceModifier + (vipSuite ? 10000 : 0));
  const finalMax = Math.round(baseMax * selectedArtist.priceModifier + (vipSuite ? 10000 : 0));

  const handleBookSelected = () => {
    if (selectedServices.length === 0) return;

    const servicesList = LUXURY_SERVICES.filter((s) => selectedServices.includes(s.id))
      .map((s) => `• ${s.name}`)
      .join("\n");

    const text = `Hello Karachi Salon, I would like to book a bespoke luxury treatment sequence:

*Selected Treatments:*
${servicesList}

*Master Designer:* ${selectedArtist.name} (${selectedArtist.role})
*VIP Private Suite:* ${vipSuite ? "Yes, requested (DHA Wing)" : "No, main salon lounge"}
*Estimated Custom Range:* Rs ${finalMin.toLocaleString()} - Rs ${finalMax.toLocaleString()}

Please coordinate with me for slot suggestions. Thank you!`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/923000000000?text=${encodedText}`, "_blank");
  };

  return (
    <section id="estimator" className="py-24 bg-zinc-950 text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(217,119,6,0.03),transparent_60%)]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="block font-mono text-xs text-amber-400 tracking-[0.3em] uppercase">
            Bespoke Customization
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-wide text-white">
            Custom Treatment Planner
          </h2>
          <p className="max-w-xl mx-auto text-xs sm:text-sm text-gray-400 font-light tracking-wide leading-relaxed">
            Select treatments above and customize your elite experience. See standard pricing modify based on master designer level and premium suite options.
          </p>
          <div className="w-16 h-[1px] bg-amber-500/30 mx-auto mt-4" />
        </div>

        {/* Calculator Card */}
        <div className="bg-black/60 border border-white/5 rounded-sm overflow-hidden p-6 sm:p-10 shadow-2xl backdrop-blur-md">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            
            {/* Options Selection (Left Column) */}
            <div className="md:col-span-7 space-y-8">
              
              {/* Selected Services Counter */}
              <div className="space-y-3">
                <span className="block text-xs font-mono tracking-widest text-gray-400 uppercase font-medium">
                  1. Your Custom Services Selection
                </span>
                {selectedServices.length === 0 ? (
                  <div className="border border-dashed border-white/10 rounded-sm p-5 text-center text-xs text-gray-500 font-light">
                    No treatments selected. Use the "Add To Plan" toggle on our services above to design your luxurious custom itinerary!
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {LUXURY_SERVICES.filter((s) => selectedServices.includes(s.id)).map((s) => (
                      <div
                        key={s.id}
                        className="bg-amber-500/10 border border-amber-400/30 text-amber-300 text-[10px] tracking-wider uppercase font-medium px-3 py-1.5 rounded-sm flex items-center space-x-1.5"
                      >
                        <span>{s.name}</span>
                        <button
                          onClick={() => toggleService(s.id)}
                          className="hover:text-white text-amber-500 text-xs font-bold leading-none pl-1 cursor-pointer focus:outline-none"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Artist Select */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-xs font-mono tracking-widest text-gray-400 uppercase">
                  <User className="w-4 h-4 text-amber-400/70" />
                  <span>2. Select Master Designer Level</span>
                </div>
                
                <div className="space-y-3">
                  {SERVICE_ARTISTS.map((artist) => (
                    <div
                      key={artist.id}
                      onClick={() => setSelectedArtistId(artist.id)}
                      className={`border rounded-sm p-4 cursor-pointer flex items-center justify-between transition-all duration-300 ${
                        selectedArtistId === artist.id
                          ? "border-amber-400 bg-amber-500/[0.03]"
                          : "border-white/5 bg-zinc-900/40 hover:border-white/15"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <p className="text-sm font-serif text-white tracking-wide">{artist.name}</p>
                          <span className="text-[9px] bg-amber-500/10 border border-amber-400/30 text-amber-400 font-mono tracking-wider uppercase px-2 py-0.5 rounded-sm">
                            {artist.role}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-500 font-light">
                          {artist.specialty} • {artist.experience}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="block font-mono text-xs text-amber-300">
                          {artist.priceModifier === 1.0 ? "Base Price" : `+${Math.round((artist.priceModifier - 1) * 100)}% Fee`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* VIP suite Add-on */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-xs font-mono tracking-widest text-gray-400 uppercase">
                  <Coffee className="w-4 h-4 text-amber-400/70" />
                  <span>3. Luxury Additions</span>
                </div>

                <label className="flex items-start space-x-3 border border-white/5 bg-zinc-900/20 p-4 rounded-sm cursor-pointer hover:border-white/10 select-none">
                  <input
                    type="checkbox"
                    checked={vipSuite}
                    onChange={(e) => setVipSuite(e.target.checked)}
                    className="mt-1 accent-amber-500 cursor-pointer w-4 h-4"
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-white font-medium tracking-wide">VIP Private Suite Booking</span>
                      <span className="text-[9px] bg-amber-500/15 text-amber-400 px-2 py-0.5 rounded-sm font-mono">
                        + Rs 10,000
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500 font-light mt-0.5 leading-relaxed">
                      Enjoy absolute privacy in our dedicated DHA Clifton private wing. Includes artisan mocktails, gourmet herbal teas, personalized audio controls, and strict anti-paparazzi protocols.
                    </p>
                  </div>
                </label>
              </div>

            </div>

            {/* Price Output Panel (Right Column) */}
            <div className="md:col-span-5 bg-gradient-to-b from-zinc-900/90 to-black border border-white/10 p-6 sm:p-8 rounded-sm flex flex-col justify-between text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-24 h-24 bg-amber-500/[0.02] rounded-full blur-2xl" />
              
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-mono tracking-[0.25em] text-amber-400 uppercase">
                    Your Custom Treatment Quote
                  </span>
                  <div className="w-12 h-[1px] bg-amber-400/30 mx-auto mt-2" />
                </div>

                <div className="space-y-2">
                  <span className="text-[9px] text-gray-500 font-mono uppercase tracking-widest block">
                    Estimated Range (PKR)
                  </span>
                  <p className="font-serif text-3xl sm:text-4xl text-white font-light tracking-wide">
                    {selectedServices.length === 0 ? (
                      "Rs 0"
                    ) : (
                      <>
                        Rs {finalMin.toLocaleString()}
                        <span className="text-sm font-light text-gray-500 mx-2">to</span>
                        Rs {finalMax.toLocaleString()}
                      </>
                    )}
                  </p>
                </div>

                {/* Selected Details summary */}
                <div className="text-left bg-black/40 border border-white/5 rounded-sm p-4 space-y-2.5 text-[11px] text-gray-400 font-light">
                  <div className="flex justify-between">
                    <span>Treatments:</span>
                    <span className="text-white font-medium">{selectedServices.length} selected</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Master Level:</span>
                    <span className="text-white font-medium">{selectedArtist.role}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>VIP Suite:</span>
                    <span className="text-white font-medium">{vipSuite ? "Yes, active" : "No, main lounge"}</span>
                  </div>
                </div>
              </div>

              {/* Book Selected Trigger */}
              <div className="mt-8">
                <button
                  disabled={selectedServices.length === 0}
                  onClick={handleBookSelected}
                  className={`w-full py-4 text-xs font-bold tracking-[0.25em] uppercase rounded-sm flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer ${
                    selectedServices.length === 0
                      ? "bg-zinc-800 text-gray-500 cursor-not-allowed border border-white/5"
                      : "bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black hover:brightness-110 shadow-lg shadow-amber-500/10"
                  }`}
                  id="book-planner-whatsapp-btn"
                >
                  <span>Book Custom Plan on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[9px] text-gray-600 font-light tracking-wider block mt-2.5">
                  Sends complete layout directly to our booking manager.
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
