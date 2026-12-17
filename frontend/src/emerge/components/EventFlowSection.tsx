import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { emergeConfig, EventFlowStage } from "../lib/emerge-config";
import { Sparkles, Radio, Lightbulb, TrendingUp, Users, RotateCcw, Clock, MapPin, Calendar } from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  Sparkles,
  Radio,
  Lightbulb,
  TrendingUp,
  Users,
  RotateCcw,
};

export default function EventFlowSection() {
  const [activeDay, setActiveDay] = useState<"All" | "Day 01" | "Day 02">("All");
  const eventFlow = emergeConfig.eventFlow || [];

  const filteredStages =
    activeDay === "All"
      ? eventFlow
      : eventFlow.filter((stage) => stage.day === activeDay);

  return (
    <section
      id="event-flow"
      className="relative bg-transparent py-24 md:py-36 px-6 md:px-16 overflow-hidden select-none border-t border-[#19C9E8]/15"
      aria-label="Flow of the Event — EMERGE'27 Experience Journey"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-[radial-gradient(ellipse,rgba(25,201,232,0.06)_0%,rgba(255,138,31,0.04)_40%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Eyebrow & Category */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-[#FF8A1F]" />
          <p className="text-xs font-mono tracking-widest text-[#FF8A1F] uppercase font-bold">
            TWO-DAY RUN OF SHOW &amp; TIMELINE
          </p>
        </div>

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] font-display font-extrabold emerge-title-gradient tracking-tight leading-[1] mb-4">
              Flow of the Event
            </h2>
            <p className="text-base md:text-xl text-[#8CA5C8] font-sans max-w-2xl leading-relaxed">
              Complete two-day run of show (21–22 January 2027): Day 1 focuses on creative identity, production and exchange (10:00 AM–3:40 PM). Day 2 focuses on reinvention, value creation, living marketplace and the grand valedictory (10:00 AM–3:00 PM).
            </p>
          </div>

          {/* Day Filter Pills */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#061D3C] border border-[#19C9E8]/30 shadow-lg shrink-0">
            {(["All", "Day 01", "Day 02"] as const).map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider uppercase transition-all duration-300 ${activeDay === day
                    ? "bg-[#FF8A1F] text-[#03142B] font-bold shadow-[0_0_15px_rgba(255,138,31,0.4)]"
                    : "text-[#8CA5C8] hover:text-white"
                  }`}
              >
                {day === "All" ? "ALL STAGES" : day === "Day 01" ? "DAY 01 (10 AM–3:40 PM)" : "DAY 02 (10 AM–3:00 PM)"}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Flow Guide */}
        <div className="relative">
          {/* Central Vertical Connector Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-8 bottom-8 -translate-x-1/2 w-[2px] bg-gradient-to-b from-[#19C9E8] via-[#FF8A1F] to-[#19C9E8]/30" />

          {/* Stages List */}
          <div className="space-y-10 md:space-y-16">
            <AnimatePresence mode="popLayout">
              {filteredStages.map((stage: EventFlowStage, index: number) => {
                const IconComponent = ICON_MAP[stage.icon] || Sparkles;
                const isEven = index % 2 === 0;

                return (
                  <motion.div
                    key={stage.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className={`relative flex flex-col md:flex-row items-center gap-8 ${isEven ? "md:flex-row" : "md:flex-row-reverse"
                      }`}
                  >
                    {/* Content Card */}
                    <div className="w-full md:w-[calc(50%-40px)]">
                      <div className="p-7 md:p-8 rounded-3xl emerge-glass-card hover:border-[#19C9E8]/60 transition-all duration-300 group hover:shadow-[0_0_36px_rgba(25,201,232,0.16)]">
                        {/* Phase & Time Pill */}
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-white/5">
                          <span className="px-3 py-1 rounded-full bg-[#FF8A1F]/15 border border-[#FF8A1F]/30 text-[10px] font-mono text-[#FF8A1F] uppercase tracking-widest font-bold">
                            {stage.phase}
                          </span>
                          <div className="flex items-center gap-1.5 text-xs font-mono text-[#19C9E8]">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{stage.timeSlot}</span>
                          </div>
                        </div>

                        {/* Title & Subtitle */}
                        <h3 className="text-2xl font-display font-bold text-white mb-1.5 group-hover:text-[#19C9E8] transition-colors">
                          {stage.title}
                        </h3>
                        <p className="text-xs font-mono text-[#FF8A1F] tracking-wide mb-4">
                          {stage.subtitle}
                        </p>

                        {/* Description */}
                        <p className="text-sm text-[#8CA5C8] font-sans leading-relaxed mb-6">
                          {stage.description}
                        </p>

                        {/* Tags & Meta */}
                        <div className="flex flex-wrap items-center gap-2">
                          {stage.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-lg bg-[#03142B] border border-white/10 text-[10px] font-mono text-[#F7F9FC]"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Central Icon / Node Marker */}
                    <div className="relative z-20 flex items-center justify-center shrink-0">
                      <div className="w-14 h-14 rounded-2xl bg-[#03142B] border-2 border-[#19C9E8] shadow-[0_0_20px_rgba(25,201,232,0.4)] flex items-center justify-center text-[#19C9E8] group-hover:scale-110 transition-transform">
                        <IconComponent className="w-6 h-6 text-[#19C9E8]" />
                      </div>
                    </div>

                    {/* Blank spacer for opposing column in 2-column layout */}
                    <div className="hidden md:block md:w-[calc(50%-40px)]" />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Venue Strip */}
        <div className="mt-16 p-4 rounded-2xl bg-[#061D3C]/70 border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8CA5C8]">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#FF8A1F]" />
            <span>VENUE: BVRIT Narsapur Campus — Plenary Hall, Studio Bays &amp; Living Marketplace</span>
          </div>
          <div className="flex items-center gap-2 text-[#19C9E8]">
            <Calendar className="w-4 h-4" />
            <span>21–22 January 2027 • Day 1: 10:00 AM–3:40 PM | Day 2: 10:00 AM–3:00 PM</span>
          </div>
        </div>
      </div>
    </section>
  );
}

