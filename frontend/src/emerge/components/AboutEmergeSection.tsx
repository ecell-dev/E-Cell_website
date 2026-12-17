import { useEffect, useRef } from "react";
import Image from "./NextImageShim";
import { emergeConfig } from "../lib/emerge-config";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/utils";
import { ArrowRight, Calendar } from "lucide-react";

export default function AboutEmergeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const { emerge: emergeLogo } = emergeConfig.branding.logos;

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
      id="about-emerge"
      className="relative bg-transparent py-20 md:py-32 px-6 md:px-16 overflow-hidden select-none border-t border-[#19C9E8]/15"
      aria-label="About EMERGE'27 — Circular Economy for Creativity"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(25,201,232,0.12)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 rounded-full bg-[radial-gradient(circle,rgba(255,138,31,0.08)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* User-friendly eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-[#19C9E8]" />
          <p className="text-xs font-mono tracking-widest text-[#19C9E8] uppercase font-bold">
            TWO-DAY CREATIVE ECOSYSTEM EXPERIENCE
          </p>
        </div>

        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <h2
            ref={headlineRef}
            className="text-[clamp(2.4rem,5vw,4.5rem)] font-display font-extrabold emerge-title-gradient tracking-tight leading-[1] mb-4"
          >
            About EMERGE&apos;27
          </h2>
          <p className="text-base md:text-xl text-[#8CA5C8] font-sans leading-relaxed">
            Circular Economy for Creativity — 21–22 January 2027. Create something, discover what else it can become, and build a system that keeps creating value.
          </p>
        </div>

        {/* Narrative & Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          {/* Left Narrative Text (7 cols) */}
          <div className="lg:col-span-7 space-y-5 text-sm md:text-base text-[#8CA5C8] font-sans leading-relaxed">
            <p className="text-[#F7F9FC] font-medium text-base md:text-lg leading-relaxed">
              EMERGE&apos;27 is designed as an immersive, two-day experience (21–22 January 2027) exploring the <strong className="text-white">Circular Economy for Creativity</strong>. Rather than following a conventional ideathon structure, participants register individually into a single-track ecosystem where ideas keep compounding.
            </p>

            <p>
              Participants create an original asset, exchange skills and ideas, collaborate across the floor, transform their work into new formats, and develop a sustainable value model. Day 1 focuses on creative identity, production, and exchange. Day 2 focuses on reinvention, value creation, and a final marketplace-style showcase followed by the grand valedictory ceremony.
            </p>

            {/* Note box */}
            <div className="p-4 rounded-2xl bg-[#061D3C]/70 border border-[#19C9E8]/20 flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-xl bg-[#FF8A1F]/15 border border-[#FF8A1F]/30 flex items-center justify-center shrink-0 text-[#FF8A1F] font-bold text-sm">
                💡
              </div>
              <p className="text-xs text-[#8CA5C8] font-mono leading-relaxed">
                <span className="text-[#F7F9FC] font-semibold">THE CENTRAL QUESTION:</span> &ldquo;Can one creative idea keep generating value after its first use?&rdquo; We help participants see how one creative effort leads to multiple formats, collaborations, audiences, and revenue opportunities.
              </p>
            </div>

            {/* Summit Key Metrics */}
            <div className="grid grid-cols-3 gap-3 pt-2 font-mono text-xs">
              <div className="p-3.5 rounded-2xl bg-[#061D3C]/80 border border-white/5">
                <span className="text-[#19C9E8] block text-xl font-bold">21–22 Jan</span>
                <span className="text-[#8CA5C8] text-[10px] uppercase">2027 • Two-Day Event</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#061D3C]/80 border border-white/5">
                <span className="text-[#FF8A1F] block text-xl font-bold">Single Track</span>
                <span className="text-[#8CA5C8] text-[10px] uppercase">Individual • ₹99</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#061D3C]/80 border border-white/5">
                <span className="text-white block text-xl font-bold">5 Sprints</span>
                <span className="text-[#8CA5C8] text-[10px] uppercase">Idea to Living Market</span>
              </div>
            </div>
          </div>

          {/* Right Emblem & Theme Showcase (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md rounded-3xl p-1 bg-gradient-to-br from-[#19C9E8]/40 via-transparent to-[#FF8A1F]/40 shadow-2xl">
              <div className="rounded-[22px] bg-[#061D3C] p-8 flex flex-col items-center justify-between border border-white/10 text-center">
                <div className="w-full flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono text-[#19C9E8] tracking-wider uppercase font-semibold">
                    E-CELL BVRIT PRESENTS
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#FF8A1F]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>21–22 JAN 2027</span>
                  </div>
                </div>

                <div className="relative w-40 h-40 my-3 rounded-full overflow-hidden border-2 border-[#19C9E8]/40 p-2 shadow-[0_0_35px_rgba(25,201,232,0.3)]">
                  <Image
                    src={emergeLogo}
                    alt="Official EMERGE'27 Logo"
                    fill
                    className="object-cover rounded-full"
                  />
                </div>

                <div className="w-full">
                  <h4 className="text-xl font-display font-bold text-white mb-1">
                    The Event Loop
                  </h4>
                  <p className="text-xs font-mono text-[#8CA5C8] mb-6">
                    Create → Exchange → Reinvent → Monetise → Circulate
                  </p>

                  <a
                    href="#registration"
                    className="btn-primary w-full text-xs py-3.5 flex items-center justify-center gap-2"
                  >
                    <span>REGISTER FOR EMERGE&apos;27 (₹99)</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean, User-Appealing Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Card 1: The Disposable Model */}
          <div className="p-8 rounded-3xl bg-[#061D3C]/50 border border-white/5 relative overflow-hidden group hover:border-red-400/30 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-red-400 font-semibold uppercase tracking-wider">
                CONVENTIONAL IDEATHONS
              </span>
              <span className="text-xs font-mono text-[#8CA5C8]">DISPOSABLE</span>
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-3">
              Build Once → Pitch → Abandon
            </h3>
            <p className="text-xs md:text-sm text-[#8CA5C8] leading-relaxed mb-5 font-sans">
              Traditional hackathons treat creative work as disposable prototypes. Teams isolate in siloes, pitch for three minutes, and once the event ends, projects are shelved without real audience connection, collaboration, or compounding return.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-red-400/90">
              <span className="w-2 h-2 rounded-full bg-red-400" />
              <span>Result: High one-off effort, zero compounding lifecycle</span>
            </div>
          </div>

          {/* Card 2: The EMERGE Model */}
          <div className="p-8 rounded-3xl bg-[#0A244A]/70 border border-[#19C9E8]/40 relative overflow-hidden group hover:border-[#19C9E8] shadow-[0_0_35px_rgba(25,201,232,0.15)] transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono text-[#19C9E8] font-bold uppercase tracking-wider">
                THE EMERGE&apos;27 MODEL
              </span>
              <span className="text-xs font-mono text-[#FF8A1F] font-bold">CIRCULAR</span>
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-3">
              Create → Exchange → Reinvent → Circulate
            </h3>
            <p className="text-xs md:text-sm text-[#8CA5C8] leading-relaxed mb-5 font-sans">
              Participants register individually into a single-track ecosystem. One original creation transforms across formats, fuels peer skill exchanges, and generates a demonstrable value model presented live in the Living Marketplace.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-[#19C9E8]">
              <span className="w-2 h-2 rounded-full bg-[#19C9E8] animate-ping" />
              <span>Result: Compounding creative IP, ecosystem exchange &amp; viable ventures</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
