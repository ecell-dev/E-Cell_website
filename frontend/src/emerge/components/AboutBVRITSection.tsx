import { useEffect, useRef } from "react";
import Image from "./NextImageShim";
import { emergeConfig } from "../lib/emerge-config";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/utils";
import { ExternalLink, MapPin, Sparkles, Building2, Trees, GraduationCap } from "lucide-react";

export default function AboutBVRITSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { bvrit } = emergeConfig.organizers;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headlineRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about-bvrit"
      className="relative bg-transparent py-20 md:py-32 px-6 md:px-16 overflow-hidden select-none border-t border-[#19C9E8]/15"
      aria-label="About B V Raju Institute of Technology"
    >
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(25,201,232,0.12)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(255,138,31,0.08)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-[#19C9E8]" />
          <p className="text-xs font-mono tracking-widest text-[#19C9E8] uppercase font-bold">
            HOST CAMPUS &amp; INSTITUTION
          </p>
        </div>

        {/* Section Headline */}
        <div className="max-w-3xl mb-10">
          <h2
            ref={headlineRef}
            className="text-[clamp(2.4rem,5vw,4.5rem)] font-display font-extrabold emerge-title-gradient tracking-tight leading-[1] mb-3"
          >
            About BVRIT
          </h2>
          <p className="text-base md:text-xl text-[#8CA5C8] font-sans leading-relaxed">
            Founded by Padmabhushan Dr. B. V. Raju under Sri Vishnu Educational Society, BVRIT is one of Telangana&apos;s premier engineering colleges, set across a stunning 110-acre green campus in Narsapur.
          </p>
        </div>

        {/* SINGLE UNIFIED CARD ENCLOSING THE ENTIRE BVRIT SECTION */}
        <div className="rounded-3xl p-6 sm:p-8 md:p-12 emerge-glass-card relative overflow-hidden">
          {/* Subtle decorative glow in card corner */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#19C9E8]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* LEFT COLUMN: DIRECT VIDEO PLAYED IN LOOP (6 cols) */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              {/* Clean Top Title (removed HD Aerial Tour and 110 acres tags) */}
              <div className="flex items-center gap-2 mb-3 text-xs font-mono">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-white font-bold tracking-wider uppercase text-[11px]">
                  BVRIT CAMPUS TOUR
                </span>
              </div>

              {/* Native HTML5 16:9 Video Frame Playing in Loop */}
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
                <video
                  ref={videoRef}
                  src="/videos/bvrit-campus-tour.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Campus Feature Badges */}
              <div className="grid grid-cols-2 gap-2 mt-4 text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-[#03142B]/90 border border-white/5 flex items-center gap-2 text-[#8CA5C8]">
                  <Trees className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="truncate">110-Acre Orchard Park</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#03142B]/90 border border-white/5 flex items-center gap-2 text-[#8CA5C8]">
                  <Sparkles className="w-4 h-4 text-[#FF8A1F] shrink-0" />
                  <span className="truncate">Vishnu Innovation Hub</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#03142B]/90 border border-white/5 flex items-center gap-2 text-[#8CA5C8]">
                  <Building2 className="w-4 h-4 text-[#19C9E8] shrink-0" />
                  <span className="truncate">Centers of Excellence</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#03142B]/90 border border-white/5 flex items-center gap-2 text-[#8CA5C8]">
                  <GraduationCap className="w-4 h-4 text-cyan-300 shrink-0" />
                  <span className="truncate">Top-Tier NIRF Rank</span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: INSTITUTIONAL STORY & TRANSPARENT LOGO (6 cols) */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              {/* Logo with Background Removed (Seamlessly transparent) */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-5">
                <div className="relative w-56 h-16 shrink-0">
                  <Image
                    src="/images/emerge/bvrit-logo.png"
                    alt="BVRIT Vishnu Universal Learning"
                    fill
                    className="object-contain object-left"
                    priority
                  />
                </div>
                <div className="sm:border-l sm:border-white/10 sm:pl-4">
                  <span className="text-[10px] font-mono text-[#FF8A1F] uppercase tracking-wider block font-bold">
                    ESTABLISHED IN 1997 • AUTONOMOUS
                  </span>
                  <p className="text-xs font-mono text-[#8CA5C8]">
                    Sri Vishnu Educational Society • Narsapur
                  </p>
                </div>
              </div>

              {/* Engaging Headline & Narrative */}
              <h3 className="text-2xl font-display font-bold text-white mb-2">
                Where Ambition Meets Opportunity
              </h3>

              <p className="text-sm text-[#8CA5C8] font-sans leading-relaxed mb-3">
                At BVRIT, education goes far beyond the traditional classroom. We bring together curious young minds, world-class faculty, cutting-edge research facilities, and an active startup incubation culture.
              </p>

              <p className="text-sm text-[#8CA5C8] font-sans leading-relaxed mb-5">
                Located on a lush, tranquil 110-acre campus in Narsapur, the college houses advanced Centers of Excellence in Artificial Intelligence, Assistive Technologies, IoT, and Robotics, along with the <strong>Vishnu Innovation &amp; Incubation Centre (VIIC)</strong>—giving students the mentorship, tools, and seed funding to turn ideas into impactful ventures.
              </p>

              {/* 4 Clean Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs mb-6">
                <div className="p-3 rounded-2xl bg-[#03142B]/90 border border-white/5">
                  <span className="text-[#19C9E8] block text-xl font-bold">NAAC A+</span>
                  <span className="text-[#8CA5C8] text-[9px] uppercase">Accredited</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#03142B]/90 border border-white/5">
                  <span className="text-[#FF8A1F] block text-xl font-bold">NIRF</span>
                  <span className="text-[#8CA5C8] text-[9px] uppercase">Top Tier</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#03142B]/90 border border-white/5">
                  <span className="text-white block text-xl font-bold">110 Acres</span>
                  <span className="text-[#8CA5C8] text-[9px] uppercase">Eco Campus</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#03142B]/90 border border-white/5">
                  <span className="text-[#19C9E8] block text-xl font-bold">10,000+</span>
                  <span className="text-[#8CA5C8] text-[9px] uppercase">Alumni</span>
                </div>
              </div>

              {/* Bottom Footer Strip */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
                <div className="flex items-center gap-2 text-[#8CA5C8]">
                  <MapPin className="w-3.5 h-3.5 text-[#FF8A1F]" />
                  <span>Vishnupur, Narsapur, Telangana — 502313</span>
                </div>
                <a
                  href={bvrit.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#19C9E8] hover:text-[#FF8A1F] transition-colors font-bold flex items-center gap-1.5"
                >
                  <span>Visit Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
