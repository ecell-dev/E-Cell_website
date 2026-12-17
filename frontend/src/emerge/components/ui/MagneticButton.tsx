import React, { useRef, useState, useCallback } from "react";
import { cn } from "../../lib/utils";
import { prefersReducedMotion } from "../../lib/utils";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  magneticStrength?: number;
}

export default function MagneticButton({
  children,
  className,
  magneticStrength = 0.3,
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isRippling, setIsRippling] = useState(false);
  const [ripplePos, setRipplePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (prefersReducedMotion()) return;
      const button = buttonRef.current;
      if (!button) return;

      const rect = button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distanceX = (e.clientX - centerX) * magneticStrength;
      const distanceY = (e.clientY - centerY) * magneticStrength;

      setPosition({ x: distanceX, y: distanceY });
    },
    [magneticStrength]
  );

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 });
  }, []);

  const handleClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    setRipplePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setIsRippling(true);
    setTimeout(() => setIsRippling(false), 600);

    if (props.onClick) props.onClick(e);
  }, [props]);

  return (
    <button
      ref={buttonRef}
      className={cn("relative overflow-hidden transition-transform duration-200 ease-out cursor-pointer", className)}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      data-cursor
      {...props}
    >
      <span className="relative z-10 pointer-events-none">{children}</span>
      {isRippling && (
        <span
          className="absolute rounded-full bg-white/25 animate-ripple pointer-events-none"
          style={{
            left: ripplePos.x,
            top: ripplePos.y,
            width: 20,
            height: 20,
            transform: "translate(-50%, -50%) scale(0)",
          }}
        />
      )}
    </button>
  );
}
