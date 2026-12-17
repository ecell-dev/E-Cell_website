import { useState, useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import MagneticButton from "../components/ui/MagneticButton";

export default function QuickInquiryDrawer() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Listen to open-drawer events triggered from navigation or registration buttons
  useEffect(() => {
    const handleOpen = () => {
      setOpen(true);
      if (drawerRef.current) {
        gsap.to(drawerRef.current, {
          xPercent: 0,
          duration: 0.5,
          ease: "power3.inOut",
        });
      }
    };

    window.addEventListener("emerge-open-inquiry", handleOpen);
    return () => window.removeEventListener("emerge-open-inquiry", handleOpen);
  }, []);

  const closeDrawer = () => {
    setOpen(false);
    if (drawerRef.current) {
      gsap.to(drawerRef.current, {
        xPercent: 100,
        duration: 0.4,
        ease: "power3.inOut",
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      closeDrawer();
    }, 2500);
  };

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-[#03142B]/75 backdrop-blur-sm z-[98] transition-opacity"
          onClick={closeDrawer}
          aria-hidden="true"
        />
      )}

      {/* Slide-In Drawer */}
      <div
        ref={drawerRef}
        className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#061D3C] border-l border-[#19C9E8]/25 p-8 z-[99] shadow-2xl flex flex-col justify-between translate-x-full text-[#F7F9FC]"
      >
        <div>
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#19C9E8] uppercase block">
                E-CELL BVRIT
              </span>
              <h4 className="text-xl font-display font-bold text-[#F7F9FC] tracking-tight">
                EMERGE Delegate Dispatch
              </h4>
            </div>
            <button
              onClick={closeDrawer}
              className="w-8 h-8 rounded-full bg-[#03142B] border border-white/10 flex items-center justify-center text-[#8CA5C8] hover:text-white transition-colors text-sm cursor-pointer"
              aria-label="Close drawer"
            >
              ✕
            </button>
          </div>

          {submitted ? (
            <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#19C9E8]/20 border border-[#19C9E8] flex items-center justify-center">
                <span className="text-[#19C9E8] font-mono font-bold text-lg">✓</span>
              </div>
              <p className="text-[#19C9E8] font-mono text-sm uppercase tracking-widest font-bold">
                Signal Received
              </p>
              <p className="text-xs font-mono text-[#8CA5C8] max-w-xs leading-relaxed">
                You will receive priority delegate alerts from the E-Cell BVRIT coordination team.
              </p>
            </div>
          ) : (
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
              <div>
                <label className="text-[10px] font-mono text-[#19C9E8] uppercase tracking-widest mb-1 block font-semibold">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sravan, Creative Lead"
                  className="w-full bg-[#03142B]/80 border border-white/10 rounded-xl px-4 py-2.5 text-[#F7F9FC] text-sm font-sans focus-glow placeholder:text-white/20"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-[#19C9E8] uppercase tracking-widest mb-1 block font-semibold">
                  CONTACT EMAIL
                </label>
                <input
                  type="email"
                  required
                  placeholder="creator@domain.com"
                  className="w-full bg-[#03142B]/80 border border-white/10 rounded-xl px-4 py-2.5 text-[#F7F9FC] text-sm font-sans focus-glow placeholder:text-white/20"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-[#FF8A1F] uppercase tracking-widest mb-1 block font-semibold">
                  INQUIRY OR TRACK INTEREST
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Questions about registration, pitching, sponsorship, or campus arrival..."
                  className="w-full bg-[#03142B]/80 border border-white/10 rounded-xl px-4 py-2.5 text-[#F7F9FC] text-sm font-sans focus-glow placeholder:text-white/20 resize-none"
                />
              </div>

              <MagneticButton
                type="submit"
                className="mt-4 w-full py-3.5 rounded-full bg-gradient-to-r from-[#FF8A1F] to-[#FF6F00] text-[#03142B] font-mono text-xs uppercase tracking-widest font-bold hover:shadow-[0_0_20px_rgba(255,138,31,0.4)] transition-all cursor-pointer"
              >
                Send Delegate Signal
              </MagneticButton>
            </form>
          )}
        </div>

        <div className="pt-6 border-t border-white/5 text-[10px] font-mono text-[#4C658A] flex justify-between items-center">
          <span>EMERGE • E-CELL BVRIT</span>
          <span>NARSAPUR, TELANGANA</span>
        </div>
      </div>
    </>
  );
}
