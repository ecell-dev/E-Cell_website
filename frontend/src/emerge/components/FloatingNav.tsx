import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Image from "./NextImageShim";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../lib/utils";
import { getLenis } from "../lib/lenis";

const NAV_ITEMS = [
  { label: "EVENT FLOW", href: "#event-flow" },
  { label: "SPEAKERS", href: "#speakers" },
  { label: "ID BADGE", href: "#emerge-id" },
  { label: "FAQ", href: "#faq" },
];

export default function FloatingNav() {
  const navigate = useNavigate();
  const [isVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 120);

      const sections = [
        "hero",
        "about-bvrit",
        "about-ecell",
        "about-emerge",
        "event-flow",
        "speakers",
        "emerge-id",
        "registration",
        "faq",
      ];
      const scrollPos = scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = useCallback((href: string) => {
    const target = document.querySelector(href);
    if (!target) return;

    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target as HTMLElement, { offset: -20, duration: 1.4 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }

    setIsMobileMenuOpen(false);
  }, []);

  return (
    <motion.nav
      id="floating-nav"
      role="navigation"
      aria-label="Main navigation"
      initial={{ opacity: 0, y: -20 }}
      animate={{
        opacity: isVisible ? 1 : 0,
        y: isVisible ? 0 : -20,
      }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-0 right-0 z-[100] flex justify-center px-4 pointer-events-none select-none"
    >
      {/* Desktop Navigation Bar */}
      <div
        className={cn(
          "pointer-events-auto hidden md:flex items-center justify-between gap-6 transition-all duration-300 px-4 py-2 rounded-full border shadow-2xl max-w-5xl",
          isScrolled
            ? "bg-[#010714]/95 border-[#19C9E8]/35 backdrop-blur-2xl shadow-[0_8px_36px_rgba(0,0,0,0.85)]"
            : "bg-[#020A1A]/80 border-white/15 backdrop-blur-xl"
        )}
      >
        {/* Brand identity (Left) */}
        <button
          onClick={() => handleNavClick("#hero")}
          className="flex items-center gap-2.5 group cursor-pointer shrink-0"
          aria-label="Scroll to top"
        >
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#19C9E8]/40 group-hover:border-[#19C9E8] shadow-[0_0_12px_rgba(25,201,232,0.25)] transition-all shrink-0">
            <Image
              src="/images/emerge/emerge-logo.jpg"
              alt="EMERGE'27"
              fill
              className="object-cover rounded-full"
            />
          </div>
          <span className="text-[#F7F9FC] font-display font-extrabold text-base tracking-tight leading-none group-hover:text-[#19C9E8] transition-colors">
            EMERGE&apos;27
          </span>
        </button>

        {/* Center Nav Links */}
        <div className="flex items-center gap-0.5 lg:gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className={cn(
                "relative px-3 py-1.5 rounded-full text-[11px] font-mono tracking-wider uppercase transition-all duration-200 cursor-pointer whitespace-nowrap",
                activeSection === item.href.replace("#", "")
                  ? "text-[#F7F9FC] font-bold"
                  : "text-[#8CA5C8] hover:text-[#F7F9FC]"
              )}
            >
              {activeSection === item.href.replace("#", "") && (
                <motion.div
                  layoutId="nav-active-pill"
                  className="absolute inset-0 rounded-full bg-[#19C9E8]/15 border border-[#19C9E8]/40"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Right CTAs */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => {
              navigate("/");
              window.scrollTo(0, 0);
            }}
            className="px-3 py-1.5 rounded-full border border-white/10 hover:border-[#19C9E8]/40 text-[#8CA5C8] hover:text-[#F7F9FC] font-mono text-[10px] tracking-wider uppercase transition-all cursor-pointer"
          >
            ← E-Cell
          </button>
          <button
            onClick={() => handleNavClick("#registration")}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#FF8A1F] to-[#FF6F00] text-[#03142B] font-mono text-[11px] font-extrabold tracking-wider uppercase hover:shadow-[0_0_18px_rgba(255,138,31,0.5)] hover:scale-105 transition-all cursor-pointer"
          >
            REGISTER
          </button>
        </div>
      </div>

      {/* Mobile Top Bar */}
      <div className="pointer-events-auto md:hidden w-full max-w-sm flex items-center justify-between px-3.5 py-2 rounded-full bg-[#03142B]/95 border border-[#19C9E8]/30 backdrop-blur-xl shadow-2xl relative">
        <button
          onClick={() => handleNavClick("#hero")}
          className="flex items-center gap-2 cursor-pointer"
          aria-label="Scroll to top"
        >
          <div className="relative w-6 h-6 rounded-full overflow-hidden border border-[#19C9E8]/40 shrink-0">
            <Image
              src="/images/emerge/emerge-logo.jpg"
              alt="EMERGE'27"
              fill
              className="object-cover rounded-full"
            />
          </div>
          <span className="text-[#F7F9FC] font-display font-extrabold text-sm tracking-tight">
            EMERGE&apos;27
          </span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleNavClick("#registration")}
            className="px-3 py-1 rounded-full bg-gradient-to-r from-[#FF8A1F] to-[#FF6F00] text-[#03142B] font-mono text-[9px] font-bold tracking-wider uppercase cursor-pointer"
          >
            REGISTER
          </button>

          <button
            className="flex items-center justify-center w-8 h-8 rounded-full bg-[#061D3C] border border-white/10 cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <div className="flex flex-col gap-1">
              <motion.span
                className="w-3.5 h-[1.5px] bg-white block"
                animate={{
                  rotate: isMobileMenuOpen ? 45 : 0,
                  y: isMobileMenuOpen ? 2.5 : 0,
                }}
              />
              <motion.span
                className="w-3.5 h-[1.5px] bg-white block"
                animate={{
                  rotate: isMobileMenuOpen ? -45 : 0,
                  y: isMobileMenuOpen ? -2.5 : 0,
                }}
              />
            </div>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-14 left-0 right-0 p-3 rounded-2xl bg-[#061D3C]/95 border border-[#19C9E8]/25 backdrop-blur-2xl shadow-2xl flex flex-col gap-1"
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    "w-full text-left px-3.5 py-2 rounded-xl text-[11px] font-mono tracking-wider uppercase transition-colors cursor-pointer",
                    activeSection === item.href.replace("#", "")
                      ? "text-[#19C9E8] bg-[#19C9E8]/10 font-bold border border-[#19C9E8]/20"
                      : "text-[#8CA5C8] hover:text-[#F7F9FC]"
                  )}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  navigate("/");
                  window.scrollTo(0, 0);
                }}
                className="w-full text-left px-3.5 py-2 rounded-xl text-[11px] font-mono tracking-wider uppercase text-[#FF8A1F] hover:bg-white/5 transition-colors cursor-pointer mt-1 border-t border-white/5 pt-2.5"
              >
                ← Back to E-Cell Home
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
