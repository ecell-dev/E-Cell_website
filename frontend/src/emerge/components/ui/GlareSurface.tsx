import React, { useRef, useState, useCallback } from "react";
import { cn } from "../../lib/utils";

interface GlareSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glareColor?: string;
}

export default function GlareSurface({
  children,
  className,
  glareColor = "rgba(200, 169, 106, 0.15)",
  ...props
}: GlareSurfaceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 50, y: 50, opacity: 0 });
  const [rotation, setRotation] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      // Calculate subtle 3D tilt
      const rx = (y - 50) * -0.08;
      const ry = (x - 50) * 0.08;

      setPosition({ x, y, opacity: 1 });
      setRotation({ rx, ry });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setPosition((prev) => ({ ...prev, opacity: 0 }));
    setRotation({ rx: 0, ry: 0 });
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotation.rx}deg) rotateY(${rotation.ry}deg)`,
        transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        transformStyle: "preserve-3d",
      }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0f] shadow-2xl transition-all duration-500",
        className
      )}
      {...props}
    >
      {/* Glare spotlight overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-500"
        style={{
          opacity: position.opacity,
          background: `radial-gradient(circle 350px at ${position.x}% ${position.y}%, ${glareColor} 0%, transparent 80%)`,
        }}
      />
      {children}
    </div>
  );
}
