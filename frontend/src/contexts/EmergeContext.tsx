import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGLTF } from '@react-three/drei';
import DustyCurtainOverlay from '../components/DustyCurtainOverlay';
import { EMERGE_HERO_GLB_PATHS } from '../emerge/components/hero/EmergeAssetsRig';

interface EmergeContextValue {
  openEmergeExperience: () => void;
  isEmergeTransitionOpen: boolean;
}

const EmergeContext = createContext<EmergeContextValue>({
  openEmergeExperience: () => {},
  isEmergeTransitionOpen: false,
});

export function useEmergeExperience() {
  return useContext(EmergeContext);
}

export function EmergeExperienceProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const openEmergeExperience = useCallback(() => {
    // Request browser fullscreen synchronously inside the click gesture
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
    setIsOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleNavigateToEmerge = useCallback(() => {
    if (location.pathname !== '/emerge') {
      navigate('/emerge');
    }
    window.scrollTo(0, 0);
  }, [location.pathname, navigate]);

  // Preload the 4 hero GLBs gently in the background 1.5s after the overlay opens,
  // so they never compete with the teaser video starting playback.
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      Object.values(EMERGE_HERO_GLB_PATHS).forEach((path) => {
        useGLTF.preload(path);
      });
    }, 1500);
    return () => clearTimeout(timer);
  }, [isOpen]);

  return (
    <EmergeContext.Provider
      value={{
        openEmergeExperience,
        isEmergeTransitionOpen: isOpen,
      }}
    >
      {children}

      {/* Preload teaser video silently on non-EMERGE pages so playback starts without buffering lag */}
      {location.pathname !== '/emerge' && (
        <video
          src="/videos/emerge-teaser.mp4"
          preload="auto"
          muted
          playsInline
          className="hidden"
          aria-hidden="true"
        />
      )}

      <DustyCurtainOverlay
        isOpen={isOpen}
        onClose={handleClose}
        onNavigate={handleNavigateToEmerge}
        onComplete={handleClose}
        videoSrc="/videos/emerge-teaser.mp4"
      />
    </EmergeContext.Provider>
  );
}
