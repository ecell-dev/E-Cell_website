import React, { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { prefersReducedMotion } from "../../lib/utils";

interface SplitTextRevealProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  delay?: number;
}

export default function SplitTextReveal({
  children,
  className = "",
  as: Component = "h2",
  delay = 0,
}: SplitTextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll(".split-word");
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { y: "110%", opacity: 0 },
          {
            y: "0%",
            opacity: 1,
            duration: 0.85,
            delay,
            stagger: 0.035,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
            },
          }
        );
      } else {
        gsap.fromTo(
          el,
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [delay]);

  const renderContent = () => {
    if (typeof children === "string") {
      const words = children.split(" ");
      return words.map((word, index) => (
        <span
          key={index}
          className="inline-block overflow-hidden align-top mr-[0.25em] pb-[0.05em]"
        >
          <span className="split-word inline-block">{word}</span>
        </span>
      ));
    }
    return children;
  };

  return (
    <Component ref={containerRef} className={className}>
      {renderContent()}
    </Component>
  );
}
