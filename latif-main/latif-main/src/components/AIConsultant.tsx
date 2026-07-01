import { useState, ChangeEvent, FormEvent } from "react";
import { Sparkles, MessageSquare, Loader, Copy, Check, Send } from "lucide-react";

export default function AIConsultant() {
  const [formData, setFormData] = useState({
    name: "",
    category: "Elite Bridal Makeup Package",
    concern: "",
    preferences: "Soft natural & luminous",
  });

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [consultationResult, setConsultationResult] = useState<string | null>(null);
  const [whatsappDraft, setWhatsappDraft] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadingMessages = [
    "Consulting with Madame Amara's digital archive...",
    "Analyzing Karachi's atmospheric moisture modifiers...",
    "Formulating optimal hydration and botanical locking sequences...",
    "Curating elite treatments and custom artist matches...",
    "Finalizing your private salon experience portfolio..."
  ];

  const handleFormChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const runPrivateConsultation = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setConsultationResult(null);
    setError(null);
    setLoadingStep(0);

    // Dynamic loading text cycles
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
    }, 1800);

    try {
      const response = await fetch("/api/gemini/consultation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to compile consultation. Our concierge network might be offline.");
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      setConsultationResult(data.consultation);
      setWhatsappDraft(data.whatsappDraft);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected issue occurred. Please check your internet connection or book via WhatsApp directly.");
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  const handleCopyDraft = () => {
    navigator.clipboard.writeText(whatsappDraft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendWhatsApp = () => {
    const encodedText = encodeURIComponent(whatsappDraft);
    window.open(`https://wa.me/923000000000?text=${encodedText}`, "_blank");
  };

  // Simple and flawless custom Markdown formatter
  const renderMarkdownText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      let content = line.trim();
      
      if (content.startsWith("###")) {
        return (
          <h4 key={idx} className="font-serif text-lg text-amber-300 font-medium tracking-wide mt-6 mb-2">
            {content.replace("###", "").trim()}
          </h4>
        );
      }
      if (content.startsWith("##")) {
        return (
          <h3 key={idx} className="font-serif text-xl text-white font-semibold tracking-wide mt-8 mb-3 border-b border-white/5 pb-2">
            {content.replace("##", "").trim()}
          </h3>
        );
      }
      if (content.startsWith("#")) {
        return (
          <h2 key={idx} className="font-serif text-2xl text-amber-400 tracking-wider font-semibold mt-10 mb-4 uppercase">
            {content.replace("#", "").trim()}
          </h2>
        );
      }
      if (content.startsWith("-") || content.startsWith("*")) {
        // Render bolding inside bullets
        return (
          <li key={idx} className="text-sm text-gray-300 font-light list-disc ml-5 mb-2 tracking-wide leading-relaxed pl-1"
              dangerouslySetInnerHTML={{
                __html: content.substring(1).trim().replace(/\*\*(.*?)\*\*/g, '<strong class="text-amber-200">$1</strong>')
              }}
          />
        );
      }
      if (content === "") {
        return <div key={idx} className="h-3" />;
      }

      // Default paragraph with bold replacing
      return (
        <p
          key={idx}
          className="text-sm text-gray-300 font-light tracking-wide leading-relaxed mb-3"
          dangerouslySetInnerHTML={{
            __html: content.replace(/\*\*(.*?)\*\*/g, '<strong class="text-amber-200">$1</strong>')
          }}
        />
      );
    });
  };

  return (
    <section id="ai-concierge" className="py-24 bg-black text-white relative">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/[0.02] rounded-full blur-[150px]" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-20">
          <span className="block font-mono text-xs text-amber-400 tracking-[0.3em] uppercase">
            Artificially Curated Luxury
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl tracking-wide text-white">
            AI Beauty Concierge
          </h2>
          <p className="max-w-2xl mx-auto text-sm text-gray-400 font-light tracking-wide leading-relaxed">
            Provide your aesthetic ambitions below, and our specialized AI concierge will design a custom luxury 
            care sequence tailored for your event or hair profile.
          </p>
          <div className="w-24 h-[1px] bg-amber-500/30 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Consultation Form (Col 5) */}
          <div className="lg:col-span-5 bg-zinc-950 border border-white/5 rounded-sm p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
            <form onSubmit={runPrivateConsultation} className="space-y-6">
              <div className="flex items-center space-x-2.5 pb-4 border-b border-white/5">
                <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
                <h3 className="font-serif text-lg text-white font-medium">Bespoke Inquiry Form</h3>
              </div>

              {/* Client Name */}
              <div className="space-y-2">
                <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                  Your Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="e.g. Alyzeh Khan"
                  required
                  className="w-full bg-zinc-900 border border-white/5 focus:border-amber-400/50 rounded-sm py-3 px-4 text-sm text-white placeholder-gray-600 focus:outline-none transition-colors"
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                  Service Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleFormChange}
                  className="w-full bg-zinc-900 border border-white/5 focus:border-amber-400/50 rounded-sm py-3 px-4 text-sm text-white focus:outline-none transition-colors"
                >
                  <option value="Elite Bridal Makeup Package">Elite Bridal Makeup Package (Rs 25000+)</option>
                  <option value="Signature Hair Makeover & Color">Signature Hair Makeover & Color (Rs 2000-5000)</option>
                  <option value="Advanced Skin Treatments & Hydrafacials">Advanced Skin Treatments (Rs 8000-15000)</option>
                  <option value="Keratin & Hair Repair Therapy">Keratin & Hair Repair Therapy (Rs 15000-25000)</option>
                  <option value="VIP Private Suite & Complete Grooming">VIP Grooming Experience (Rs 10000+)</option>
                </select>
              </div>

              {/* Concerns */}
              <div className="space-y-2">
                <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                  Concerns / Skin or Hair Profile
                </label>
                <textarea
                  name="concern"
                  value={formData.concern}
                  onChange={handleFormChange}
                  rows={3}
                  placeholder="Describe your goals (e.g. Frizz control in high humidy, glowing skin for Barat event, anti-aging repair)"
                  required
                  className="w-full bg-zinc-900 border border-white/5 focus:border-amber-400/50 rounded-sm py-3 px-4 text-sm text-white placeholder-gray-600 focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Preferences */}
              <div className="space-y-2">
                <label className="block text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                  Style & Aesthetic Preference
                </label>
                <input
                  type="text"
                  name="preferences"
                  value={formData.preferences}
                  onChange={handleFormChange}
                  placeholder="e.g. Minimalist luxury, high gloss, royal traditional, clean dewiness"
                  className="w-full bg-zinc-900 border border-white/5 focus:border-amber-400/50 rounded-sm py-3 px-4 text-sm text-white placeholder-gray-600 focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-black font-semibold text-xs py-4 rounded-sm uppercase tracking-[0.2em] hover:brightness-110 shadow-lg shadow-amber-500/10 transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <MessageSquare className="w-4 h-4" />
                    <span>Begin AI Consultation</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Results Console (Col 7) */}
          <div className="lg:col-span-7 border border-white/5 bg-zinc-900/20 backdrop-blur-md rounded-sm p-6 sm:p-10 shadow-2xl relative flex flex-col justify-between min-h-[450px]">
            {/* Loading Indicator */}
            {loading && (
              <div className="absolute inset-0 bg-black/95 flex flex-col items-center justify-center space-y-6 z-20 rounded-sm px-6">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-amber-400/10 border-t-amber-400 rounded-full animate-spin" />
                  <Sparkles className="w-6 h-6 text-amber-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                </div>
                <div className="space-y-2 text-center max-w-sm">
                  <p className="font-serif text-lg text-white font-light tracking-wide italic">
                    {loadingMessages[loadingStep]}
                  </p>
                  <p className="text-[10px] text-gray-500 font-mono uppercase tracking-[0.3em]">
                    Compiling Luxury Sequence
                  </p>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <p className="text-red-400 text-sm font-light max-w-md bg-red-500/10 border border-red-500/20 px-6 py-4 rounded-sm leading-relaxed">
                  {error}
                </p>
                <a
                  href="https://wa.me/923000000000?text=Hello%20Karachi%20Salon!%20I'm%20having%20an%20issue%20with%20the%20AI%20Consultant%20but%20would%20love%20to%20book%20a%20private%20luxury%20session."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 border border-amber-400 text-amber-400 text-xs px-5 py-3 rounded-sm font-semibold hover:bg-amber-400 hover:text-black uppercase tracking-wider transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Book on WhatsApp Instead</span>
                </a>
              </div>
            )}

            {/* Empty State */}
            {!consultationResult && !loading && !error && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                <div className="w-16 h-16 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-amber-400/40" />
                </div>
                <div className="space-y-2">
                  <p className="font-serif text-xl text-gray-300 font-light italic">
                    Awaiting Luxury Formulation
                  </p>
                  <p className="text-xs text-gray-500 max-w-md font-light tracking-wide leading-relaxed">
                    Submit the private beauty inquiry profile on the left. Our custom server-side artificial model 
                    will design a Dubai-level treatment routine immediately.
                  </p>
                </div>
              </div>
            )}

            {/* Consultation Output */}
            {consultationResult && !loading && (
              <div className="flex flex-col justify-between h-full space-y-8 animate-fade-in">
                
                {/* Scrollable text block */}
                <div className="overflow-y-auto max-h-[350px] pr-2 custom-scrollbar space-y-4">
                  {renderMarkdownText(consultationResult)}
                </div>

                {/* Bottom WhatsApp conversion card */}
                <div className="bg-zinc-950 border border-amber-500/10 p-5 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
                  <div className="space-y-1 text-center sm:text-left">
                    <span className="block text-[9px] font-mono tracking-widest text-amber-400 uppercase">
                      Bespoke WhatsApp Message Draft
                    </span>
                    <p className="text-xs text-gray-400 font-light leading-snug">
                      Launch your customized treatment plan directly into our VIP booking queue.
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      onClick={handleCopyDraft}
                      className="p-3 bg-white/[0.03] border border-white/5 text-gray-400 hover:text-white rounded-sm transition-colors cursor-pointer"
                      title="Copy Draft"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                    
                    <button
                      onClick={handleSendWhatsApp}
                      className="bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold uppercase tracking-wider py-3 px-5 rounded-sm transition-all flex items-center space-x-2 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send to WhatsApp</span>
                    </button>
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
