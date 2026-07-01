import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, X, Send, Camera } from "lucide-react";
import { LOOKBOOK_GALLERY } from "../data";
import { GalleryItem } from "../types";

export default function Gallery() {
  const [filter, setFilter] = useState<"all" | "bridal" | "hair" | "skin" | "interior">("all");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems = LOOKBOOK_GALLERY.filter((item) => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  const handleInquireLook = (lookTitle: string) => {
    const text = `Hello Karachi Salon, I am browsing your online Lookbook and am absolutely in love with the "${lookTitle}" look. Could you let me know which master artist designed this and advise on private session openings?`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/923000000000?text=${encodedText}`, "_blank");
  };

  return (
    <section id="lookbook" className="py-24 bg-zinc-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="block font-mono text-xs text-amber-400 tracking-[0.3em] uppercase">
            The Haute Couture Archive
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl tracking-wide text-white">
            Interactive Lookbook
          </h2>
          <p className="max-w-2xl mx-auto text-sm text-gray-400 font-light tracking-wide leading-relaxed">
            Real portfolio results from our DHA Karachi sanctuary. Click any image to explore technical details, 
            artist credits, or to initiate a direct booking inquiry.
          </p>
          <div className="w-24 h-[1px] bg-amber-500/30 mx-auto mt-4" />
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {["all", "bridal", "hair", "skin", "interior"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-5 py-2.5 text-[10px] tracking-widest uppercase rounded-full border transition-all duration-300 font-medium cursor-pointer ${
                filter === cat
                  ? "bg-amber-400 border-amber-400 text-black shadow-lg shadow-amber-500/10"
                  : "bg-transparent border-white/5 text-gray-400 hover:border-white/10 hover:text-white"
              }`}
            >
              {cat === "all" ? "All Masterpieces" : cat === "skin" ? "Skincare Spa" : cat + " Archive"}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setActiveItem(item)}
                className="group relative aspect-[3/4] overflow-hidden rounded-sm border border-white/5 bg-zinc-900 cursor-pointer shadow-lg hover:border-amber-400/40 transition-colors"
                id={`gallery-item-${item.id}`}
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Scrim overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Content info overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="space-y-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-flex items-center space-x-1 font-mono text-[9px] tracking-widest text-amber-400 uppercase bg-amber-500/10 border border-amber-400/30 px-2 py-0.5 rounded-sm">
                      <Camera className="w-2.5 h-2.5" />
                      <span>{item.category}</span>
                    </span>
                    <h3 className="font-serif text-lg text-white font-medium">{item.title}</h3>
                    <p className="text-[11px] text-gray-400 font-light leading-relaxed line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      {item.description}
                    </p>
                    <div className="pt-2 flex items-center space-x-1 text-xs text-amber-300 font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150">
                      <Eye className="w-4 h-4 mr-1" />
                      <span>Expand Masterpiece</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
              id="gallery-lightbox"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-zinc-950 border border-white/10 rounded-sm overflow-hidden max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 shadow-2xl"
              >
                {/* Left column: Expanded image */}
                <div className="relative aspect-[3/4] md:aspect-auto md:h-[550px] bg-zinc-900 border-r border-white/5">
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <button
                    onClick={() => setActiveItem(null)}
                    className="absolute top-4 left-4 bg-black/60 p-2 text-white rounded-full hover:text-amber-400 focus:outline-none md:hidden cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Right column: Treatment specifications */}
                <div className="p-8 sm:p-10 flex flex-col justify-between h-full bg-zinc-950">
                  <div className="space-y-6">
                    {/* Header close button */}
                    <div className="hidden md:flex justify-end">
                      <button
                        onClick={() => setActiveItem(null)}
                        className="text-gray-500 hover:text-amber-400 transition-colors focus:outline-none cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-amber-400 bg-amber-500/10 border border-amber-400/25 px-2.5 py-1 rounded-sm">
                        {activeItem.category} Portfolio Archive
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium tracking-wide">
                        {activeItem.title}
                      </h3>
                    </div>

                    <div className="w-12 h-[1px] bg-amber-500/30" />

                    <div className="space-y-4">
                      <p className="text-sm text-gray-300 font-light leading-relaxed tracking-wide">
                        {activeItem.description}
                      </p>
                      
                      {/* Stylist specs */}
                      <div className="border border-white/5 bg-zinc-900/30 rounded-sm p-4 text-xs space-y-2 font-light text-gray-400">
                        <div className="flex justify-between">
                          <span>Studio:</span>
                          <span className="text-white font-medium">Clifton Executive Wing</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Technique:</span>
                          <span className="text-white font-medium">
                            {activeItem.category === "bridal" ? "Autocured Airbrush HD Lift" : activeItem.category === "hair" ? "Vibrational Toning" : "Cellular Hydrating Infusion"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Hygiene Grade:</span>
                          <span className="text-amber-400 font-medium font-mono">100% Autoclave Sterile</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-3 pt-6 border-t border-white/5 mt-8 md:mt-0">
                    <button
                      onClick={() => handleInquireLook(activeItem.title)}
                      className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-black text-xs font-bold uppercase tracking-[0.2em] py-4 rounded-sm flex items-center justify-center space-x-2 shadow-lg hover:brightness-110 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Inquire About This Look</span>
                    </button>
                    
                    <button
                      onClick={() => setActiveItem(null)}
                      className="w-full border border-white/10 hover:border-white/20 text-gray-400 hover:text-white text-xs uppercase tracking-widest py-3.5 rounded-sm transition-colors cursor-pointer"
                    >
                      Return to Lookbook
                    </button>
                  </div>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
