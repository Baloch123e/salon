import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import PricingCalculator from "./components/PricingCalculator";
import AIConsultant from "./components/AIConsultant";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import BridalDesk from "./components/BridalDesk";
import { Phone, MapPin, Mail, Clock, Sparkles, MessageSquare, ShieldCheck, Heart } from "lucide-react";

export default function App() {
  // Global synchronized state for custom treatment planner
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "bridal-makeup",
    "hair-styling",
  ]);

  const toggleService = (serviceId: string) => {
    setSelectedServices((prev) => {
      if (prev.includes(serviceId)) {
        return prev.filter((id) => id !== serviceId);
      } else {
        return [...prev, serviceId];
      }
    });
  };

  return (
    <div className="bg-black text-white min-h-screen relative font-sans selection:bg-amber-400 selection:text-black">
      {/* High-End Global Aesthetic Scrims */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50 border-[12px] border-zinc-950/20" />
      
      {/* Background Ambience Lines */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:64px_64px] z-0" />

      {/* Navigation Header */}
      <Navbar />

      {/* Interactive Sections */}
      <main className="relative z-10">
        
        {/* 1. Hero Cover */}
        <Hero />

        {/* 2. Narrative and Philosophy */}
        <About />

        {/* 3. Luxury Interactive Services */}
        <Services selectedServices={selectedServices} toggleService={toggleService} />

        {/* 4. Custom Calculator & Estimate Flow */}
        <PricingCalculator selectedServices={selectedServices} toggleService={toggleService} />

        {/* 5. Live AI Beauty Consultation Assistant */}
        <AIConsultant />

        {/* 6. Elite Bridal Desk */}
        <BridalDesk />

        {/* 7. Lookbook Visual Portfolio */}
        <Gallery />

        {/* 8. Verified Commendations */}
        <Testimonials />

        {/* 9. Premium Contacts & Conversions */}
        <section id="contact" className="py-24 bg-zinc-950 text-white relative border-t border-white/5">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/[0.01] rounded-full blur-[150px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
              
              {/* Contact Information (Col 5) */}
              <div className="lg:col-span-5 space-y-10">
                <div className="space-y-3">
                  <span className="block font-mono text-xs text-amber-400 tracking-[0.3em] uppercase">
                    The Concierge Desk
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl tracking-wide text-white">
                    Private Consultations & Reservations
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed tracking-wide">
                    Our Clifton sanctuary operates strictly by prior arrangement to guarantee complete privacy, custom attention, and sterile environments. Complete our forms, or connect with our concierge manager directly via high-priority WhatsApp.
                  </p>
                  <div className="w-16 h-[1px] bg-amber-400/30 mt-4" />
                </div>

                {/* Info Blocks */}
                <div className="space-y-6">
                  
                  {/* Address */}
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-white/[0.02] border border-white/5 text-amber-400 rounded-sm">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                        The Sanctuary Address
                      </span>
                      <p className="text-sm text-white font-medium tracking-wide mt-0.5">
                        DHA Phase VI, Clifton Wing
                      </p>
                      <p className="text-xs text-gray-400 font-light">
                        Karachi, Pakistan
                      </p>
                    </div>
                  </div>

                  {/* Hotlines */}
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-white/[0.02] border border-white/5 text-amber-400 rounded-sm">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                        Direct Reservation Line
                      </span>
                      <p className="text-sm text-white font-medium tracking-wide mt-0.5 hover:text-amber-300 transition-colors">
                        <a href="tel:+923000000000">+92 300 0000000</a>
                      </p>
                      <p className="text-xs text-gray-400 font-light">
                        WhatsApp available 24/7 for VIPs
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-white/[0.02] border border-white/5 text-amber-400 rounded-sm">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                        Serene Operational Hours
                      </span>
                      <p className="text-sm text-white font-medium tracking-wide mt-0.5">
                        Mon – Sun: 11:00 AM – 8:00 PM
                      </p>
                      <p className="text-xs text-gray-400 font-light">
                        Special bridal extensions available on request
                      </p>
                    </div>
                  </div>

                </div>

                {/* Social Pillars */}
                <div className="pt-6 border-t border-white/5 space-y-3">
                  <span className="block text-[9px] font-mono tracking-widest text-gray-500 uppercase">
                    Connect Internationally
                  </span>
                  <div className="flex items-center space-x-4 text-xs font-light tracking-widest text-gray-400 uppercase">
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                      Instagram
                    </a>
                    <span className="text-zinc-800">•</span>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                      Facebook
                    </a>
                    <span className="text-zinc-800">•</span>
                    <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                      Pinterest
                    </a>
                  </div>
                </div>

              </div>

              {/* Direct WhatsApp Call to Action Card (Col 7) */}
              <div className="lg:col-span-7 bg-black border border-amber-500/10 p-8 sm:p-12 rounded-sm shadow-2xl space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/[0.03] rounded-full blur-2xl" />
                
                <div className="space-y-4">
                  <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-400/20 px-3 py-1 rounded-full text-[10px] tracking-wider uppercase text-amber-400 font-mono">
                    <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                    <span>Instant Booking Dispatch</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-white font-light tracking-wide leading-tight">
                    Prefer direct human coordination?
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed tracking-wide">
                    Skip all inputs and open a private WhatsApp messaging thread directly with our Clifton Salon Manager. We will accommodate your timing requests, advise on artist tiers, and arrange high-end catering refreshments for your visit.
                  </p>
                </div>

                {/* Bullet advantages */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-300 font-light pl-1">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>Autoclave Sterile Standard</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Heart className="w-4 h-4 text-amber-400" />
                    <span>Complete Client Confidentiality</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="w-4 h-4 text-amber-400" />
                    <span>Response in 5 Minutes or Less</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>VIP Private Valet Available</span>
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href="https://wa.me/923000000000?text=Hello%20Karachi%20Salon%2C%20I%20would%20like%20to%20coordinate%20a%20private%20luxury%20appointment.%20Please%20let%20me%20know%20your%20earliest%20available%20private%20slots."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black text-center font-bold tracking-[0.25em] text-xs py-5 rounded-sm block uppercase hover:brightness-110 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                    id="contact-whatsapp-direct-btn"
                  >
                    Launch WhatsApp Chat Now
                  </a>
                  <p className="text-center text-[9px] text-gray-500 font-light tracking-wide mt-3 uppercase">
                    Connects directly to +92 300 0000000
                  </p>
                </div>

              </div>

            </div>
          </div>
        </section>

      </main>

      {/* Luxury Footer */}
      <footer className="bg-black text-white border-t border-white/5 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/5 pb-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 border border-amber-400 flex items-center justify-center">
                <span className="text-amber-400 font-serif italic text-base">KS</span>
              </div>
              <div>
                <span className="font-serif text-base tracking-[0.2em] text-white uppercase block">
                  Karachi Salon
                </span>
                <span className="text-[9px] tracking-[0.4em] text-amber-400 uppercase font-light">
                  Luxury Beauty Experience in Karachi
                </span>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-[10px] uppercase tracking-widest text-gray-400 font-light">
              <a href="#about" className="hover:text-amber-400 transition-colors">The Experience</a>
              <a href="#services" className="hover:text-amber-400 transition-colors">Treatments</a>
              <a href="#ai-concierge" className="hover:text-amber-400 transition-colors">AI Concierge</a>
              <a href="#lookbook" className="hover:text-amber-400 transition-colors">Lookbook</a>
              <a href="#bridal-desk" className="hover:text-amber-400 transition-colors">Bridal Desk</a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 text-[10px] text-gray-500 font-light tracking-wide">
            <p className="uppercase">
              &copy; {new Date().getFullYear()} Karachi Salon. Designed to Dubia/Paris standards. All Rights Reserved.
            </p>
            <div className="text-center md:text-right space-y-1">
              <p className="uppercase tracking-widest">
                SEO METADATA Tags: <span className="text-gray-400">luxury salon Karachi, best beauty salon Karachi, bridal makeup Karachi premium, high-end salon Pakistan</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
