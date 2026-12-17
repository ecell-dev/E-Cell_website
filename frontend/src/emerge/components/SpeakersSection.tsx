import Image from "./NextImageShim";
import { motion } from "framer-motion";
import { emergeConfig } from "../lib/emerge-config";
import { Linkedin, Twitter, Sparkles, CheckCircle2, Clock, MapPin, ArrowRight } from "lucide-react";

export default function SpeakersSection() {
  const speakers = emergeConfig.speakers || [];

  return (
    <section
      id="speakers"
      className="relative bg-transparent py-24 md:py-36 px-6 md:px-16 overflow-hidden select-none border-t border-[#19C9E8]/15"
      aria-label="Two Flagship Speaker Sessions for EMERGE'27"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(25,201,232,0.1)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(255,138,31,0.08)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Eyebrow & Category */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-[#19C9E8]" />
          <p className="text-xs font-mono tracking-widest text-[#19C9E8] uppercase font-bold">
            TWO FLAGSHIP KEYNOTE SESSIONS
          </p>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <h2 className="text-[clamp(2.4rem,5vw,4.5rem)] font-display font-extrabold emerge-title-gradient tracking-tight leading-[1] mb-4">
            Keynote Speakers &amp; Masterclasses
          </h2>
          <p className="text-base md:text-xl text-[#8CA5C8] font-sans leading-relaxed">
            EMERGE&apos;27 features two dedicated speaker sessions engineered to anchor the creative experience—providing actionable frameworks on Day 1 for creative identity, and Day 2 for commercial sustainability.
          </p>
        </div>

        {/* 2-Speaker Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {speakers.map((speaker, idx) => {
            const isDay1 = idx === 0;
            const accentColor = isDay1 ? "#19C9E8" : "#FF8A1F";

            return (
              <motion.div
                key={speaker.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={`rounded-3xl p-6 sm:p-8 md:p-9 emerge-glass-card relative overflow-hidden flex flex-col justify-between group transition-all duration-300 ${
                  isDay1
                    ? "border-[#19C9E8]/30 hover:border-[#19C9E8] shadow-[0_0_40px_rgba(25,201,232,0.14)]"
                    : "border-[#FF8A1F]/30 hover:border-[#FF8A1F] shadow-[0_0_40px_rgba(255,138,31,0.14)]"
                }`}
              >
                {/* Decorative ambient top glow */}
                <div
                  className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-20 group-hover:opacity-35 transition-opacity"
                  style={{ backgroundColor: accentColor }}
                />

                <div>
                  {/* Top Header Pill: Day, Time, and Hall */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <span
                        className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest font-bold border"
                        style={{
                          backgroundColor: `${accentColor}15`,
                          borderColor: `${accentColor}40`,
                          color: accentColor,
                        }}
                      >
                        {speaker.dayLabel || (isDay1 ? "DAY 01 KEYNOTE" : "DAY 02 KEYNOTE")}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs font-mono text-[#8CA5C8]">
                        <Clock className="w-3.5 h-3.5" style={{ color: accentColor }} />
                        <span>11:00 AM – 12:00 PM</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#8CA5C8]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Main Auditorium</span>
                    </div>
                  </div>

                  {/* Speaker Profile Header */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6">
                    <div
                      className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 border-2 shadow-xl group-hover:scale-105 transition-transform duration-500"
                      style={{ borderColor: `${accentColor}60` }}
                    >
                      <Image
                        src={speaker.image}
                        alt={speaker.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className="text-[10px] font-mono uppercase tracking-wider font-semibold"
                          style={{ color: accentColor }}
                        >
                          {isDay1 ? "SPEAKER 01 • CREATIVE IDENTITY" : "SPEAKER 02 • SUSTAINABLE ENTERPRISE"}
                        </span>
                        {/* Social Icons */}
                        <div className="flex items-center gap-1.5">
                          {speaker.socials?.linkedin && (
                            <a
                              href={speaker.socials.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg bg-[#03142B] border border-white/5 text-[#8CA5C8] hover:text-white transition-colors"
                              aria-label="LinkedIn"
                            >
                              <Linkedin className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {speaker.socials?.twitter && (
                            <a
                              href={speaker.socials.twitter}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-lg bg-[#03142B] border border-white/5 text-[#8CA5C8] hover:text-white transition-colors"
                              aria-label="Twitter"
                            >
                              <Twitter className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>

                      <h3 className="text-2xl font-display font-extrabold text-white mb-1 tracking-tight">
                        {speaker.name}
                      </h3>
                      <p className="text-xs font-mono text-[#8CA5C8]">
                        <span className="text-[#F7F9FC] font-semibold">{speaker.role}</span>
                      </p>
                    </div>
                  </div>

                  {/* Session Topic & Objective Showcase Box */}
                  <div
                    className="p-5 rounded-2xl bg-[#03142B]/90 border mb-6 relative overflow-hidden"
                    style={{ borderColor: `${accentColor}30` }}
                  >
                    <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest font-bold mb-2">
                      <Sparkles className="w-3.5 h-3.5" style={{ color: accentColor }} />
                      <span style={{ color: accentColor }}>SESSION TITLE</span>
                    </div>
                    <h4 className="text-lg md:text-xl font-display font-bold text-white mb-2 leading-snug">
                      &ldquo;{speaker.topic}&rdquo;
                    </h4>
                    <p className="text-xs text-[#8CA5C8] font-sans leading-relaxed">
                      {speaker.sessionObjective || speaker.bio}
                    </p>
                  </div>

                  {/* What Participants Will Learn & Apply */}
                  <div className="mb-6">
                    <p className="text-[11px] font-mono text-white uppercase tracking-wider font-semibold mb-3">
                      KEY TAKEAWAYS &amp; DELIVERABLES:
                    </p>
                    <div className="space-y-2.5">
                      {(speaker.takeaways || []).map((takeaway, tIdx) => (
                        <div key={tIdx} className="flex items-start gap-2.5 text-xs text-[#8CA5C8] leading-relaxed">
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: accentColor }}
                          />
                          <span>{takeaway}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Sprint Linkage Banner */}
                <div
                  className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono"
                  style={{ color: accentColor }}
                >
                  <span className="flex items-center gap-1.5 font-semibold text-[11px]">
                    <ArrowRight className="w-3.5 h-3.5" />
                    <span>{speaker.connectsTo || "Directly feeds into creative sprints"}</span>
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
