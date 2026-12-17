import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/utils";
import { getLenis } from "../lib/lenis";
import EmergeHeroScene from "../components/hero/EmergeHeroScene";

interface HeroStoryStage {
  phase: string;
  sub: string;
  title: string;
  body: string;
  start: number;
  end: number;
  accent: "cyan" | "orange";
}

const HERO_STORY: HeroStoryStage[] = [
  {
    phase: "PRESENTED BY E-CELL BVRIT • 21–22 JANUARY 2027",
    sub: "CIRCULAR ECONOMY FOR CREATIVITY",
    title: "EMERGE'27",
    body: "21–22 January 2027 • Individual Registration (₹99) • Single-Track Two-Day Summit.",
    start: 0,
    end: 18,
    accent: "cyan",
  },
  {
    phase: "STAGE 01 // THE ARTIFACT",
    sub: "IDEA BECOMES EXPRESSION",
    title: "EVERY IDEA STARTS SOMETHING.",
    body: "Raw imagination crystallizes into content, design, code, and story.",
    start: 20,
    end: 38,
    accent: "orange",
  },
  {
    phase: "STAGE 02 // SYNCHRONY",
    sub: "ATTENTION BECOMES COMMUNITY",
    title: "CREATIVITY CREATES CONNECTION.",
    body: "Shared resonance turns passive audiences into active, collaborative communities.",
    start: 40,
    end: 58,
    accent: "cyan",
  },
  {
    phase: "STAGE 03 // ELEVATION",
    sub: "COLLABORATION POWERS VENTURES",
    title: "CONNECTIONS CREATE OPPORTUNITIES.",
    body: "Synergy converts collective momentum into ventures, micro-enterprises, and impact.",
    start: 60,
    end: 78,
    accent: "orange",
  },
  {
    phase: "STAGE 04 // REINVESTMENT",
    sub: "PERPETUAL REINVESTMENT",
    title: "THE NEXT IDEA BEGINS HERE.",
    body: "Value gained returns directly to inspire, fund, and fuel the next wave of creators.",
    start: 80,
    end: 98,
    accent: "cyan",
  },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const storyRefs = useRef<(HTMLDivElement | null)[]>([]);

  /* Scroll-driven typography timeline synced with 3D scene */
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const wrapper = document.getElementById("hero-root");
    const section = sectionRef.current;
    if (!wrapper || !section) return;

    const ctx = gsap.context(() => {
      HERO_STORY.forEach((stage, i) => {
        const el = storyRefs.current[i];
        if (!el) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: `${stage.start}% top`,
            end: `${stage.end}% top`,
            scrub: 0.6,
          },
        });

        if (i === 0) {
          // Stage 0 starts immediately visible on initial landing, then fades out on scroll
          tl.fromTo(
            el,
            { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.45,
            }
          ).to(el, {
            opacity: 0,
            y: -25,
            scale: 1.02,
            filter: "blur(6px)",
            duration: 0.55,
            ease: "power2.in",
          });
        } else {
          tl.fromTo(
            el,
            { opacity: 0, y: 35, scale: 0.96, filter: "blur(8px)" },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.35,
              ease: "power3.out",
            }
          ).to(
            el,
            {
              opacity: 0,
              y: -25,
              scale: 1.02,
              filter: "blur(6px)",
              duration: 0.35,
              ease: "power2.in",
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToRegistration = () => {
    const target = document.getElementById("registration");
    if (!target) return;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.6 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToAbout = () => {
    const target = document.getElementById("about-bvrit") || document.getElementById("about");
    if (!target) return;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.6 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="sticky top-0 w-full h-screen overflow-hidden bg-[#010714] select-none text-[#F7F9FC]"
      style={{ zIndex: 10 }}
      aria-label="EMERGE'27 Cinematic 3D Hero — Circular Economy for Creativity"
    >
      {/* Real 3D Cinematic Scene (Independent 3D Objects, Central EMERGE Logo, Animated Splines) */}
      <EmergeHeroScene />

      {/* Deep navy radial illumination behind heading & seamless dark horizon blend */}
      <div
        className="absolute inset-0 pointer-events-none z-[3]"
        style={{
          background: `
            radial-gradient(ellipse 42% 34% at 50% 42%, rgba(25, 185, 232, 0.15) 0%, rgba(9, 44, 105, 0.11) 44%, rgba(1, 7, 20, 0.90) 100%),
            linear-gradient(180deg, rgba(1,7,20,0.62) 0%, transparent 22%, transparent 66%, rgba(1,7,20,0.92) 100%)
          `,
        }}
        aria-hidden="true"
      />

      {/* Minimalist Cinematic Typography Layer */}
      <div className="absolute inset-0 z-[6] flex items-center justify-center pointer-events-none px-6 md:px-12">
        {HERO_STORY.map((stage, i) => (
          <div
            key={stage.phase}
            ref={(el) => {
              storyRefs.current[i] = el;
            }}
            className={`absolute inset-0 flex flex-col items-center justify-center text-center max-w-4xl mx-auto ${
              i === 0 ? "opacity-100 pointer-events-auto -translate-y-4 md:-translate-y-7" : "opacity-0 pointer-events-none"
            }`}
          >
            {/* Phase pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#030E22]/85 border border-[#19C9E8]/35 backdrop-blur-xl mb-3 shadow-[0_0_24px_rgba(25,201,232,0.2)]">
              <span
                className={`w-2 h-2 rounded-full ${stage.accent === "cyan" ? "bg-[#19C9E8] shadow-[0_0_8px_#19C9E8]" : "bg-[#FF8A1F] shadow-[0_0_8px_#FF8A1F]"
                  }`}
              />
              <span className="text-[10px] md:text-xs font-mono tracking-[0.25em] uppercase text-[#F7F9FC]">
                {stage.phase}
              </span>
            </div>

            {/* Subtitle */}
            <p
              className={`text-xs md:text-sm font-mono tracking-[0.32em] uppercase mb-2 ${stage.accent === "cyan" ? "text-[#19C9E8] glow-cyan" : "text-[#FF8A1F] glow-orange"
                }`}
            >
              {stage.sub}
            </p>

            {/* Main Headline */}
            <h1
              className={
                i === 0
                  ? "text-[clamp(3.8rem,11vw,8.5rem)] font-display font-extrabold emerge-title-gradient tracking-tight leading-[0.9] drop-shadow-[0_12px_45px_rgba(25,201,232,0.28)]"
                  : "text-[clamp(2.2rem,6vw,4.8rem)] font-display font-extrabold emerge-title-gradient tracking-tight leading-[0.95] max-w-3xl drop-shadow-2xl"
              }
            >
              {stage.title}
            </h1>

            {/* Narrative description */}
            <p
              className={
                i === 0
                  ? "mt-3.5 text-sm md:text-[15px] text-[#8CA5C8] font-sans max-w-xl lg:max-w-4xl lg:whitespace-nowrap leading-relaxed"
                  : "mt-4 text-sm md:text-base text-[#8CA5C8] font-sans max-w-xl leading-relaxed"
              }
            >
              {stage.body}
            </p>

            {/* Stage 1 CTA Buttons & Sponsors Space */}
            {i === 0 && (
              <div className="mt-5 flex flex-col items-center pointer-events-auto w-full max-w-3xl">
                {/* CTA Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-4 mb-8 md:mb-9">
                    <button
                    onClick={scrollToRegistration}
                    className="btn-primary cursor-pointer text-xs md:text-sm tracking-wider"
                    aria-label="Register for EMERGE'27"
                  >
                    <span>REGISTER FOR EMERGE&apos;27 (₹99)</span>
                    <svg className="w-4 h-4 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                  <button
                    onClick={scrollToAbout}
                    className="btn-secondary cursor-pointer text-xs md:text-sm tracking-wider"
                    aria-label="Explore EMERGE'27"
                  >
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="9" />
                      <polygon points="10 8.5 16 12 10 15.5" fill="currentColor" stroke="none" />
                    </svg>
                    <span>DISCOVER EMERGE&apos;27</span>
                  </button>
                </div>

                {/* Hero Section Sponsors Space */}
                <div className="w-full rounded-2xl emerge-glass-card p-3.5 md:p-4">
                  <div className="flex items-center justify-between gap-2 mb-2.5 pb-1.5 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#19C9E8] animate-pulse" />
                      <span className="text-[10px] font-mono tracking-widest text-[#19C9E8] uppercase font-semibold">
                        OFFICIAL SPONSORS &amp; PARTNERS
                      </span>
                    </div>
                    <span className="text-[9px] font-mono text-[#8CA5C8] hidden sm:inline">
                      POWERED BY E-CELL BVRIT
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-left">
                    <div className="p-2.5 rounded-xl bg-[#010919]/85 border border-white/[0.06] hover:border-[#FF8A1F]/45 transition-all">
                      <span className="text-[8px] font-mono uppercase text-[#FF8A1F] block font-semibold">
                        TITLE SPONSOR
                      </span>
                      <span className="text-xs font-bold text-white block truncate">
                        Google for Startups
                      </span>
                      <span className="text-[9px] text-[#8CA5C8] block truncate">
                        AI &amp; Cloud Credits
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#010919]/85 border border-white/[0.06] hover:border-[#19C9E8]/45 transition-all">
                      <span className="text-[8px] font-mono uppercase text-[#19C9E8] block font-semibold">
                        POWERED BY
                      </span>
                      <span className="text-xs font-bold text-white block truncate">
                        Sri Vishnu Edu Society
                      </span>
                      <span className="text-[9px] text-[#8CA5C8] block truncate">
                        Institutional Patron
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#010919]/85 border border-white/[0.06] hover:border-[#19C9E8]/45 transition-all">
                      <span className="text-[8px] font-mono uppercase text-[#19C9E8] block font-semibold">
                        INNOVATION PARTNER
                      </span>
                      <span className="text-xs font-bold text-white block truncate">
                        T-Hub Accelerator
                      </span>
                      <span className="text-[9px] text-[#8CA5C8] block truncate">
                        Incubation Ecosystem
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-[#010919]/85 border border-white/[0.06] hover:border-[#FF8A1F]/45 transition-all">
                      <span className="text-[8px] font-mono uppercase text-[#FF8A1F] block font-semibold">
                        ASSOCIATE SPONSOR
                      </span>
                      <span className="text-xs font-bold text-white block truncate">
                        AWS Activate
                      </span>
                      <span className="text-[9px] text-[#8CA5C8] block truncate">
                        Venture Infrastructure
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Subtle Scroll to Explore Indicator */}
      <div className="absolute bottom-6 left-0 right-0 z-[8] flex flex-col items-center justify-center pointer-events-none">
        <div className="flex items-center gap-2 text-[10px] font-mono text-[#8CA5C8] tracking-widest uppercase">
          <span>SCROLL TO EXPLORE</span>
          <svg className="w-3.5 h-3.5 animate-bounce text-[#FF8A1F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
