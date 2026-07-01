import { Star, Quote } from "lucide-react";
import { ELITE_TESTIMONIALS } from "../data";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-black text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(217,119,6,0.015),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-20">
          <span className="block font-mono text-xs text-amber-400 tracking-[0.3em] uppercase">
            Sovereign Commendations
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl tracking-wide text-white">
            Client Testimonials
          </h2>
          <p className="max-w-2xl mx-auto text-sm text-gray-400 font-light tracking-wide leading-relaxed">
            Read experiences of Karachi's high society, brides, and medical professionals who have graced our 
            exclusive private wings.
          </p>
          <div className="w-24 h-[1px] bg-amber-500/30 mx-auto mt-4" />
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ELITE_TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-zinc-950 border border-white/5 rounded-sm p-8 flex flex-col justify-between relative hover:border-amber-400/20 transition-all duration-300"
              id={`testimonial-${testimonial.id}`}
            >
              {/* Giant quote icon */}
              <Quote className="w-12 h-12 text-amber-500/[0.03] absolute top-6 right-6 pointer-events-none" />

              <div className="space-y-6">
                {/* Stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed tracking-wide italic">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Client Info */}
              <div className="pt-6 border-t border-white/5 mt-8 space-y-1.5">
                <p className="font-serif text-sm text-white font-medium tracking-wide">
                  {testimonial.name}
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-[10px] text-gray-500 font-light">
                  <span className="tracking-wider">{testimonial.role}</span>
                  <span className="text-amber-400 font-mono tracking-widest uppercase mt-1 sm:mt-0 bg-amber-500/5 border border-amber-400/10 px-2 py-0.5 rounded-sm shrink-0">
                    {testimonial.serviceReceived}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Callout box */}
        <div className="mt-16 bg-zinc-950 border border-amber-500/10 rounded-sm p-8 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <h4 className="font-serif text-lg text-white font-medium">Have you experienced our sanctuary?</h4>
            <p className="text-xs text-gray-400 font-light">We value discrete elegance. Leave our team premium feedback or reviews.</p>
          </div>
          <a
            href="https://wa.me/923000000000?text=Hello%20Karachi%20Salon%2C%20I'd%20love%20to%20leave%20feedback%20or%20share%20my%20recent%20styling%20experience."
            target="_blank"
            rel="noopener noreferrer"
            className="border border-amber-400 hover:bg-amber-400 hover:text-black text-amber-400 text-[10px] font-bold uppercase tracking-[0.2em] px-6 py-3.5 rounded-sm transition-all"
          >
            Leave Review Feedback
          </a>
        </div>

      </div>
    </section>
  );
}
