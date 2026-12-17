import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EmergeEntryTransitionProps {
  isActive: boolean;
  onComplete: () => void;
}

export default function EmergeEntryTransition({ isActive, onComplete }: EmergeEntryTransitionProps) {
  const [phase, setPhase] = useState<'idle' | 'wash' | 'orbit' | 'reveal' | 'exit'>('idle');

  useEffect(() => {
    if (!isActive) {
      setPhase('idle');
      return;
    }

    // Gentle cinematic sound via Web Audio API
    try {
      const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
      if (AudioContext) {
        const ctx = new AudioContext();
        const now = ctx.currentTime;

        // Bass drone
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(110, now);
        osc1.frequency.exponentialRampToValueAtTime(220, now + 1.6);
        gain1.gain.setValueAtTime(0.01, now);
        gain1.gain.linearRampToValueAtTime(0.18, now + 0.5);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 2.2);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(now);
        osc1.stop(now + 2.3);

        // Shimmer high harmonic
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(440, now + 0.4);
        osc2.frequency.exponentialRampToValueAtTime(880, now + 1.8);
        gain2.gain.setValueAtTime(0.001, now + 0.4);
        gain2.gain.linearRampToValueAtTime(0.08, now + 1.0);
        gain2.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(now + 0.4);
        osc2.stop(now + 2.4);
      }
    } catch {
      // Audio autoplay policy fallback
    }

    // Sequence stages
    setPhase('wash');
    const t1 = setTimeout(() => setPhase('orbit'), 450);
    const t2 = setTimeout(() => setPhase('reveal'), 1000);
    const t3 = setTimeout(() => setPhase('exit'), 2000);
    const t4 = setTimeout(() => {
      onComplete();
    }, 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [isActive, onComplete]);

  if (!isActive) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[99999] pointer-events-auto flex items-center justify-center overflow-hidden bg-[#061A36]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Dynamic Multi-Color Wave Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-[#061A36] via-[#001F45] to-[#061A36]"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        />

        {/* Electric Blue & Cyan Ambient Glow */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full bg-[#0878D1]/30 blur-[140px] pointer-events-none"
          animate={{
            scale: [0.8, 1.3, 1.1],
            x: [0, -40, 20],
            y: [0, 30, -20],
          }}
          transition={{ duration: 2.2, repeat: Infinity, repeatType: 'reverse' }}
        />
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full bg-[#FF861B]/25 blur-[130px] pointer-events-none"
          animate={{
            scale: [0.9, 1.2, 1],
            x: [0, 50, -30],
            y: [0, -40, 30],
          }}
          transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
        />

        {/* Continuous Creative Cycle: Orbital Rings */}
        {(phase === 'orbit' || phase === 'reveal' || phase === 'exit') && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Outer Cyan Ring */}
            <motion.div
              className="absolute w-[360px] h-[360px] md:w-[520px] md:h-[520px] rounded-full border border-dashed border-[#18B8DB]/40"
              initial={{ scale: 0.4, opacity: 0, rotate: 0 }}
              animate={{ scale: 1, opacity: 1, rotate: 360 }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
            />
            {/* Inner Vibrant Orange Ring */}
            <motion.div
              className="absolute w-[260px] h-[260px] md:w-[380px] md:h-[380px] rounded-full border border-[#FF861B]/50"
              initial={{ scale: 0.2, opacity: 0, rotate: 0 }}
              animate={{ scale: 1, opacity: 1, rotate: -360 }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
            />
            {/* Electric Blue Orbital Accent */}
            <motion.div
              className="absolute w-[180px] h-[180px] md:w-[260px] md:h-[260px] rounded-full border border-dashed border-[#0878D1]/60"
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          </div>
        )}

        {/* Center EMERGE Brand Reveal */}
        <div className="relative z-20 flex flex-col items-center justify-center text-center px-6">
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative mb-6"
          >
            {/* Logo Glow Bloom */}
            <div className="absolute inset-0 bg-[#FF861B]/30 blur-2xl rounded-full scale-125" />
            <img
              src="/emerge-logo.svg"
              alt="EMERGE'26 Logo"
              className="relative w-28 h-28 md:w-36 md:h-36 object-contain drop-shadow-[0_0_30px_rgba(24,184,219,0.5)]"
              onError={(e) => {
                e.currentTarget.src = '/emerge-logo.png';
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span className="inline-block text-[11px] font-mono tracking-[0.3em] uppercase text-[#18B8DB] font-bold mb-2">
              ENTERING CREATIVE ENVIRONMENT
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-[#F7F5F0] tracking-tight mb-2 font-sans">
              EMERGE’26
            </h1>
            <p className="text-sm md:text-base font-medium text-[#FF861B] tracking-widest uppercase">
              CIRCULAR ECONOMY FOR CREATIVITY
            </p>
          </motion.div>

          {/* Progress Indicator */}
          <motion.div
            className="w-48 h-[2px] bg-white/10 rounded-full mt-8 overflow-hidden relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div
              className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-[#0878D1] via-[#18B8DB] to-[#FF861B]"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.6, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
