import { motion } from "motion/react";
import { Scissors, Sparkles, Droplet, Flame, Sparkle, Crown, Check, Plus, Minus } from "lucide-react";
import { LUXURY_SERVICES } from "../data";
import { Service } from "../types";

interface ServicesProps {
  selectedServices: string[];
  toggleService: (serviceId: string) => void;
}

export default function Services({ selectedServices, toggleService }: ServicesProps) {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "hair":
        return <Scissors className="w-5 h-5 text-amber-400" />;
      case "bridal":
        return <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />;
      case "skin":
        return <Droplet className="w-5 h-5 text-amber-400" />;
      case "vip":
        return <Crown className="w-5 h-5 text-amber-400" />;
      default:
        return <Sparkle className="w-5 h-5 text-amber-400" />;
    }
  };

  const handleBookingRedirect = (serviceName: string) => {
    const text = `Hello Karachi Salon, I would like to book an appointment for the "${serviceName}" service. Please let me know your available times.`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/923000000000?text=${encodedText}`, "_blank");
  };

  return (
    <section id="services" className="py-24 bg-black text-white relative">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/[0.01] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/[0.01] rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-20">
          <span className="block font-mono text-xs text-amber-400 tracking-[0.3em] uppercase">
            Signature Spa Offerings
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl tracking-wide text-white">
            Our Luxury Services
          </h2>
          <p className="max-w-2xl mx-auto text-sm text-gray-400 font-light tracking-wide leading-relaxed">
            Every treatment is tailored to your unique anatomical profiles, utilizing the world's most luxurious 
            formulas and delivered in absolute private serenity.
          </p>
          <div className="w-24 h-[1px] bg-amber-500/30 mx-auto mt-4" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LUXURY_SERVICES.map((service, index) => {
            const isAdded = selectedServices.includes(service.id);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative bg-zinc-950 border rounded-sm overflow-hidden p-8 flex flex-col justify-between transition-all duration-300 group hover:shadow-[0_10px_30px_rgba(217,119,6,0.05)] ${
                  isAdded ? "border-amber-400/80 shadow-[0_0_20px_rgba(217,119,6,0.05)]" : "border-white/5 hover:border-amber-400/30"
                }`}
                id={`service-card-${service.id}`}
              >
                {/* Accent Top Bar */}
                <div className={`absolute top-0 left-0 right-0 h-[2px] transition-all duration-300 ${isAdded ? "bg-amber-400" : "bg-transparent group-hover:bg-amber-400/50"}`} />

                {/* Card Header */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-white/[0.02] border border-white/5 rounded-sm">
                      {getCategoryIcon(service.category)}
                    </div>
                    <span className="font-mono text-[10px] tracking-widest uppercase text-gray-400 bg-white/[0.03] border border-white/5 px-2.5 py-1 rounded-full">
                      {service.duration}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-serif text-xl tracking-wide text-white group-hover:text-amber-300 transition-colors duration-300">
                      {service.name}
                    </h3>
                    <p className="text-amber-400 font-serif text-sm tracking-wider">
                      {service.id === "bridal-makeup" ? "Rs 25,000+" : `Rs ${service.priceMin.toLocaleString()} - ${service.priceMax.toLocaleString()}`}
                    </p>
                  </div>

                  <p className="text-xs text-gray-400 font-light leading-relaxed tracking-wide min-h-[64px]">
                    {service.description}
                  </p>

                  {/* Divider */}
                  <div className="w-full h-[1px] bg-white/5" />

                  {/* Bullet points */}
                  <ul className="space-y-2.5">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-[11px] text-gray-500 font-light tracking-wide">
                        <Check className="w-3.5 h-3.5 text-amber-400/70 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Actions */}
                <div className="grid grid-cols-2 gap-3 mt-8 pt-6 border-t border-white/5">
                  <button
                    onClick={() => toggleService(service.id)}
                    className={`flex items-center justify-center space-x-1.5 px-3 py-2.5 text-[10px] tracking-widest uppercase rounded-sm border transition-all duration-300 cursor-pointer ${
                      isAdded
                        ? "bg-amber-500/10 border-amber-400/50 text-amber-300"
                        : "bg-transparent border-white/10 text-gray-400 hover:border-amber-400/50 hover:text-white"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Minus className="w-3 h-3" />
                        <span>Selected</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3 h-3" />
                        <span>Add To Plan</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleBookingRedirect(service.name)}
                    className="w-full bg-white/5 hover:bg-amber-400 hover:text-black border border-white/5 hover:border-transparent text-white text-[10px] tracking-widest uppercase py-2.5 rounded-sm font-semibold transition-all duration-300 cursor-pointer"
                  >
                    Book Now
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
