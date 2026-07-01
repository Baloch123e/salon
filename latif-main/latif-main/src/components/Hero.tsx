import { motion } from "motion/react";
import { Sparkles, ArrowRight } from "lucide-react";
import { BRAND_ASSETS } from "../data";

export default function Hero() {
  const handleExploreClick = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white"
    >
      {/* Background Image with elegant luxury vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src={BRAND_ASSETS.hero}
          alt="Karachi Salon Premium Interior Background"
          className="w-full h-full object-cover opacity-45 scale-105 animate-subtle-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-black" />
      </div>

      {/* Decorative Gold Elements */}
      <div className="absolute top-1/4 left-10 w-48 h-48 bg-amber-500/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-amber-500/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Elite Tier Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-400/30 px-4 py-1.5 rounded-full mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.3em] uppercase text-amber-400">
            Karachi's Premier Haute Beauty House
          </span>
        </motion.div>

        {/* Brand Name */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.1em] text-white uppercase select-none mb-6 leading-none"
        >
          Karachi <br className="sm:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 font-serif">
            Salon
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-2xl md:text-3xl tracking-[0.25em] font-serif uppercase text-gray-300 font-light mb-6"
        >
          Luxury Beauty. Timeless Elegance.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-gray-400 font-light tracking-wide leading-relaxed mb-12"
        >
          Premium hair, skin, and bridal services in Karachi for clients who expect excellence.
          Experience an oasis of bespoke rejuvenation at Dubai and Paris luxury standards.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md sm:max-w-xl mx-auto"
        >
          {/* WhatsApp Primary CTA */}
          <a
            href="https://wa.me/923000000000?text=Hello%20Karachi%20Salon%2C%20I%20wish%20to%20reserve%20a%20private%20luxury%20service%20appointment.%20Please%20guide%20me%20on%20your%20earliest%20available%20private%20slots."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black text-xs font-bold tracking-[0.2em] uppercase rounded-sm hover:brightness-110 shadow-[0_0_30px_rgba(245,158,11,0.3)] transition-all duration-300 transform hover:-translate-y-0.5 group"
            id="hero-whatsapp-booking-btn"
          >
            <span>Book Private Slot via WhatsApp</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          {/* Secondary Explore CTA */}
          <button
            onClick={handleExploreClick}
            className="w-full sm:w-auto px-8 py-4 border border-gray-600 hover:border-amber-400 text-gray-300 hover:text-white text-xs font-light tracking-[0.2em] uppercase rounded-sm transition-all duration-300 cursor-pointer"
          >
            Explore Luxury Treatments
          </button>
        </motion.div>

        {/* Trust Indicators / Credentials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-16 border-t border-white/5 mt-16 max-w-4xl mx-auto"
        >
          <div>
            <span className="block font-serif text-2xl sm:text-3xl text-amber-400 font-light">100%</span>
            <span className="text-[10px] tracking-widest text-gray-500 uppercase font-light">Sterile & Private</span>
          </div>
          <div>
            <span className="block font-serif text-2xl sm:text-3xl text-amber-400 font-light">DHA</span>
            <span className="text-[10px] tracking-widest text-gray-500 uppercase font-light">Clifton, Karachi Location</span>
          </div>
          <div>
            <span className="block font-serif text-2xl sm:text-3xl text-amber-400 font-light">15+ Yr</span>
            <span className="text-[10px] tracking-widest text-gray-500 uppercase font-light">Master Stylists</span>
          </div>
          <div>
            <span className="block font-serif text-2xl sm:text-3xl text-amber-400 font-light">VIP</span>
            <span className="text-[10px] tracking-widest text-gray-500 uppercase font-light">Private Suites Available</span>
          </div>
        </motion.div>
      </div>

      {/* Floating Bottom Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block">
        <button
          onClick={handleExploreClick}
          className="text-gray-500 hover:text-amber-400 transition-colors duration-300 cursor-pointer"
        >
          <span className="block text-[8px] tracking-[0.4em] uppercase mb-1 font-light">Scroll</span>
          <div className="w-1.5 h-6 bg-amber-400/20 mx-auto rounded-full overflow-hidden relative">
            <div className="w-full h-1/2 bg-amber-400 animate-scroll-indicator" />
          </div>
        </button>
      </div>
    </section>
  );
}
