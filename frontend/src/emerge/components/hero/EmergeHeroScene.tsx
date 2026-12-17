import { Component, type ReactNode, Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer, MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";
import { ScrollTrigger } from "../../lib/gsap";
import { isMobile, isTablet, prefersReducedMotion } from "../../lib/utils";
import EmergeAssetsRig, { type ViewportTier } from "./EmergeAssetsRig";
import { EllipticalFloorRings } from "./OrbitalPathway";

interface EmergeHeroSceneProps {
  onScrollProgress?: (progress: number) => void;
}

class SceneErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function getViewportTier(): ViewportTier {
  if (isMobile()) return "mobile";
  if (isTablet()) return "tablet";
  return "desktop";
}

function HeroLighting() {
  return (
    <>
      <ambientLight color="#0B1F40" intensity={0.95} />
      {/* Cool blue-white studio key light */}
      <directionalLight color="#D4EAFF" intensity={2.0} position={[3.5, 5.5, 6]} />
      {/* Electric cyan / blue rim from left */}
      <directionalLight color="#19C9E8" intensity={2.4} position={[-6.5, 1.5, 3.5]} />
      {/* Subtle warm orange accent from right */}
      <directionalLight color="#FF8A1F" intensity={1.55} position={[6.5, 0.2, 3.5]} />
      {/* Back contour rim */}
      <directionalLight color="#3E96FF" intensity={1.45} position={[0, 4.5, -5.5]} />

      {/* Restrained accent illumination near lower flanking assets */}
      <pointLight color="#19C9E8" intensity={1.5} distance={6.5} decay={2} position={[-5.6, -1.3, 1.4]} />
      <pointLight color="#FF8A1F" intensity={1.25} distance={6.5} decay={2} position={[5.4, -1.4, 1.4]} />

      {/* Self-contained procedural studio reflection environment (kept tight so floor stays dark) */}
      <Environment resolution={128} frames={1}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={1.9}
            color="#D8ECFF"
            position={[0, 6, 2]}
            scale={[7, 2.5, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#19C9E8"
            position={[-6, 1.5, 2]}
            scale={[3.5, 4.5, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#FF8A1F"
            position={[6, 1.0, 2]}
            scale={[3, 4, 1]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>
    </>
  );
}

function ReflectiveStudioFloor({ tier }: { tier: ViewportTier }) {
  if (tier === "mobile") {
    return (
      <mesh position={[0, -3.14, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[10, 48]} />
        <meshStandardMaterial color="#01040D" roughness={0.78} metalness={0.2} transparent opacity={0.7} />
      </mesh>
    );
  }

  return (
    <mesh position={[0, -3.14, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[12.5, 64]} />
      <MeshReflectorMaterial
        blur={[320, 96]}
        resolution={256}
        mixBlur={1}
        mixStrength={4.2}
        roughness={0.86}
        depthScale={1.0}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#01040D"
        metalness={0.14}
        mirror={0.16}
        envMapIntensity={0.06}
      />
    </mesh>
  );
}

export default function EmergeHeroScene({ onScrollProgress }: EmergeHeroSceneProps) {
  const [tier, setTier] = useState<ViewportTier>(getViewportTier);
  const [reducedMotion, setReducedMotion] = useState<boolean>(prefersReducedMotion);
  const [isTabHidden, setIsTabHidden] = useState<boolean>(
    typeof document !== "undefined" ? document.visibilityState === "hidden" : false
  );

  const scrollProgressRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const onScrollProgressRef = useRef(onScrollProgress);
  onScrollProgressRef.current = onScrollProgress;

  useEffect(() => {
    const handleResize = () => setTier(getViewportTier());
    window.addEventListener("resize", handleResize, { passive: true });

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", handleMotionChange);

    const handleVisibility = () => {
      setIsTabHidden(document.visibilityState === "hidden");
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("resize", handleResize);
      mq.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  useEffect(() => {
    if (tier !== "desktop" || reducedMotion) {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [tier, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const heroRoot = document.getElementById("hero-root");
    if (!heroRoot) return;

    const trigger = ScrollTrigger.create({
      trigger: heroRoot,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.45,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
        onScrollProgressRef.current?.(self.progress);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [reducedMotion]);

  const frameloop = isTabHidden ? "never" : reducedMotion ? "demand" : "always";

  return (
    <div
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-[4]"
      aria-hidden="true"
    >
      <SceneErrorBoundary>
        <Canvas
          frameloop={frameloop}
          dpr={tier === "mobile" ? [1, 1.5] : [1, 1.75]}
          camera={{ position: [0, 0.15, 10.6], fov: 44, near: 0.1, far: 60 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.2,
          }}
          style={{ background: "transparent" }}
        >
          <fog attach="fog" args={["#010714", 9, 17]} />
          <HeroLighting />
          <Suspense fallback={null}>
            <EmergeAssetsRig
              tier={tier}
              reducedMotion={reducedMotion}
              scrollProgressRef={scrollProgressRef}
              pointerRef={pointerRef}
            />
          </Suspense>
          {tier !== "mobile" && <EllipticalFloorRings reducedMotion={reducedMotion} />}
          <ReflectiveStudioFloor tier={tier} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
