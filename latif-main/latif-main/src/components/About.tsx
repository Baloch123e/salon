import { motion } from "motion/react";
import { Sparkles, ShieldCheck, Heart, UserCheck } from "lucide-react";
import { BRAND_ASSETS } from "../data";

export default function About() {
  return (
    <section id="about" className="py-24 bg-zinc-950 text-white relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/[0.02] rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-500/[0.02] rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Editorial Typography & Philosophy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="block font-mono text-xs text-amber-400 tracking-[0.3em] uppercase">
                The Heritage of Excellence
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl tracking-wide text-white leading-tight">
                An Oasis of <br />
                <span className="font-serif italic text-amber-300">Uncompromising Beauty</span>
              </h2>
              <div className="w-16 h-[1px] bg-amber-400/50 mt-4" />
            </div>

            <p className="text-gray-300 text-base sm:text-lg font-light tracking-wide leading-relaxed">
              Karachi Salon is a luxury beauty destination offering world-class hair, skincare, and bridal services. 
              Every detail is designed to deliver elegance, confidence, and perfection. 
              Serving the most prominent personalities, brides, and trendsetters of Karachi, we hold ourselves to 
              international benchmarks set by premier salons in Paris, London, and Dubai.
            </p>

            <p className="text-gray-400 text-sm font-light tracking-wide leading-relaxed">
              Nestled in the prestigious heart of Clifton, our salon provides a secluded sanctuary where absolute 
              hygiene, elite customer experience, and high-frequency clinical precision converge. We only source 
              authentic, original premium care brands (including L'Oréal Professionnel, Kerastase, Dermalogica, and 
              exclusive gold/caviar compounds) to guarantee flawless outcomes.
            </p>

            {/* Core Values / Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
              <div className="space-y-2 border-l border-amber-400/20 pl-4 py-1">
                <div className="flex items-center space-x-2 text-amber-300">
                  <UserCheck className="w-4 h-4" />
                  <span className="text-xs font-semibold tracking-wider uppercase font-mono">Artistry</span>
                </div>
                <p className="text-xs text-gray-500 font-light leading-relaxed">
                  Paris-trained master colorists and bridal makeup artists who listen, customize, and perfect.
                </p>
              </div>

              <div className="space-y-2 border-l border-amber-400/20 pl-4 py-1">
                <div className="flex items-center space-x-2 text-amber-300">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-semibold tracking-wider uppercase font-mono">Sanitation</span>
                </div>
                <p className="text-xs text-gray-500 font-light leading-relaxed">
                  100% autoclave sterilized tools, single-use disposables, and clinically pristine individual suites.
                </p>
              </div>

              <div className="space-y-2 border-l border-amber-400/20 pl-4 py-1">
                <div className="flex items-center space-x-2 text-amber-300">
                  <Heart className="w-4 h-4" />
                  <span className="text-xs font-semibold tracking-wider uppercase font-mono">Privacy</span>
                </div>
                <p className="text-xs text-gray-500 font-light leading-relaxed">
                  Exclusive partitions, zero waiting overlaps, and discrete entrance options for VIP individuals.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Dual-Image High-End Framing */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            {/* Primary Portrait image: Bridal Masterwork */}
            <div className="relative aspect-[3/4] w-full max-w-[340px] mx-auto z-10 border border-amber-400/20 rounded-sm overflow-hidden group shadow-2xl">
              <img
                src={BRAND_ASSETS.bridal}
                alt="Elite Bridal Makeup Portrait"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] tracking-[0.25em] font-mono text-amber-400 uppercase">
                  Flagship Craft
                </span>
                <p className="font-serif text-sm text-white uppercase tracking-wider">
                  Elite Bridal Artistry
                </p>
              </div>
            </div>

            {/* Secondary overlapping image: Skincare detail */}
            <div className="absolute -bottom-10 -left-6 md:-left-12 aspect-[3/4] w-48 hidden sm:block z-20 border border-amber-400/30 rounded-sm overflow-hidden shadow-2xl bg-zinc-900">
              <img
                src={BRAND_ASSETS.facial}
                alt="High-end Caviar Facial Therapy"
                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 left-3">
                <p className="text-[10px] font-serif text-amber-300 tracking-widest uppercase">
                  Caviar Infusion
                </p>
              </div>
            </div>

            {/* Decorative Gold Border Line */}
            <div className="absolute top-8 right-8 w-full max-w-[340px] aspect-[3/4] border-r border-b border-amber-400/20 translate-x-4 translate-y-4 -z-10 hidden sm:block" />
          </div>

        </div>
      </div>
    </section>
  );
}
