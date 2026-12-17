import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Lightbulb,
  ArrowRight,
  Mail,
} from "lucide-react";
import { emergeConfig } from "../lib/emerge-config";

export default function FAQSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-theme-1");

  const faqs = emergeConfig.faqs; // Exactly 10 questions

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Theme & Format":
        return "text-[#19C9E8] bg-[#19C9E8]/10 border-[#19C9E8]/30";
      case "Teams & Tracks":
        return "text-[#FF8A1F] bg-[#FF8A1F]/10 border-[#FF8A1F]/30";
      case "Judging & Awards":
        return "text-yellow-400 bg-yellow-400/10 border-yellow-400/30";
      case "Speakers & Schedule":
        return "text-purple-400 bg-purple-400/10 border-purple-400/30";
      case "Registration & Fees":
        return "text-emerald-400 bg-emerald-400/10 border-emerald-400/30";
      default:
        return "text-[#8CA5C8] bg-white/5 border-white/10";
    }
  };

  return (
    <section
      id="faq"
      className="relative bg-transparent py-28 md:py-36 px-6 md:px-16 overflow-hidden select-none border-t border-[#19C9E8]/15"
      aria-label="Frequently Asked Questions & Summit Knowledge Base"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(25,201,232,0.08)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(255,138,31,0.06)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-[#19C9E8]" />
            <p className="text-xs font-mono tracking-widest text-[#19C9E8] uppercase font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#19C9E8] animate-pulse" />
              KNOWLEDGE BASE // EVERYTHING YOU NEED TO KNOW
            </p>
          </div>
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] font-display font-extrabold emerge-title-gradient tracking-tight leading-[1] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base md:text-xl text-[#8CA5C8] font-sans leading-relaxed">
            Essential answers about the Creator Economy Simulator, sprint timelines, keynote masterclasses, 100-point judging rubric, and delegate credentials.
          </p>
        </div>

        {/* FAQ ACCORDION LIST — 10 QUESTIONS */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqId === faq.id;
            const formattedIndex = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={faq.id}
                className={`rounded-2xl transition-all duration-300 overflow-hidden border backdrop-blur-xl ${isOpen
                  ? "bg-[#05142B]/90 border-[#19C9E8]/45 shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
                  : "bg-[#030D1F]/70 border-white/[0.07] hover:border-white/20"
                  }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-start gap-3 sm:gap-4 flex-1">
                    {/* Numeric Badge */}
                    <span className="text-xs font-mono font-bold text-[#8CA5C8] opacity-50 pt-0.5 shrink-0">
                      {formattedIndex}
                    </span>

                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-full border uppercase tracking-wider font-semibold ${getCategoryColor(
                            faq.category
                          )}`}
                        >
                          {faq.category}
                        </span>
                      </div>

                      <h3
                        className={`text-base sm:text-lg font-sans font-bold transition-colors leading-snug ${isOpen ? "text-white" : "text-[#F7F9FC]"
                          }`}
                      >
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  {/* Expand/Collapse Chevron Indicator */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 border ${isOpen
                      ? "bg-[#19C9E8] text-[#03142B] border-[#19C9E8] rotate-180"
                      : "bg-[#03142B] text-[#8CA5C8] border-white/10 hover:border-white/25"
                      }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-white/5 space-y-4">
                        {/* Main Answer Prose */}
                        <div className="text-sm sm:text-base text-[#B0C4DE] font-sans leading-relaxed whitespace-pre-line pl-6 sm:pl-7">
                          {faq.answer}
                        </div>

                        {/* Highlight Callout Box */}
                        {faq.highlight && (
                          <div className="ml-6 sm:ml-7 p-3.5 rounded-xl bg-[#03142B]/80 border border-[#19C9E8]/20 flex items-start gap-3">
                            <Lightbulb className="w-4 h-4 text-[#FF8A1F] shrink-0 mt-0.5" />
                            <div className="text-xs font-mono text-[#F7F9FC]">
                              <span className="text-[10px] uppercase tracking-wider text-[#FF8A1F] font-bold block mb-0.5">
                                KEY TAKEAWAY
                              </span>
                              {faq.highlight}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* BOTTOM HELP & SUPPORT BANNER */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-[#061D3C] via-[#082852] to-[#061D3C] border border-[#19C9E8]/30 relative overflow-hidden shadow-2xl">
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-[#19C9E8]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-[10px] font-mono text-[#FF8A1F] uppercase font-bold tracking-widest block">
                HAVING UNRESOLVED QUESTIONS?
              </span>
              <h3 className="text-2xl font-display font-bold text-white">
                We&apos;re here to guide your EMERGE&apos;27 journey.
              </h3>
              <p className="text-sm text-[#8CA5C8] font-sans max-w-xl">
                Have specific queries regarding registration, event schedule, or payment verification? Reach out directly to the E-Cell BVRIT committee.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href="mailto:ecell@bvrit.ac.in"
                className="px-5 py-3 rounded-xl bg-[#03142B] border border-white/10 hover:border-[#19C9E8]/50 text-white font-mono text-xs flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#19C9E8]" />
                <span>ecell@bvrit.ac.in</span>
              </a>

              <a
                href="#registration"
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#19C9E8] to-[#0E9BB5] hover:from-[#22D8F8] hover:to-[#19C9E8] text-[#03142B] font-display font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(25,201,232,0.3)] transition-all cursor-pointer"
              >
                <span>REGISTER FOR EMERGE&apos;27 (₹99)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
