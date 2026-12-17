import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { prefersReducedMotion } from "../lib/utils";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [ringPosition, setRingPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion()) return;

    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setMousePosition({ x: targetX, y: targetY });

      const target = e.target as HTMLElement;
      const hoverable = target.closest("a, button, input, textarea, select, [data-cursor]");
      setIsHovered(!!hoverable);

      const cursorAttr = target.closest("[data-cursor-text]");
      if (cursorAttr) {
        setCursorText(cursorAttr.getAttribute("data-cursor-text") || "");
      } else {
        setCursorText("");
      }
    };

    const updateRing = () => {
      currentX += (targetX - currentX) * 0.45;
      currentY += (targetY - currentY) * 0.45;
      setRingPosition({ x: currentX, y: currentY });
      animRef.current = requestAnimationFrame(updateRing);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    animRef.current = requestAnimationFrame(updateRing);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
      {/* Outer Lerping Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[#19C9E8]/70 flex items-center justify-center backdrop-blur-[1px] shadow-[0_0_15px_rgba(25,201,232,0.2)]"
        style={{
          width: isHovered ? (cursorText ? 84 : 54) : 34,
          height: isHovered ? (cursorText ? 84 : 54) : 34,
          backgroundColor: isHovered ? "rgba(25, 201, 232, 0.08)" : "transparent",
        }}
        animate={{
          x: ringPosition.x - (isHovered ? (cursorText ? 42 : 27) : 17),
          y: ringPosition.y - (isHovered ? (cursorText ? 42 : 27) : 17),
        }}
        transition={{ type: "spring", damping: 30, stiffness: 400, mass: 0.2 }}
      >
        {cursorText && (
          <span className="text-[9px] font-mono tracking-widest uppercase text-[#19C9E8] font-bold px-1 text-center">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#FF8A1F] shadow-[0_0_8px_#FF8A1F]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovered ? 0.5 : 1,
        }}
        transition={{ type: "spring", damping: 40, stiffness: 600, mass: 0.1 }}
      />
    </div>
  );
}
