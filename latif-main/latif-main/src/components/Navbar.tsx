import { useState, useEffect } from "react";
import { Menu, X, PhoneCall, Sparkles } from "lucide-react";
import { BRAND_ASSETS } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/90 backdrop-blur-md border-b border-amber-500/10 py-3 shadow-xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Name */}
          <div
            onClick={() => scrollToSection("hero")}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="relative w-10 h-10 overflow-hidden rounded-full border border-amber-400/30 group-hover:border-amber-400 transition-colors duration-300">
              <img
                src={BRAND_ASSETS.logo}
                alt="Karachi Salon Logo Monogram"
                className="w-full h-full object-cover scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="font-serif text-lg tracking-[0.2em] text-white uppercase group-hover:text-amber-400 transition-colors duration-300">
                Karachi
              </span>
              <span className="block text-[9px] tracking-[0.4em] text-amber-400 uppercase font-light">
                Salon & Spa
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("about")}
              className="text-xs tracking-[0.15em] text-gray-300 hover:text-amber-400 uppercase font-light transition-colors duration-300 cursor-pointer"
            >
              The Sanctuary
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-xs tracking-[0.15em] text-gray-300 hover:text-amber-400 uppercase font-light transition-colors duration-300 cursor-pointer"
            >
              Treatments
            </button>
            <button
              onClick={() => scrollToSection("estimator")}
              className="text-xs tracking-[0.15em] text-gray-300 hover:text-amber-400 uppercase font-light transition-colors duration-300 cursor-pointer"
            >
              Custom Quote
            </button>
            <button
              onClick={() => scrollToSection("ai-concierge")}
              className="text-xs tracking-[0.15em] text-amber-400/90 hover:text-amber-400 uppercase font-medium flex items-center space-x-1 transition-colors duration-300 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>AI Concierge</span>
            </button>
            <button
              onClick={() => scrollToSection("lookbook")}
              className="text-xs tracking-[0.15em] text-gray-300 hover:text-amber-400 uppercase font-light transition-colors duration-300 cursor-pointer"
            >
              Lookbook
            </button>
            <button
              onClick={() => scrollToSection("bridal-desk")}
              className="text-xs tracking-[0.15em] text-gray-300 hover:text-amber-400 uppercase font-light transition-colors duration-300 cursor-pointer"
            >
              Bridal Desk
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-xs tracking-[0.15em] text-gray-300 hover:text-amber-400 uppercase font-light transition-colors duration-300 cursor-pointer"
            >
              Location
            </button>
          </div>

          {/* Action CTA Button */}
          <div className="hidden md:block">
            <a
              href="https://wa.me/923000000000?text=Hello%20Karachi%20Salon%2C%20I%20would%20like%20to%20inquire%20about%20booking%20a%20private%20luxury%20beauty%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center justify-center px-4 py-2 text-xs tracking-wider uppercase border border-amber-400 text-amber-400 overflow-hidden transition-all duration-300 hover:bg-amber-400 hover:text-black group rounded-sm"
              id="nav-whatsapp-cta"
            >
              <PhoneCall className="w-3 h-3 mr-2 group-hover:animate-bounce" />
              <span>WhatsApp Inquiries</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-amber-400 transition-colors duration-300 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/95 border-b border-amber-500/10 shadow-2xl py-6 px-4 animate-fade-in">
          <div className="flex flex-col space-y-4">
            <button
              onClick={() => scrollToSection("about")}
              className="text-left text-sm tracking-widest text-gray-300 hover:text-amber-400 uppercase font-light py-2 border-b border-white/5"
            >
              The Sanctuary
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-left text-sm tracking-widest text-gray-300 hover:text-amber-400 uppercase font-light py-2 border-b border-white/5"
            >
              Treatments
            </button>
            <button
              onClick={() => scrollToSection("estimator")}
              className="text-left text-sm tracking-widest text-gray-300 hover:text-amber-400 uppercase font-light py-2 border-b border-white/5"
            >
              Custom Treatment Planner
            </button>
            <button
              onClick={() => scrollToSection("ai-concierge")}
              className="text-left text-sm tracking-widest text-amber-400 uppercase font-medium py-2 border-b border-white/5 flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span>AI Consultation Concierge</span>
            </button>
            <button
              onClick={() => scrollToSection("lookbook")}
              className="text-left text-sm tracking-widest text-gray-300 hover:text-amber-400 uppercase font-light py-2 border-b border-white/5"
            >
              Lookbook
            </button>
            <button
              onClick={() => scrollToSection("bridal-desk")}
              className="text-left text-sm tracking-widest text-gray-300 hover:text-amber-400 uppercase font-light py-2 border-b border-white/5"
            >
              Bridal Desk
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-left text-sm tracking-widest text-gray-300 hover:text-amber-400 uppercase font-light py-2"
            >
              Location & Details
            </button>

            <a
              href="https://wa.me/923000000000?text=Hello%20Karachi%20Salon%2C%20I%20would%20like%20to%20inquire%20about%20booking%20a%20private%20luxury%20beauty%20appointment."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center block mt-4 bg-amber-500 text-black font-semibold uppercase tracking-wider text-xs py-3 rounded-sm transition-all hover:bg-amber-400"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
