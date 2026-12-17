import { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw, Volume2, VolumeX, SkipForward } from 'lucide-react';

interface DustyCurtainOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  /** Optional video source to play once the screen becomes completely black */
  videoSrc?: string;
  /** Optional background music source to play in sync once closed */
  audioSrc?: string;
  /** Optional callback fired the moment the screen turns fully black */
  onScreenBlack?: () => void;
  /** Optional callback fired under the black veil right before fading out to reveal the target page */
  onNavigate?: () => void;
  /** Called when the video finishes or the user clicks Skip */
  onComplete?: () => void;
}

type AnimationPhase = 'idle' | 'closing' | 'black' | 'handoff';

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
  kind: 'cloud' | 'mote' | 'spark' | 'streak';
  color: string;
  glowColor?: string;
  turbulenceOffset: number;
  angle: number;
}

/**
 * Full-screen cinematic transition synced to EMERGE's aesthetic:
 * swirling obsidian dust clouds, cyan/amber light motes, and converging blueprint arcs
 * collapsing inward from both ends into pure black before launching fullscreen video.
 */
export default function DustyCurtainOverlay({
  isOpen,
  onClose,
  videoSrc,
  audioSrc,
  onScreenBlack,
  onNavigate,
  onComplete,
}: DustyCurtainOverlayProps) {
  const [phase, setPhase] = useState<AnimationPhase>('idle');
  const [runId, setRunId] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const stopMedia = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => { });
      audioCtxRef.current = null;
    }
  }, []);

  // Layered cinematic dusty whoosh + deep sub-swell synced to the 2.25s convergence
  const playCinematicSwell = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const now = ctx.currentTime;
      const duration = 2.4;

      // 1. Filtered noise for swirling dust rush
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(140, now);
      filter.frequency.exponentialRampToValueAtTime(680, now + 1.25);
      filter.frequency.exponentialRampToValueAtTime(85, now + duration);
      filter.Q.setValueAtTime(1.6, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.001, now);
      noiseGain.gain.linearRampToValueAtTime(0.15, now + 0.75);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + duration);

      // 2. Deep cinematic sub-drop into blackout
      const subOsc = ctx.createOscillator();
      const subGain = ctx.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(95, now + 0.2);
      subOsc.frequency.exponentialRampToValueAtTime(38, now + 2.25);
      subGain.gain.setValueAtTime(0.001, now);
      subGain.gain.linearRampToValueAtTime(0.16, now + 1.4);
      subGain.gain.exponentialRampToValueAtTime(0.0005, now + 2.35);
      subOsc.connect(subGain);
      subGain.connect(ctx.destination);
      subOsc.start(now);
      subOsc.stop(now + 2.4);
    } catch {
      // Ignore Web Audio restrictions
    }
  }, []);

  // Pause heavy background WebGL scenes while overlay is open
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('ecell:overlay-active', { detail: { active: isOpen } }));
    return () => {
      window.dispatchEvent(new CustomEvent('ecell:overlay-active', { detail: { active: false } }));
    };
  }, [isOpen]);

  // Lock scroll, handle Escape key, and sync browser fullscreen exit
  useEffect(() => {
    if (!isOpen) return;
    completedRef.current = false;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let wasFullscreen = Boolean(document.fullscreenElement);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const onFullscreenChange = () => {
      if (document.fullscreenElement) {
        wasFullscreen = true;
      } else if (wasFullscreen) {
        wasFullscreen = false;
        if (!completedRef.current) {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFullscreenChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => { });
      }
    };
  }, [isOpen, onClose]);

  // Orchestrate multi-layered dusty vortex convergence -> black phase
  useEffect(() => {
    if (!isOpen) {
      setPhase('idle');
      stopMedia();
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      return;
    }

    setPhase('closing');
    playCinematicSwell();

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resizeCanvas = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles: DustParticle[] = [];
    const CLOSE_DURATION_MS = 2250;
    const startTime = performance.now();
    let blackNotified = false;

    const easeInOutQuart = (t: number) =>
      t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

    // EMERGE signature palette (midnight navy, electric cyan, warm amber-orange)
    const spawnSwirlingDust = (
      side: 'left' | 'right',
      frontX: number,
      progress: number,
      count: number
    ) => {
      const dir = side === 'left' ? 1 : -1;
      const cx = width / 2;
      const cy = height / 2;

      for (let i = 0; i < count; i++) {
        const roll = Math.random();
        const kind: DustParticle['kind'] =
          roll < 0.44
            ? 'cloud'
            : roll < 0.76
              ? 'mote'
              : roll < 0.91
                ? 'spark'
                : 'streak';

        // Curved inward wavefront (edges lag slightly at top/bottom, bulge in the middle)
        const y = Math.random() * height;
        const normY = (y - cy) / (height / 2); // -1 .. 1
        const curveOffset = (1 - normY * normY) * 65 * (1 - progress);
        const waveX = frontX + dir * curveOffset;
        const jitterX = (Math.random() - 0.35) * (kind === 'cloud' ? 160 : 120) * dir;

        // Pull velocity softly toward screen center for vortex convergence
        const px = waveX + jitterX;
        const toCenterX = cx - px;
        const toCenterY = cy - y;
        const dist = Math.hypot(toCenterX, toCenterY) || 1;
        const pullSpeed = kind === 'streak' ? 5.5 + Math.random() * 4 : 2.2 + Math.random() * 3.8;

        let color = 'rgba(203, 213, 225, 1)';
        let glowColor: string | undefined;

        if (kind === 'spark') {
          const isCyan = Math.random() < 0.55;
          color = isCyan ? 'rgba(56, 189, 248, 1)' : 'rgba(255, 138, 31, 1)';
          glowColor = isCyan ? 'rgba(24, 184, 219, 0.85)' : 'rgba(255, 138, 31, 0.85)';
        } else if (kind === 'streak') {
          const isAmber = Math.random() < 0.45;
          color = isAmber ? 'rgba(255, 148, 56, 0.95)' : 'rgba(34, 211, 238, 0.95)';
          glowColor = isAmber ? 'rgba(255, 138, 31, 0.7)' : 'rgba(24, 184, 219, 0.7)';
        } else if (kind === 'mote') {
          color =
            Math.random() < 0.5
              ? 'rgba(226, 232, 240, 1)'
              : 'rgba(186, 230, 253, 1)';
        }

        particles.push({
          x: px,
          y,
          vx: (toCenterX / dist) * pullSpeed + dir * (1 - progress) * 1.4,
          vy: (toCenterY / dist) * pullSpeed * 0.45 + (Math.random() - 0.5) * 1.8,
          size:
            kind === 'cloud'
              ? 48 + Math.random() * 110
              : kind === 'streak'
                ? 10 + Math.random() * 22
                : kind === 'spark'
                  ? 1.6 + Math.random() * 2.8
                  : 1.0 + Math.random() * 2.6,
          alpha: 0,
          maxAlpha:
            kind === 'cloud'
              ? 0.34 + Math.random() * 0.32
              : kind === 'streak'
                ? 0.5 + Math.random() * 0.4
                : kind === 'spark'
                  ? 0.6 + Math.random() * 0.35
                  : 0.3 + Math.random() * 0.45,
          life: 0,
          maxLife: kind === 'cloud' ? 54 + Math.random() * 44 : 38 + Math.random() * 48,
          kind,
          color,
          glowColor,
          turbulenceOffset: Math.random() * Math.PI * 2,
          angle: Math.atan2(toCenterY, toCenterX),
        });
      }
    };

    const renderFrame = (now: number) => {
      if (!ctx) return;

      const elapsed = now - startTime;
      const rawProgress = Math.min(elapsed / CLOSE_DURATION_MS, 1);
      const progress = easeInOutQuart(rawProgress);

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const halfWidth = width / 2;
      const leftFrontX = progress * halfWidth;
      const rightFrontX = width - progress * halfWidth;

      if (rawProgress < 1) {
        const surge = rawProgress > 0.62 && rawProgress < 0.92 ? 1.55 : 1;
        const count = Math.round(6 * surge);
        spawnSwirlingDust('left', leftFrontX, rawProgress, count);
        spawnSwirlingDust('right', rightFrontX, rawProgress, count);
      } else if (!blackNotified) {
        blackNotified = true;
        setPhase('black');
        onScreenBlack?.();
      }

      // Draw curved smoky obsidian-navy & black fronts from both ends
      if (rawProgress < 1) {
        const feather = Math.max(150, width * 0.16);

        // Left feathered smoky front
        const leftGrad = ctx.createLinearGradient(
          Math.max(0, leftFrontX - feather * 0.4),
          0,
          leftFrontX + feather,
          0
        );
        leftGrad.addColorStop(0, 'rgba(0, 0, 0, 0.98)');
        leftGrad.addColorStop(0.42, 'rgba(3, 12, 28, 0.92)');
        leftGrad.addColorStop(0.75, 'rgba(8, 28, 56, 0.45)');
        leftGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = leftGrad;
        ctx.fillRect(0, 0, leftFrontX + feather, height);

        // Right feathered smoky front
        const rightGrad = ctx.createLinearGradient(
          Math.min(width, rightFrontX + feather * 0.4),
          0,
          rightFrontX - feather,
          0
        );
        rightGrad.addColorStop(0, 'rgba(0, 0, 0, 0.98)');
        rightGrad.addColorStop(0.42, 'rgba(3, 12, 28, 0.92)');
        rightGrad.addColorStop(0.75, 'rgba(8, 28, 56, 0.45)');
        rightGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = rightGrad;
        ctx.fillRect(rightFrontX - feather, 0, width - (rightFrontX - feather), height);

        // Top & bottom radial-ellipse closing vignette so it feels 360° rather than purely horizontal
        const maxRadius = Math.hypot(cx, cy);
        const irisRadius = Math.max(20, maxRadius * (1 - progress * 0.92));
        const irisGrad = ctx.createRadialGradient(
          cx,
          cy,
          irisRadius * 0.25,
          cx,
          cy,
          irisRadius * 1.15
        );
        irisGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        irisGrad.addColorStop(0.65, `rgba(2, 10, 24, ${0.4 + progress * 0.45})`);
        irisGrad.addColorStop(1, `rgba(0, 0, 0, ${0.7 + progress * 0.3})`);
        ctx.fillStyle = irisGrad;
        ctx.fillRect(0, 0, width, height);

        // Subtle converging blueprint arcs (cyan & amber) echoing the Emerge video motif
        if (rawProgress > 0.25 && rawProgress < 0.96) {
          const ringFade =
            rawProgress < 0.65
              ? (rawProgress - 0.25) / 0.4
              : 1 - (rawProgress - 0.65) / 0.31;
          const baseR = Math.min(width, height) * (0.48 - progress * 0.34);

          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(rawProgress * 1.4);
          ctx.globalAlpha = Math.max(0, ringFade * 0.35);
          ctx.lineWidth = 1.4;
          ctx.strokeStyle = 'rgba(24, 184, 219, 0.85)';
          ctx.setLineDash([18, 12]);
          ctx.beginPath();
          ctx.arc(0, 0, Math.max(12, baseR), 0, Math.PI * 2);
          ctx.stroke();

          ctx.rotate(-rawProgress * 2.5);
          ctx.strokeStyle = 'rgba(255, 138, 31, 0.8)';
          ctx.setLineDash([10, 14]);
          ctx.beginPath();
          ctx.arc(0, 0, Math.max(8, baseR * 0.72), 0, Math.PI * 1.6);
          ctx.stroke();
          ctx.restore();
        }

        // Brief warm-cyan central ignition flash right as curtains lock before black
        if (rawProgress > 0.76) {
          const flashT = (rawProgress - 0.76) / 0.24;
          const flashAlpha = Math.sin(flashT * Math.PI) * 0.55;
          const flashRadius = 110 + (1 - flashT) * 140;
          const flashGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, flashRadius);
          flashGrad.addColorStop(0, `rgba(255, 210, 150, ${flashAlpha})`);
          flashGrad.addColorStop(0.35, `rgba(24, 184, 219, ${flashAlpha * 0.55})`);
          flashGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = flashGrad;
          ctx.fillRect(0, 0, width, height);
        }
      }

      // Update & draw dust particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const lifeRatio = p.life / p.maxLife;
        const envelope =
          lifeRatio < 0.18
            ? lifeRatio / 0.18
            : 1 - (lifeRatio - 0.18) / 0.82;

        // Fade particles out smoothly once screen is sealed black
        const blackDamp = rawProgress >= 1 ? 0.86 : 1;
        p.alpha = p.maxAlpha * Math.max(0, envelope) * blackDamp;

        // Subtle orbital swirl turbulence
        const swirl = Math.sin(now * 0.004 + p.turbulenceOffset + p.y * 0.008) * 0.22;
        p.vx *= 0.975;
        p.vy = p.vy * 0.975 + swirl * 0.14;
        p.x += p.vx;
        p.y += p.vy;

        if (p.kind === 'cloud') {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          const rad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          rad.addColorStop(0, 'rgba(5, 10, 20, 0.92)');
          rad.addColorStop(0.45, 'rgba(14, 28, 52, 0.42)');
          rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = rad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'streak') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(Math.atan2(p.vy, p.vx));
          if (p.glowColor) {
            ctx.globalAlpha = p.alpha * 0.35;
            ctx.strokeStyle = p.glowColor;
            ctx.lineWidth = 5;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-p.size * 0.55, 0);
            ctx.lineTo(p.size * 0.55, 0);
            ctx.stroke();
          }
          ctx.globalAlpha = p.alpha;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-p.size * 0.5, 0);
          ctx.lineTo(p.size * 0.5, 0);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.save();
          if (p.glowColor) {
            ctx.globalAlpha = p.alpha * 0.32;
            ctx.fillStyle = p.glowColor;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Keep running while particles remain or during closing sweep
      if (rawProgress < 1 || particles.length > 0) {
        animFrameRef.current = requestAnimationFrame(renderFrame);
      } else {
        ctx.clearRect(0, 0, width, height);
        animFrameRef.current = null;
      }
    };

    animFrameRef.current = requestAnimationFrame(renderFrame);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      stopMedia();
    };
  }, [isOpen, runId, playCinematicSwell, stopMedia, onScreenBlack]);

  // Play pre-buffered video & optional music the instant the screen turns black
  useEffect(() => {
    if (phase !== 'black') return;

    let cancelled = false;
    let started = false;
    let onCanPlay: (() => void) | null = null;
    const video = videoRef.current;

    if (videoSrc && video) {
      const startVideo = () => {
        if (cancelled || started) return;
        started = true;
        video.currentTime = 0;
        video.muted = false;
        setIsMuted(false);

        video.play().catch(() => {
          if (cancelled) return;
          video.muted = true;
          setIsMuted(true);
          video.play().catch(() => { });
        });
      };

      if (video.readyState >= 2) {
        startVideo();
      } else {
        onCanPlay = () => {
          video.removeEventListener('canplay', onCanPlay!);
          video.removeEventListener('loadeddata', onCanPlay!);
          startVideo();
        };
        video.addEventListener('canplay', onCanPlay);
        video.addEventListener('loadeddata', onCanPlay);
        video.load();
        startVideo();
      }
    }
    if (audioSrc && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => { });
    }

    return () => {
      cancelled = true;
      if (video && onCanPlay) {
        video.removeEventListener('canplay', onCanPlay);
        video.removeEventListener('loadeddata', onCanPlay);
      }
    };
  }, [phase, videoSrc, audioSrc]);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  };

  const handleReplay = () => {
    stopMedia();
    setPhase('idle');
    setRunId((n) => n + 1);
  };

  const handoffTimerRef = useRef<number | null>(null);

  const handleProceed = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    stopMedia();

    if (onNavigate) {
      // Fade video out under solid black veil while /emerge mounts and initializes 3D scene
      setPhase('handoff');
      onNavigate();
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => { });
      }
      handoffTimerRef.current = window.setTimeout(() => {
        if (onComplete) {
          onComplete();
        } else {
          onClose();
        }
      }, 420);
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => { });
      }
      if (onComplete) {
        onComplete();
      } else {
        onClose();
      }
    }
  }, [stopMedia, onNavigate, onComplete, onClose]);

  useEffect(() => {
    if (!isOpen && handoffTimerRef.current !== null) {
      clearTimeout(handoffTimerRef.current);
      handoffTimerRef.current = null;
    }
  }, [isOpen]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="dusty-curtain-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] overflow-hidden select-none"
          aria-modal="true"
          role="dialog"
          aria-label="Registration transition"
        >
          {/* Left closing curtain (deep obsidian to black) */}
          <motion.div
            key={`left-curtain-${runId}`}
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 2.25, ease: [0.76, 0, 0.24, 1] as const }}
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black via-[#020814] to-black pointer-events-none"
            style={{
              boxShadow: '60px 0 110px 45px rgba(0, 0, 0, 0.96)',
            }}
          />

          {/* Right closing curtain (deep obsidian to black) */}
          <motion.div
            key={`right-curtain-${runId}`}
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 2.25, ease: [0.76, 0, 0.24, 1] as const }}
            className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-black via-[#020814] to-black pointer-events-none"
            style={{
              boxShadow: '-60px 0 110px 45px rgba(0, 0, 0, 0.96)',
            }}
          />

          {/* Top & bottom letterbox bars closing inward for cinematic framing */}
          <motion.div
            key={`top-bar-${runId}`}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 2.1, ease: [0.76, 0, 0.24, 1] as const }}
            className="absolute top-0 inset-x-0 h-[14vh] origin-top bg-gradient-to-b from-black via-black/90 to-transparent pointer-events-none"
          />
          <motion.div
            key={`bottom-bar-${runId}`}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 2.1, ease: [0.76, 0, 0.24, 1] as const }}
            className="absolute bottom-0 inset-x-0 h-[14vh] origin-bottom bg-gradient-to-t from-black via-black/90 to-transparent pointer-events-none"
          />

          {/* Solid black backing once closed (or during handoff) to eliminate any seam/flash */}
          {(phase === 'black' || phase === 'handoff') && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 z-10 bg-black pointer-events-none"
            />
          )}

          {/* Swirling dust clouds, cyan/amber sparks, light streaks, and blueprint rings */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none z-20"
          />

          {/* Full-frame video (preloaded during closing sweep, fades to black on handoff) */}
          {videoSrc && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'black' ? 1 : 0 }}
              transition={{ duration: phase === 'handoff' ? 0.16 : 0.35, ease: 'easeOut' }}
              className={`absolute inset-0 z-30 bg-black flex items-center justify-center ${phase === 'black' ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
            >
              <video
                ref={videoRef}
                src={videoSrc}
                preload="auto"
                playsInline
                onEnded={handleProceed}
                className="w-full h-full object-contain"
              />
            </motion.div>
          )}

          {audioSrc && <audio ref={audioRef} src={audioSrc} preload="auto" />}

          {/* Minimal corner controls once the screen reaches black */}
          {phase === 'black' && (
            <>
              {!videoSrc && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none"
                >
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 0.45, y: 0 }}
                    transition={{ duration: 1.1, delay: 0.2 }}
                    className="text-xs sm:text-sm uppercase tracking-[0.4em] text-white/50 font-medium"
                  >
                    Ready for Video &amp; Music
                  </motion.p>
                </motion.div>
              )}
            </>
          )}

          {/* Top-right controls: Skip is always available during animation & video */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.4 }}
            className="fixed top-6 right-6 z-50 flex items-center gap-2.5"
          >
            {phase === 'black' && (videoSrc || audioSrc) && (
              <button
                onClick={toggleMute}
                title={isMuted ? 'Unmute sound' : 'Mute sound'}
                className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white/70 hover:text-white text-xs tracking-wider uppercase transition-all backdrop-blur-md"
              >
                {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                {isMuted ? 'Unmute' : 'Sound'}
              </button>
            )}
            {phase === 'black' && (
              <button
                onClick={handleReplay}
                title="Replay animation"
                className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white/60 hover:text-white text-xs tracking-wider uppercase transition-all backdrop-blur-md"
              >
                <RotateCcw size={14} />
                Replay
              </button>
            )}
            {onComplete && (
              <button
                onClick={handleProceed}
                title="Skip to EMERGE'26"
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-[#FF8A1F] border border-white/15 hover:border-[#FF8A1F] text-white hover:text-[#03142B] text-xs font-semibold tracking-wider uppercase transition-all backdrop-blur-md"
              >
                Skip <SkipForward size={13} />
              </button>
            )}
            <button
              onClick={onClose}
              title="Close (Esc)"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white/60 hover:text-white transition-all backdrop-blur-md"
            >
              <X size={16} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
