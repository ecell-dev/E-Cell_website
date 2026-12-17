import { useEffect, useRef } from "react";
import Image from "./NextImageShim";
import { emergeConfig } from "../lib/emerge-config";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/utils";
import { Rocket, Target, ExternalLink, Instagram, Linkedin, Trophy } from "lucide-react";

export default function AboutECellSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const { ecell } = emergeConfig.organizers;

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
      id="about-ecell"
      className="relative bg-transparent py-20 md:py-32 px-6 md:px-16 overflow-hidden select-none border-t border-[#19C9E8]/15"
      aria-label="About Entrepreneurship Cell (E-Cell) BVRIT"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(255,138,31,0.12)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(25,201,232,0.08)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* User-friendly eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-[#FF8A1F]" />
          <p className="text-xs font-mono tracking-widest text-[#FF8A1F] uppercase font-bold">
            STUDENT-LED INNOVATION COMMUNITY
          </p>
        </div>

        {/* Section Headline */}
        <div className="max-w-3xl mb-10">
          <h2
            ref={headlineRef}
            className="text-[clamp(2.4rem,5vw,4.5rem)] font-display font-extrabold emerge-title-gradient tracking-tight leading-[1] mb-3"
          >
            About E-Cell BVRIT
          </h2>
          <p className="text-base md:text-xl text-[#8CA5C8] font-sans leading-relaxed">
            Where ambitious student ideas transform into real-world startups, thriving ventures, and impactful solutions.
          </p>
        </div>

        {/* SINGLE UNIFIED MASTER CARD LIKE BVRIT */}
        <div className="rounded-3xl p-6 sm:p-8 md:p-12 emerge-glass-card !border-[#FF8A1F]/30 relative overflow-hidden">
          {/* Decorative ambient corner glow */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#FF8A1F]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* LEFT COLUMN: TRANSPARENT LOGO, NARRATIVE & STATS (6 cols) */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              {/* E-Cell Logo with Transparent Background (NO white box) */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-5">
                <div className="relative w-24 h-24 shrink-0 drop-shadow-[0_0_25px_rgba(25,201,232,0.3)]">
                  <Image
                    src="/images/emerge/ecell-brand-logo.png"
                    alt="Official E-Cell BVRIT Logo"
                    fill
                    className="object-contain"
                    priority
                    unoptimized
                  />
                </div>
                <div className="sm:border-l sm:border-white/10 sm:pl-4">
                  <span className="text-[10px] font-mono text-[#19C9E8] uppercase tracking-wider block font-bold">
                    ENTREPRENEURSHIP CELL • BVRIT
                  </span>
                  <h3 className="text-2xl font-display font-bold text-white">
                    {ecell.name}
                  </h3>
                  <p className="text-xs font-mono text-[#FF8A1F]">
                    {ecell.tagline}
                  </p>
                </div>
              </div>

              {/* Engaging Headline & Narrative */}
              <h4 className="text-xl md:text-2xl font-display font-bold text-white mb-2">
                Building the Founders of Tomorrow
              </h4>

              <p className="text-sm text-[#8CA5C8] font-sans leading-relaxed mb-3">
                The <strong>Entrepreneurship Cell (E-Cell)</strong> at BVRIT is an energetic, student-led movement dedicated to inspiring and equipping student innovators across all departments to think and build like founders.
              </p>

              <p className="text-sm text-[#8CA5C8] font-sans leading-relaxed mb-5">
                We believe great companies start with curious students. Whether you have a raw napkin sketch, a software project, or an innovative physical prototype, E-Cell connects you with startup mentors, angel investors, and experienced alumni to help you test, build, and launch.
              </p>

              {/* 4 Clean Metric Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs mb-6">
                <div className="p-3 rounded-2xl bg-[#03142B]/90 border border-white/5">
                  <span className="text-[#FF8A1F] block text-xl font-bold">50+</span>
                  <span className="text-[#8CA5C8] text-[9px] uppercase">Events</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#03142B]/90 border border-white/5">
                  <span className="text-[#19C9E8] block text-xl font-bold">12+</span>
                  <span className="text-[#8CA5C8] text-[9px] uppercase">Startups</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#03142B]/90 border border-white/5">
                  <span className="text-white block text-xl font-bold">3,000+</span>
                  <span className="text-[#8CA5C8] text-[9px] uppercase">Members</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#03142B]/90 border border-white/5">
                  <span className="text-[#FF8A1F] block text-xl font-bold">₹50L+</span>
                  <span className="text-[#8CA5C8] text-[9px] uppercase">Funding</span>
                </div>
              </div>

              {/* Social and Community Links */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <a
                    href="https://instagram.com/ecell_bvrit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[#8CA5C8] hover:text-[#19C9E8] transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>@ecell_bvrit</span>
                  </a>
                  <a
                    href="https://linkedin.com/company/e-cell-bvrit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[#8CA5C8] hover:text-[#19C9E8] transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>E-Cell BVRIT</span>
                  </a>
                </div>

                <a
                  href={ecell.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF8A1F] hover:text-white transition-colors font-bold flex items-center gap-1.5"
                >
                  <span>ecellbvrit-website.vercel.app</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: CORE INITIATIVES (MATCHING OFFICIAL E-CELL WEBSITE) (6 cols) */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-3.5">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF8A1F] animate-pulse" />
                  <span className="text-white font-bold tracking-wider uppercase text-[11px]">
                    CORE INITIATIVES AT E-CELL
                  </span>
                </div>
                <a
                  href={ecell.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#19C9E8] hover:underline flex items-center gap-1 text-[11px]"
                >
                  <span>Explore Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* 3 Real Initiatives from E-Cell BVRIT */}
              <div className="space-y-3">
                {/* 01. BEST */}
                <div className="p-4 rounded-2xl bg-[#03142B]/90 border border-[#8B5CF6]/40 hover:border-[#8B5CF6] transition-all duration-300 group shadow-md">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2.5 text-white font-bold text-sm group-hover:text-[#8B5CF6] transition-colors">
                      <div className="w-7 h-7 rounded-lg bg-[#8B5CF6]/15 flex items-center justify-center text-[#8B5CF6]">
                        <Target className="w-4 h-4" />
                      </div>
                      <span>01. BEST</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#8B5CF6]/20 text-[#A78BFA] border border-[#8B5CF6]/30 uppercase font-semibold">
                      Ecosystem
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-[#A78BFA] italic mb-1.5 pl-9.5">
                    BVRITS Ecosystem for startups and Talent
                  </p>
                  <p className="text-xs text-[#8CA5C8] leading-relaxed pl-9.5 mb-2.5">
                    BEST is a comprehensive ecosystem designed to nurture startups and talent within BVRIT, providing the resources and network needed for success.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pl-9.5">
                    {["Startup Support", "Talent Discovery", "Resource Hub", "Networking"].map((badge) => (
                      <span
                        key={badge}
                        className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 text-[#8CA5C8] border border-white/5"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 02. EMERGE */}
                <div className="p-4 rounded-2xl bg-[#03142B]/90 border border-[#10B981]/40 hover:border-[#10B981] transition-all duration-300 group shadow-md">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2.5 text-white font-bold text-sm group-hover:text-[#10B981] transition-colors">
                      <div className="w-7 h-7 rounded-lg bg-[#10B981]/15 flex items-center justify-center text-[#10B981]">
                        <Rocket className="w-4 h-4" />
                      </div>
                      <span>02. EMERGE</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#10B981]/20 text-[#34D399] border border-[#10B981]/30 uppercase font-semibold">
                      Pre-Summit Event
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-[#34D399] italic mb-1.5 pl-9.5">
                    The prelude to E-Summit
                  </p>
                  <p className="text-xs text-[#8CA5C8] leading-relaxed pl-9.5 mb-2.5">
                    Conducted before E-Summit featuring focused challenges, ideathons, and venture incubators setting the stage for the main summit.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pl-9.5">
                    {["Pre-Summit Event", "2 Sub-events", "Student Focused", "Innovation Drive"].map((badge) => (
                      <span
                        key={badge}
                        className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 text-[#8CA5C8] border border-white/5"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 03. E-SUMMIT */}
                <div className="p-4 rounded-2xl bg-[#03142B]/90 border border-[#19C9E8]/30 hover:border-[#19C9E8] transition-all duration-300 group shadow-md">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2.5 text-white font-bold text-sm group-hover:text-[#19C9E8] transition-colors">
                      <div className="w-7 h-7 rounded-lg bg-[#19C9E8]/15 flex items-center justify-center text-[#19C9E8]">
                        <Trophy className="w-4 h-4" />
                      </div>
                      <span>03. E-Summit</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#19C9E8]/20 text-[#19C9E8] border border-[#19C9E8]/30 uppercase font-semibold">
                      Flagship Event
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-[#19C9E8] italic mb-1.5 pl-9.5">
                    The flagship event of E-Cell
                  </p>
                  <p className="text-xs text-[#8CA5C8] leading-relaxed pl-9.5 mb-2.5">
                    The flagship event of E-Cell conducted every year with a lot of sub-events, panel discussions, and keynotes with exciting founders.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pl-9.5">
                    {["Annual Event", "Multiple Sub-events", "Panel Discussions", "Exciting Speakers"].map((badge) => (
                      <span
                        key={badge}
                        className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 text-[#8CA5C8] border border-white/5"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
