import { useEffect, useRef } from 'react';

interface StreakMote {
  x: number;
  y: number;
  vx: number;
  length: number;
  radius: number;
  alpha: number;
  color: string;
  isStreak: boolean;
}

/**
 * Ambient video-themed backdrop for EMERGE'26:
 * deep nocturnal obsidian space with slow-drifting cyan & warm-amber light streaks,
 * soft motes, and subtle contour arcs echoing the teaser video's visual language.
 */
export default function EmergeAmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const ITEMS = 44;
    const motes: StreakMote[] = Array.from({ length: ITEMS }, (_, idx) => {
      const isCyan = idx % 2 === 0;
      const isStreak = idx % 3 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (isStreak ? 0.45 : 0.16) + Math.random() * 0.35,
        length: 14 + Math.random() * 28,
        radius: 1.0 + Math.random() * 2.0,
        alpha: (isStreak ? 0.18 : 0.24) + Math.random() * 0.22,
        color: isCyan ? 'rgba(25, 201, 232, 1)' : 'rgba(255, 138, 31, 1)',
        isStreak,
      };
    });

    let rafId: number | null = null;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const m of motes) {
        if (!prefersReduced) {
          m.x += m.vx;
          if (m.x - m.length > width) {
            m.x = -m.length;
            m.y = Math.random() * height;
          }
        }

        ctx.save();
        ctx.globalAlpha = m.alpha;
        if (m.isStreak) {
          const grad = ctx.createLinearGradient(m.x - m.length, m.y, m.x, m.y);
          grad.addColorStop(0, 'rgba(0,0,0,0)');
          grad.addColorStop(1, m.color);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(m.x - m.length, m.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        } else {
          ctx.fillStyle = m.color;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle nocturnal depth gradients */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(10, 36, 74, 0.32) 0%, rgba(1, 7, 20, 0) 70%), radial-gradient(circle at 85% 30%, rgba(25, 201, 232, 0.05) 0%, transparent 45%), radial-gradient(circle at 15% 70%, rgba(255, 138, 31, 0.045) 0%, transparent 45%)',
        }}
      />

      {/* Video-matched organic golden-amber & cyan contour curves */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.14]"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M-80 180 C 260 60, 560 320, 960 170 C 1220 70, 1380 140, 1520 90"
          stroke="#FF8A1F"
          strokeWidth="1"
        />
        <path
          d="M-80 210 C 280 95, 580 350, 980 205 C 1240 105, 1390 175, 1520 125"
          stroke="#19C9E8"
          strokeWidth="0.75"
          strokeDasharray="6 10"
        />
        <path
          d="M-60 760 C 320 640, 680 860, 1080 700 C 1280 620, 1410 690, 1520 650"
          stroke="#19C9E8"
          strokeWidth="0.85"
        />
      </svg>

      {/* Drifting cyan & amber streaks / motes */}
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}
