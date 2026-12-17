import { Link } from "react-router-dom";
import Image from "./NextImageShim";
import { ArrowUp, MapPin, Calendar } from "lucide-react";
import { getLenis } from "../lib/lenis";

export default function Footer() {
  const scrollToTop = () => {
    const target = document.querySelector("#hero");
    const lenis = getLenis();
    if (lenis && target) {
      lenis.scrollTo(target as HTMLElement, { duration: 1.4 });
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      className="relative bg-[#01050F]/95 border-t border-[#19C9E8]/20 select-none text-[#8CA5C8] py-16 px-6 md:px-16 overflow-hidden backdrop-blur-xl"
      aria-label="EMERGE'27 Official Footer"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[160px] rounded-full bg-[radial-gradient(ellipse,rgba(25,201,232,0.08)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[100px] rounded-full bg-[radial-gradient(ellipse,rgba(255,138,31,0.05)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center text-center">
        {/* Prominent EMERGE'27 Logo */}
        <div className="relative mb-6 group cursor-pointer" onClick={scrollToTop}>
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#19C9E8] to-[#FF8A1F] opacity-40 blur-md group-hover:opacity-75 transition-opacity duration-500" />
          <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden p-1 bg-[#061D3C] border-2 border-[#19C9E8]/50 shadow-[0_0_35px_rgba(25,201,232,0.25)] flex items-center justify-center">
            <Image
              src="/images/emerge/emerge-logo.jpg"
              alt="EMERGE'27 Official Logo"
              width={88}
              height={88}
              className="object-cover rounded-full"
              priority
            />
          </div>
        </div>

        {/* Event Title & Subtitle */}
        <h3 className="text-2xl md:text-3xl font-display font-extrabold text-[#F7F9FC] tracking-tight leading-tight mb-2">
          EMERGE&apos;27
        </h3>

        <div className="flex items-center gap-2 mb-4">
          <span className="w-5 h-[1.5px] bg-[#19C9E8]" />
          <p className="text-xs md:text-sm font-mono tracking-widest text-[#19C9E8] uppercase font-bold">
            CIRCULAR ECONOMY FOR CREATIVITY
          </p>
          <span className="w-5 h-[1.5px] bg-[#19C9E8]" />
        </div>

        {/* Core Event Information */}
        <p className="text-xs md:text-sm text-[#8CA5C8] font-sans max-w-lg leading-relaxed mb-6">
          A two-day experiential summit and creator economy simulator. Reusing, adapting, and transforming creative assets into sustainable value.
        </p>

        {/* Metadata Badges: Venue & Schedule */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-8 text-xs font-mono">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#061D3C] border border-white/10 text-[#F7F9FC]">
            <MapPin className="w-3.5 h-3.5 text-[#19C9E8]" />
            <span>B V Raju Institute of Technology • Narsapur, Telangana</span>
          </div>

          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#061D3C] border border-white/10 text-[#F7F9FC]">
            <Calendar className="w-3.5 h-3.5 text-[#FF8A1F]" />
            <span>21–22 January 2027 • Day 1: 10:00 AM–3:40 PM | Day 2: 10:00 AM–3:00 PM</span>
          </div>
        </div>

        {/* Back to Top & E-Cell Home Quick Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-[#061D3C]/80 border border-white/10 hover:border-[#19C9E8]/50 text-xs font-mono text-[#8CA5C8] hover:text-[#19C9E8] transition-all cursor-pointer"
            aria-label="Scroll back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
          <Link
            to="/"
            onClick={() => window.scrollTo(0, 0)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#061D3C]/80 border border-white/10 hover:border-[#FF8A1F]/50 text-xs font-mono text-[#8CA5C8] hover:text-[#FF8A1F] transition-all"
          >
            <span>← Back to E-Cell Website</span>
          </Link>
        </div>

        {/* Divider & Copyright */}
        <div className="w-full pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-[#4C658A]">
          <div>
            © 2027 EMERGE&apos;27 • Circular Economy for Creativity
          </div>
          <div className="flex items-center gap-2 text-[#4C658A]">
            <span>Two-Day Creative Ecosystem Experience</span>
            <span>•</span>
            <span className="text-[#8CA5C8]">All Rights Reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
